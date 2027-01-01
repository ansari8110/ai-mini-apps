// Run with: node --test tests/*.mjs
import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import { generate, getModel, setKey, setModel } from "../assets/gemini.js";

let listed, retired, calls;

beforeEach(() => {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };
  listed = ["gemini-9-pro", "gemini-8-flash", "gemini-9-flash"];
  retired = [];
  calls = [];
  globalThis.fetch = async (url) => {
    const model = url.match(/models\/([^:]+):generateContent/)?.[1];
    calls.push(model ?? "list");
    if (!model) {
      return Response.json({ models: listed.map((id) => ({ name: `models/${id}`, supportedGenerationMethods: ["generateContent"] })) });
    }
    if (model === "busy") return Response.json({ error: { message: "Quota exceeded" } }, { status: 429 });
    if (retired.includes(model)) return Response.json({ error: { message: "Model not found" } }, { status: 404 });
    return Response.json({ candidates: [{ content: { parts: [{ text: `from ${model}` }] } }] });
  };
  setKey("test-key");
});

const ask = () => generate({ history: [{ role: "user", text: "Hi" }] });

test("Auto picks the newest flash model and reuses it", async () => {
  assert.equal(await ask(), "from gemini-9-flash");
  await ask();
  assert.deepEqual(calls, ["list", "gemini-9-flash", "gemini-9-flash"]);
  assert.equal(getModel(), ""); // Settings still shows Auto
});

test("skips a model that is listed but already retired", async () => {
  retired = ["gemini-9-flash"];
  assert.equal(await ask(), "from gemini-8-flash");
});

test("replaces a saved model once it is retired", async () => {
  setModel("gemini-1-flash");
  retired = ["gemini-1-flash"];
  assert.equal(await ask(), "from gemini-9-flash");
  assert.equal(getModel(), "");
});

test("keeps the chosen model on other errors", async () => {
  setModel("busy");
  await assert.rejects(ask(), /Quota exceeded/);
  assert.equal(getModel(), "busy");
  assert.deepEqual(calls, ["busy"]);
});

test("reports the error when every model is retired", async () => {
  retired = listed;
  await assert.rejects(ask(), /Model not found/);
});
