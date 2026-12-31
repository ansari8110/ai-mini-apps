// Pure helpers for the Resume vs Job Matcher (no DOM), so they can be tested.

const str = (v, max) => String(v ?? "").trim().slice(0, max);
const list = (v, max, itemMax = 160) =>
  (Array.isArray(v) ? v : []).map((x) => str(x, itemMax)).filter(Boolean).slice(0, max);

export const wordCount = (text) => (String(text).trim().match(/\S+/g) || []).length;

// Validates and cleans the model's JSON so the UI never trusts raw output.
export function parseMatch(text) {
  const data = JSON.parse(String(text).replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, ""));
  const missing = (Array.isArray(data.missingSkills) ? data.missingSkills : [])
    .map((m) => (typeof m === "string" ? { skill: m, importance: "nice" } : m))
    .map((m) => ({ skill: str(m.skill, 60), importance: m.importance === "must" ? "must" : "nice" }))
    .filter((m) => m.skill)
    .slice(0, 20);
  const bullets = (Array.isArray(data.bulletSuggestions) ? data.bulletSuggestions : [])
    .map((b) => ({ before: str(b.before, 300), after: str(b.after, 300) }))
    .filter((b) => b.after)
    .slice(0, 6);
  return {
    score: clampScore(data.score),
    verdict: str(data.verdict, 80) || "Match analysed",
    matchedSkills: list(data.matchedSkills, 25, 60),
    missingSkills: missing,
    keywordsToAdd: list(data.keywordsToAdd, 15, 60),
    strengths: list(data.strengths, 5),
    gaps: list(data.gaps, 5),
    summary: str(data.rewrittenSummary, 900),
    bullets,
    questions: list(data.interviewQuestions, 6, 200),
  };
}

export function clampScore(n) {
  const v = Math.round(Number(n));
  return Number.isFinite(v) ? Math.min(100, Math.max(0, v)) : 0;
}

// Skill coverage computed in code from the lists, as a cross-check on the AI's score.
// Must-have skills count double.
export function coverage(matched, missing) {
  const must = missing.filter((m) => m.importance === "must").length;
  const nice = missing.length - must;
  const total = matched.length + must * 2 + nice;
  return total ? Math.round((matched.length / total) * 100) : 0;
}

export function band(score) {
  if (score >= 80) return { label: "Strong match", color: "#4ad6b0" };
  if (score >= 60) return { label: "Good match", color: "#6d8cff" };
  if (score >= 40) return { label: "Partial match", color: "#ffc940" };
  return { label: "Weak match", color: "#ff6b6b" };
}
