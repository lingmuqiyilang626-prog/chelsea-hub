import snapshot from "./league.json";
export const { leagueDate, matchesDate, statsDate, statsPlayed } = snapshot;
export const tableSource = "https://www.skysports.com/football/chelsea-vs-tottenham-hotspur/table/7750110325943182232";
export const statsSource = "https://www.statmuse.com/fc/ask/chelsea-top-scorers-and-assist-this-season";
export const fixturesSource = "https://www.chelseafc.com/en/news/article/chelseas-2026-27-premier-league-fixtures-announced";

// Club, played, won, drawn, lost, goals for, goals against, difference, points
export const standings = snapshot.standings as [string, number, number, number, number, number, number, number, number][];

// Local date, opponent, venue, home–away score or UTC kick-off time
export const matches = snapshot.matches as [string, string, "H" | "A", string | null][];

// Slug, appearances, minutes, goals, assists
export const stats = snapshot.stats as [string, number, number, number, number][];

export function kickoff(date: string, time: string) {
  return new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit",
  }).format(new Date(date + "T" + time + ":00Z"));
}
