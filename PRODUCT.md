# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A broad mix of esports fans, casual and hardcore alike, with no single dominant profile. Some follow several
titles at once, some track one or two teams closely. What they share: they already live in a calendar app
(Google Calendar, Apple Calendar, Outlook) and want matches to show up there next to the rest of their week,
instead of checking a separate schedule site per game.

The job: pick the games, leagues, teams, and tier they care about, get one feed URL, subscribe once, and stop
thinking about it.

## Product Purpose

EsportsCalendar (esportscalendar.app) turns scattered per-game esports schedules into a single subscribable
`.ics` calendar feed. Match data comes from the PandaScore API and flows into the feed automatically, so a
subscribed calendar keeps itself current as tournaments are announced and schedules change.

Success means two things, in this order:

1. **Feeds subscribed.** A visitor leaves with a working feed URL added to their calendar app as a
   subscription (not a one-off import). Export-to-subscribe is the core conversion.
2. **Feeds stay alive.** A subscribed link keeps working for years. Saved calendar links were lost once and
   users had to re-export (`ResubscribeNotice` in `components/calendar-page.templ`); feed URL stability is a
   standing obligation.

The calendar and fixtures pages are browsable on their own, but repeat browsing is not a success goal: they
exist to let people check their filters before exporting.

## Positioning

One feed across every game you follow, filtered by league, team, and minimum tournament tier, with the filters
encoded in the feed URL itself. No account, nothing to come back for: the feed carries the user's choices and
keeps pulling in new matches that fit them. Free and open source (github.com/feimaomiao/esportscalendar).

## Operating Context

- Flow: switch on games (chips above the grid) → optionally Tune leagues, teams, and tier in the side drawer
  → check the month grid or fixtures list → Export → paste the URL into a calendar app's "subscribe from URL".
- Subscription happens outside the product, in Apple Calendar (macOS/iOS), Google Calendar (web only for
  adding), or Outlook. The How to use page carries per-app steps.
- Calendar apps poll on their own clock (roughly an hour to a day), so new matches appear with a delay the
  product cannot control.
- Times are stored in UTC; the calendar app converts to local time.
- Changing filters means re-exporting to a new URL; the old subscription keeps running with the old filters.

## Capabilities and Constraints

- Routes: `/` and `/calendar` (month grid with day detail), `/fixtures` (match list with past/ongoing/upcoming),
  `/how-to-use`, `/about`, `POST /export`, plus JSON/HTMX endpoints under `/api/`.
- Games covered include League of Legends, Counter-Strike, Dota 2, Valorant, Rocket League, Rainbow Six Siege,
  Mobile Legends, Overwatch, Call of Duty, and LoL: Wild Rift (logos in `static/images/`).
- Filters: per-game leagues (searchable), teams, and an auto-show tier slider (OFF, S, A, B, C, D) that adds
  whole tiers on top of the league and team picks; S is the top tier, D pulls in the most.
- **Spoiler-safe:** a hide-scores option exists and must be respected anywhere a result could leak.
- Current stack: Go (gin) server, templ for HTML, HTMX partial swaps, Tailwind v4 + DaisyUI, Postgres (sqlc),
  Redis cache, Grafana telemetry. Not stated as a binding constraint.
- Currently no account, login, or payment. Not stated as a binding constraint.
- Data dependency: PandaScore API (paid subscription).

## Brand Commitments

- Name: EsportsCalendar. Short in-app wordmark: ESPORTS/CAL. Domain: esportscalendar.app.
- Voice in existing copy: plain, direct, slightly dry, honest about limits ("No obligation.", "a new match can
  take a while to appear"). No hype.
- Existing assets: `static/images/calendar-logo.svg`, `favicon.svg`, `og-image.png`/`.svg`, per-game logos.
  Icons credited to Icons8 in the footer.
- Support: Buy Me a Coffee link (buymeacoffee.com/feimaomiao) covers hosting and the PandaScore subscription.

## Evidence on Hand

- Real product copy: `components/about-page.templ`, `components/how-to-use.templ`.
- Live match data via PandaScore.
- No testimonials, user counts, subscriber numbers, or press. Do not invent any.

## Product Principles

1. **The subscription is the product.** Every surface serves getting a correct feed URL into a calendar app;
   browsing is a means, not the end.
2. **Links are forever.** Never change or break the meaning of an exported feed URL.
3. **Never spoil.** When scores are hidden, no result leaks through any view, preview, or feed.
4. **Set and forget.** Nothing should require the user to come back; be honest about what the product cannot
   control (poll delays, timezones handled by the calendar app).
5. **Serve every kind of fan.** Defaults work for someone who wants everything for one game; depth (leagues,
   teams, tier) is there for those who want it.

## Accessibility & Inclusion

WCAG 2.2 AA is a hard requirement.
