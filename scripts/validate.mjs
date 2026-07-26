import { readdir, readFile } from "node:fs/promises";

const root = new URL("../themes/", import.meta.url);
const ids = new Set();
const names = await readdir(root, { withFileTypes: true });

for (const directory of names.filter((entry) => entry.isDirectory())) {
  const file = new URL(`${directory.name}/theme.json`, root);
  const theme = JSON.parse(await readFile(file, "utf8"));
  const colors = theme.colors ?? {};
  const required = ["ink", "panel", "line", "paper", "muted", "signal", "danger"];
  if (theme.schemaVersion !== 1 || !/^[a-z0-9][a-z0-9._-]{0,127}$/.test(theme.id ?? "") || !theme.name?.trim()) throw new Error(`${directory.name}: invalid identity`);
  if (ids.has(theme.id)) throw new Error(`${directory.name}: duplicate id ${theme.id}`);
  ids.add(theme.id);
  if (required.some((key) => !/^#[0-9A-Fa-f]{6}$/.test(colors[key] ?? ""))) throw new Error(`${directory.name}: colors must use #RRGGBB`);
  if (!["LIST", "GRID"].includes(theme.presentation?.libraryLayout ?? "LIST")) throw new Error(`${directory.name}: invalid library layout`);
  if (!["STANDARD", "COMPACT"].includes(theme.presentation?.playerLayout ?? "STANDARD")) throw new Error(`${directory.name}: invalid player layout`);
  const presentation = theme.presentation ?? {};
  if (!["NONE", "ARTWORK_BLEED", "ASSET"].includes(presentation.background ?? "NONE")) throw new Error(`${directory.name}: invalid background`);
  if (presentation.background === "ASSET" && !presentation.backgroundAsset) throw new Error(`${directory.name}: asset background requires backgroundAsset`);
  if (presentation.background !== "ASSET" && presentation.backgroundAsset != null) throw new Error(`${directory.name}: backgroundAsset is only valid for asset backgrounds`);
  if ((presentation.effects ?? []).length > 4 || (presentation.effects ?? []).some((effect) => !["GRAIN", "VIGNETTE", "GRAYSCALE", "DUOTONE", "BLUR"].includes(effect.kind) || !(effect.strength >= 0 && effect.strength <= 1))) throw new Error(`${directory.name}: invalid effect`);
}

console.log(`Validated ${ids.size} Relay theme pack(s).`);
