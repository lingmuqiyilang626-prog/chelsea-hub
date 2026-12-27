import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = file => JSON.parse(readFileSync(file, "utf8"));
const { standings, matches, stats, statsDate, statsPlayed, matchesDate, leagueDate } = read("data/league.json");
const previous = process.argv[2] && read(process.argv[2]);
const validDate = d => /^202[67]-\d\d-\d\d$/.test(d) && new Date(d).toISOString().startsWith(d);
const natural = n => Number.isInteger(n) && n >= 0;
assert(validDate(matchesDate) && validDate(statsDate) && leagueDate.trim());
assert.equal(standings.length, 20);
assert.equal(new Set(standings.map(row => row[0])).size, 20);
const sum = (rows, index) => rows.reduce((n, row) => n + row[index], 0);
for (const [i, row] of standings.entries()) {
  const [club, p, w, d, l, gf, ga, gd, pts] = row;
  assert(row.length === 9 && club.trim() && row.slice(1,7).every(natural));
  assert(p <= 38 && p === w+d+l && gd === gf-ga && pts === w*3+d, club);
  if (i) assert(standings[i-1][8] >= pts, "勝点順を確認してください");
  if (previous) assert(previous.standings.find(r => r[0] === club)?.[1] <= p, club);
}
assert.equal(sum(standings,2),sum(standings,4));
assert.equal(sum(standings,5),sum(standings,6));
assert.equal(sum(standings,3)%2,0);
assert.equal(matches.length,38);
const fixtures = new Set();
const scores = [];
for (const [i,row] of matches.entries()) {
  const [date, opponent, venue, value] = row;
  assert(row.length === 4 && validDate(date) && (!i || date > matches[i-1][0]), date);
  assert(opponent !== "Chelsea" && standings.some(r => r[0] === opponent));
  assert(["H","A"].includes(venue) && !fixtures.has(opponent+venue));
  fixtures.add(opponent+venue);
  if (value === null || /^([01]\d|2[0-3]):[0-5]\d$/.test(value)) continue;
  assert(/^\d+–\d+$/.test(value) && date <= matchesDate && scores.length === i, date);
  const [a,b] = value.split("–").map(Number);
  scores.push(venue === "H" ? [a,b] : [b,a]);
}
if (previous) {
  assert(matchesDate >= previous.matchesDate && statsDate >= previous.statsDate && statsPlayed >= previous.statsPlayed);
  for (const old of previous.matches.filter(r => r[3]?.includes("–"))) {
    assert.deepEqual(matches.find(r => r[1] === old[1] && r[2] === old[2]), old, "確定結果の変更を検出");
  }
}
const results = [1,0,-1].map(sign => scores.filter(([a,b]) => Math.sign(a-b) === sign).length);
assert.deepEqual([scores.length,...results,sum(scores,0),sum(scores,1)],standings.find(r=>r[0]==="Chelsea").slice(1,7));
assert(natural(statsPlayed) && statsPlayed <= scores.length && stats.length === 10);
assert.equal(new Set(stats.map(r=>r[0])).size,10);
for (const [i,row] of stats.entries()) {
  assert(row.length === 5 && /^[a-z0-9-]+$/.test(row[0]) && row.slice(1).every(natural));
  assert(row[1] <= statsPlayed && (!i || stats[i-1][3] >= row[3]));
}
assert(sum(stats,3) <= sum(scores.slice(0,statsPlayed),0));
console.log("League checks passed:", scores.length, "results,", standings.length, "clubs,", stats.length, "players");
