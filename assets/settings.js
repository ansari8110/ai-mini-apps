// Shared "Settings" dialog for the Gemini key and model.
// Usage: const settings = mountSettings({ onSave }); settings.open();
import { getKey, setKey, getModel, setModel, listModels } from "./gemini.js";

export function mountSettings({ onSave } = {}) {
  const dialog = document.createElement("dialog");
  dialog.innerHTML = `
    <form method="dialog">
      <h2 style="margin-top:0">Settings</h2>
      <p class="small muted">These apps use Google's free Gemini API. Get a free key at
        <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>.
        Your key is stored only in this browser and is sent only to Google.</p>
      <label for="s-key">Gemini API key</label>
      <input id="s-key" type="password" autocomplete="off" placeholder="AIza…" />
      <label for="s-model">Model</label>
      <div style="display:flex;gap:8px">
        <select id="s-model" style="flex:1"><option value="">Auto (fastest free model)</option></select>
        <button class="btn" type="button" data-act="load">Load</button>
      </div>
      <p class="small" data-msg></p>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:18px">
        <button class="btn btn-ghost" value="cancel" type="submit">Close</button>
        <button class="btn btn-primary" type="button" data-act="save">Save</button>
      </div>
    </form>`;
  document.body.appendChild(dialog);

  const keyInput = dialog.querySelector("#s-key");
  const modelSelect = dialog.querySelector("#s-model");
  const msg = dialog.querySelector("[data-msg]");

  dialog.querySelector('[data-act="load"]').addEventListener("click", async () => {
    setKey(keyInput.value);
    msg.textContent = "Loading models…";
    try {
      const models = await listModels();
      modelSelect.replaceChildren(new Option("Auto (fastest free model)", ""));
      models.forEach((m) => modelSelect.add(new Option(`${m.label} (${m.id})`, m.id)));
      modelSelect.value = getModel();
      msg.textContent = `Key works. ${models.length} models available.`;
    } catch (err) {
      msg.textContent = err.message;
    }
  });

  dialog.querySelector('[data-act="save"]').addEventListener("click", () => {
    setKey(keyInput.value);
    setModel(modelSelect.value);
    dialog.close();
    onSave && onSave(Boolean(getKey()));
  });

  return {
    open() {
      keyInput.value = getKey();
      msg.textContent = "";
      const current = getModel();
      if (current && ![...modelSelect.options].some((o) => o.value === current)) {
        modelSelect.add(new Option(current, current));
      }
      modelSelect.value = current;
      dialog.showModal();
    },
  };
}
