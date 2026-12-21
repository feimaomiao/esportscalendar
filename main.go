package main

import (
	"context"
	"embed"
	"io/fs"
	"net/http"
	"os"
	"os/signal"
	"strings"
	"syscall"
	"time"

	"github.com/gin-gonic/gin"
	"go.uber.org/zap"

	"github.com/feimaomiao/esportscalendar/middleware"
	"github.com/feimaomiao/esportscalendar/telemetry"

	// loads .env file automatically.
	_ "github.com/joho/godotenv/autoload"
)

//go:embed static
var staticFS embed.FS

func main() {
	logger, err := zap.NewProduction()
	if err != nil {
		panic(err)
	}
	defer func() {
		_ = logger.Sync() // Ignore error on shutdown
	}()

	logger.Info("Starting application")

	// Set Gin to release mode for production
	gin.SetMode(gin.ReleaseMode)
	router := gin.New()

	// Add Gin's built-in recovery and logging middleware
	router.Use(gin.Recovery())

	// Serve embedded static files (CSS, JS, images, icons)
	staticSubFS, err := fs.Sub(staticFS, "static")
	if err != nil {
		logger.Fatal("Failed to create sub filesystem", zap.Error(err))
	}
	fileServer := http.FileServer(http.FS(staticSubFS))
	// net/http discards the body of a HEAD response, so the GET handlers can
	// serve HEAD as they are.
	readMethods := []string{http.MethodGet, http.MethodHead}
	router.Match(readMethods, "/static/*filepath", func(c *gin.Context) {
		// Set proper MIME types for CSS and JS files
		switch path := c.Request.URL.Path; {
		case strings.HasSuffix(path, ".css"):
			c.Header("Content-Type", "text/css; charset=utf-8")
		case strings.HasSuffix(path, ".js"):
			c.Header("Content-Type", "application/javascript; charset=utf-8")
		case strings.HasPrefix(path, "/static/fonts/"):
			// Embedded files carry no Last-Modified, so without this every page
			// view would download the fonts again. Rename a font file if it ever
			// changes; the old name stays cached for a year.
			c.Header("Cache-Control", "public, max-age=31536000, immutable")
		}
		c.Request.URL.Path = strings.TrimPrefix(c.Request.URL.Path, "/static/")
		fileServer.ServeHTTP(c.Writer, c.Request)
	})

	meterProvider, shutdownMetrics, err := telemetry.Setup(context.Background(), logger)
	if err != nil {
		logger.Fatal("Failed to set up telemetry", zap.Error(err))
	}

	mw := middleware.InitMiddleHandler(logger)

	meter := meterProvider.Meter("github.com/feimaomiao/esportscalendar")
	tel, err := middleware.NewTelemetry(meter, mw.Uniques, mw.DBConn, logger)
	if err != nil {
		logger.Fatal("Failed to create telemetry instruments", zap.Error(err))
	}
	// Must be registered before the routes below for Gin to apply it.
	router.Use(tel.Middleware())

	// Serve robots.txt and sitemap.xml from embedded static files
	router.Match(readMethods, "/robots.txt", func(c *gin.Context) {
		c.Header("Content-Type", "text/plain; charset=utf-8")
		data, readErr := staticFS.ReadFile("static/robots.txt")
		if readErr != nil {
			c.Status(http.StatusNotFound)
			return
		}
		c.Data(http.StatusOK, "text/plain; charset=utf-8", data)
	})
	router.Match(readMethods, "/sitemap.xml", func(c *gin.Context) {
		c.Header("Content-Type", "application/xml; charset=utf-8")
		data, readErr := staticFS.ReadFile("static/sitemap.xml")
		if readErr != nil {
			c.Status(http.StatusNotFound)
			return
		}
		c.Data(http.StatusOK, "application/xml; charset=utf-8", data)
	})

	// Routes
	router.Match(readMethods, "/", mw.CalendarHandler)
	router.POST("/export", mw.ExportHandler)
	router.Match(readMethods, "/how-to-use", mw.HowToUseHandler)
	router.Match(readMethods, "/about", mw.AboutHandler)
	router.Match(readMethods, "/fixtures", mw.FixturesHandler)
	router.POST("/api/fixtures", mw.FixturesAPIHandler)
	router.Match(readMethods, "/calendar", mw.CalendarHandler)
	router.POST("/api/calendar", mw.CalendarAPIHandler)
	router.Match(readMethods, "/api/league-options/*param", mw.LeagueOptionsHandler)
	router.Match(readMethods, "/api/team-options/*param", mw.TeamOptionsHandler)

	// NoRoute handler for .ics files (calendar downloads)
	router.NoRoute(func(c *gin.Context) {
		if strings.HasSuffix(c.Request.URL.Path, ".ics") {
			mw.CalendarICSHandler(c)
		} else {
			c.Status(http.StatusNotFound)
		}
	})

	logger.Info("Server starting", zap.String("port", "8080"))
	secsInMin := 60
	minute := time.Duration(secsInMin) * time.Second
	// Create server with timeouts for security
	server := &http.Server{
		Addr:              ":8080",
		Handler:           router,
		ReadTimeout:       minute,
		ReadHeaderTimeout: minute,
		WriteTimeout:      minute,
		IdleTimeout:       minute,
	}

	// Channel to listen for interrupt signals
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)

	// Start server in a goroutine
	go func() {
		if serverErr := server.ListenAndServe(); serverErr != nil && serverErr != http.ErrServerClosed {
			logger.Fatal("Server failed to start", zap.Error(serverErr))
		}
	}()

	logger.Info("Server started successfully")

	// Wait for interrupt signal
	<-quit
	logger.Info("Shutdown signal received")

	// Create shutdown context with timeout
	const shutdownTimeout = 10 * time.Second
	ctx, cancel := context.WithTimeout(context.Background(), shutdownTimeout)
	defer cancel()

	// Gracefully shutdown the server
	if shutdownErr := server.Shutdown(ctx); shutdownErr != nil {
		logger.Error("Server forced to shutdown", zap.Error(shutdownErr))
	} else {
		logger.Info("Server shutdown gracefully")
	}

	// Flush metrics before closing Redis: the final collection reads the
	// unique counts from it.
	if metricsErr := shutdownMetrics(ctx); metricsErr != nil {
		logger.Error("Failed to flush metrics", zap.Error(metricsErr))
	}

	// Perform cleanup
	mw.Cleanup()
}
