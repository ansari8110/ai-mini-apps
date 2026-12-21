// Shared helper for calling the Google Gemini API straight from the browser.
// "Bring your own key": the key is kept in this browser's localStorage only
// and is sent to Google's API, never to any other server.

const API_BASE = "https://generativelanguage.googleapis.com/v1beta";
const KEY_STORAGE = "aimini.gemini.key";
const MODEL_STORAGE = "aimini.gemini.model";

export function getKey() {
  return localStorage.getItem(KEY_STORAGE) || "";
}

export function setKey(key) {
  if (key) localStorage.setItem(KEY_STORAGE, key.trim());
  else localStorage.removeItem(KEY_STORAGE);
}

export function getModel() {
  return localStorage.getItem(MODEL_STORAGE) || "";
}

export function setModel(model) {
  if (model) localStorage.setItem(MODEL_STORAGE, model);
  else localStorage.removeItem(MODEL_STORAGE);
}

async function request(path, options = {}) {
  const key = getKey();
  if (!key) throw new Error("Add your free Gemini API key in Settings first.");
  const res = await fetch(`${API_BASE}/${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": key,
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

// Returns models that support text generation, fastest/cheapest ("flash") first.
export async function listModels() {
  const data = await request("models?pageSize=200");
  const models = (data.models || [])
    .filter((m) => (m.supportedGenerationMethods || []).includes("generateContent"))
    .map((m) => ({ id: m.name.replace(/^models\//, ""), label: m.displayName || m.name }))
    .filter((m) => /gemini|gemma/i.test(m.id) && !/embedding|vision|tts|image|audio/i.test(m.id));
  const score = (id) => (/flash-lite/i.test(id) ? 1 : /flash/i.test(id) ? 0 : 2);
  models.sort((a, b) => score(a.id) - score(b.id) || b.id.localeCompare(a.id));
  return models;
}

// history: [{ role: "user" | "model", text: string }]
// json: true asks the model to return a JSON document (parse it yourself).
export async function generate({ system, history, temperature = 0.4, json = false }) {
  let model = getModel();
  if (!model) {
    const models = await listModels();
    if (!models.length) throw new Error("No text models are available for this API key.");
    model = models[0].id;
    setModel(model);
  }
  const body = {
    contents: history.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
    generationConfig: { temperature, ...(json ? { responseMimeType: "application/json" } : {}) },
  };
  if (system) body.systemInstruction = { parts: [{ text: system }] };
  const data = await request(`models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    body: JSON.stringify(body),
  });
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const text = parts.map((p) => p.text || "").join("").trim();
  if (!text) {
    const reason = data?.candidates?.[0]?.finishReason || data?.promptFeedback?.blockReason;
    throw new Error(reason ? `No answer returned (${reason}).` : "No answer returned.");
  }
  return text;
}
