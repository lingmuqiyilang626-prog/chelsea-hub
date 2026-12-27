import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const roster = JSON.parse(readFileSync("data/coaching.json", "utf8"));
const { checked, season, sources, members } = roster;
assert.equal(season, "2026/27");
assert.equal(new Date(checked).toISOString().slice(0, 10), checked);
assert(sources["陣容・役職"]);
for (const url of Object.values(sources)) {
  const { protocol, hostname } = new URL(url);
  assert.equal(protocol, "https:");
  assert(["www.chelseafc.com", "trainingground.guru", "www.bayer04.de", "www.brentfordfc.com", "www.wiganwarriors.com", "benatlabaien.com"].includes(hostname), hostname);
}
assert.equal(members.filter(p => p.role === "監督" || p.role === "暫定監督").length, 1);
assert.equal(new Set(members.map(p => p.name)).size, members.length);
for (const p of members) {
  assert.equal(p.history.length, 5);
  for (const value of [p.name, p.kana, p.role, p.feature, p.achievement, ...p.history]) {
    assert(typeof value === "string" && value.trim().length > 0, p.name);
  }
  assert(p.links.length > 0 && p.links.every(key => Object.hasOwn(sources, key)), p.name);
}
console.log("Coaching checks passed:", members.length, "profiles");
