// Run with: node --test tests/*.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { parseMatch, coverage, clampScore, band, wordCount } from "../apps/resume-matcher/match.js";

test("parses fenced JSON and cleans every field", () => {
  const raw = "```json\n" + JSON.stringify({
    score: 72.6, verdict: "Solid React base",
    matchedSkills: ["React", " Git ", ""],
    missingSkills: [{ skill: "TypeScript", importance: "must" }, "Tailwind", { skill: "Jest", importance: "weird" }],
    bulletSuggestions: [{ before: "Made components", after: "Built 12 reusable React components" }, { before: "x" }],
  }) + "\n```";
  const r = parseMatch(raw);
  assert.equal(r.score, 73);
  assert.deepEqual(r.matchedSkills, ["React", "Git"]);
  assert.deepEqual(r.missingSkills, [
    { skill: "TypeScript", importance: "must" },
    { skill: "Tailwind", importance: "nice" },
    { skill: "Jest", importance: "nice" },
  ]);
  assert.equal(r.bullets.length, 1);
  assert.deepEqual(r.questions, []);
});

test("rejects output that isn't JSON", () => {
  assert.throws(() => parseMatch("Sure! Here is your analysis"), SyntaxError);
});

test("clamps scores to 0-100", () => {
  assert.equal(clampScore(140), 100);
  assert.equal(clampScore(-5), 0);
  assert.equal(clampScore("abc"), 0);
});

test("coverage counts must-have gaps double", () => {
  const missing = [{ skill: "TS", importance: "must" }, { skill: "Jest", importance: "nice" }];
  assert.equal(coverage(["React", "Git", "CSS"], missing), 50); // 3 / (3 + 2 + 1)
  assert.equal(coverage([], []), 0);
});

test("bands and word counts", () => {
  assert.equal(band(85).label, "Strong match");
  assert.equal(band(39).label, "Weak match");
  assert.equal(wordCount("  one two\nthree  "), 3);
  assert.equal(wordCount(""), 0);
});
