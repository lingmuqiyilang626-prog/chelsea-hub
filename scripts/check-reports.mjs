import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = name => JSON.parse(readFileSync(new URL(`../data/${name}.json`, import.meta.url)));
const reports = read("reports");
const keys = Object.keys(read("metrics")).sort();
const { matches } = read("league");
for (const [date, r] of Object.entries(reports)) {
  assert.deepEqual(matches.find(m => m[0] === date), [date, r.opponent, r.venue, r.score]);
  assert(r.score.includes("–") && r.review.trim() && r.checked >= date);
  assert.match(r.source, /^https:\/\/www\.skysports\.com\/football\/[\w%-]+\/stats\/\d+$/);
  const s = r.stats;
  assert.deepEqual(Object.keys(s).sort(), keys);
  for (const [k, pair] of Object.entries(s)) {
    const pct = ["Possession", "Passing accuracy"].includes(k);
    assert(Array.isArray(pair) && pair.length === 2 && pair.every(n =>
      Number.isFinite(n) && n >= 0 && (pct ? n <= 100 : k.includes("xG") || Number.isInteger(n))), date + k);
  }
  assert(Math.abs(s.Possession[0] + s.Possession[1] - 100) < 0.11);
  for (const i of [0, 1]) {
    assert(s["Shots on target"][i] <= s.Shots[i]);
    assert(s["Accurate passes"][i] <= s["Attempted passes"][i]);
  }
}
console.log("Verified match reports", Object.keys(reports).length);
