package components

import (
	"testing"

	"github.com/jackc/pgx/v5/pgtype"
)

func TestTeamMonogram(t *testing.T) {
	text := func(s string) pgtype.Text { return pgtype.Text{String: s, Valid: true} }
	null := pgtype.Text{}

	tests := []struct {
		name    string
		acronym pgtype.Text
		team    pgtype.Text
		want    string
	}{
		{"acronym wins", text("g2"), text("G2 Esports"), "G2"},
		{"acronym capped at four", text("NAVI-J"), text("Natus Vincere Junior"), "NAVI"},
		{"blank acronym falls back to initials", text("  "), text("Team Liquid Academy Two"), "TLA"},
		{"one-word name takes three letters", null, text("Fnatic"), "FNA"},
		{"short one-word name", null, text("T1"), "T1"},
		{"multibyte initials", null, text("équipe ünited"), "ÉÜ"},
		{"no name", null, null, ""},
		{"blank name", null, text("   "), ""},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := teamMonogram(tt.acronym, tt.team); got != tt.want {
				t.Errorf("teamMonogram(%q, %q) = %q, want %q", tt.acronym.String, tt.team.String, got, tt.want)
			}
		})
	}
}
