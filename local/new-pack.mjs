#!/usr/bin/env node
// Starts a language pack as a folder of plain data, with the model switched off and every blank marked FILL IN.
//   node local/new-pack.mjs <id> "<Language, community>" [--folder packs/<id>] [--gloss English] [--from <existing pack folder>]
//   e.g. node local/new-pack.mjs tcb-yaqui "Yaqui, Pascua Yaqui Tribe" --gloss English
// With --from, copy the structure of a pack that already exists (for another variety of the same language,
// start from its folder) and mark the variety's own text FILL IN. Then:
//   node local/check-pack.mjs <folder>     errors must be fixed; warnings are choices to make on purpose
// Open it with ?pack=<folder>/ . See docs/ADAPT.md.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export function newPack(id, name, { folder, gloss = "English", from } = {}) {
  if (!/^[a-z0-9][a-z0-9_-]*$/.test(id || "")) throw new Error("The id may use lowercase letters, digits, - and _ only, e.g. tcb-yaqui.");
  if (!String(name || "").trim()) throw new Error("Give the pack a name, e.g. \"Yaqui, Pascua Yaqui Tribe\".");
  const out = folder || `packs/${id}`;
  if (existsSync(join(out, "pack.json"))) throw new Error(`${out} already has a pack. Nothing was changed.`);
  mkdirSync(join(out, "scenes"), { recursive: true });
  let m;
  if (from) {
    if (!existsSync(join(from, "pack.json"))) throw new Error(`${from} is not a pack folder.`);
    m = JSON.parse(readFileSync(join(from, "pack.json"), "utf8"));
    const fill = (k) => { if (m[k]) m[k] = `FILL IN: ${k}. (Copied from ${from}; replace it with this community's own.)\n\n${m[k]}`; };
    for (const k of ["styleGuide", "learner", "rootNotes"]) fill(k);
    m.id = id; m.variety = id.split("-").slice(1).join("-") || id; m.base = m.base || id.split("-")[0];
    m.name = name; m.shortName = name; m.endonym = ""; m.contrastWith = ""; m.askStarters = []; m.ladder = [{ tier: "FILL IN: first tier", situations: ["FILL IN: a situation in one line"] }];
    delete m.exported;
  } else {
    m = {
      format: "comun-language-pack", version: 1, id, base: id.split("-")[0], variety: id.split("-").slice(1).join("-") || id, baseName: name,
      name, shortName: "FILL IN: short name", endonym: "", contrastWith: "", glossLanguage: gloss,
      voice: { locales: [], test: "" },
      learner: "FILL IN: who the learners are and what they already know of the language.",
      theme: { accent: "#a9c4ff", accent2: "#f0a07a" },
      rootNotes: "",
      styleGuide: "FILL IN: this variety as spoken\n- FILL IN: what is ordinary in speech here, and what a learner should not be taught as ordinary.\n- FILL IN: how elders, relatives and strangers are addressed.\n- FILL IN: places and things scenes may mention.",
      originLayers: ["Inherited", "Borrowed", "Other", "Unknown"],
      ladder: [{ tier: "FILL IN: first tier, e.g. greetings and small exchanges", situations: ["FILL IN: a situation in one line"] }],
      askStarters: [], vitality: "spoken", varieties: [], orthographies: [], sources: ["speaker", "learner", "archive"],
      access: [{ id: "public", label: "Anyone" }, { id: "community", label: "Community members" }, { id: "restricted", label: "Stewards only" }],
      defaultAccess: "community", seasonal: false,
    };
  }
  // The charter starts with everything the model could do switched off. The community turns each on, if it wants to.
  m.charter = { status: "draft", modelWritesLanguage: false, modelAnalyses: false, ask: false, authors: [], review: "", orthography: "", sharing: "", notes: "" };
  m.glossLanguage = m.glossLanguage || gloss;
  m.samples = ["scenes/first.json"]; m.scenes = [];
  writeFileSync(join(out, "scenes/first.json"), JSON.stringify({
    id: "first", date: "sample", title: "FILL IN: a short title", setting: "FILL IN: where this happens and who is there", tier: "FILL IN: matches a tier in the ladder",
    speakers: [{ id: "A", name: "FILL IN", role: "FILL IN", gender: "female" }, { id: "B", name: "FILL IN", role: "FILL IN", gender: "male" }],
    turns: [{ speaker: "A", text: "FILL IN: a line in the language", translation: "FILL IN: the translation" }, { speaker: "B", text: "FILL IN: the reply", translation: "FILL IN: the translation" }],
    words: {}, curiosity: { title: "", body: "" },
  }, null, 1));
  writeFileSync(join(out, "pack.json"), JSON.stringify(m, null, 1));
  writeFileSync(join(out, "README.txt"), `Language pack: ${name}\nStarted with local/new-pack.mjs. Every FILL IN must be replaced by someone who speaks the language.\nThe model is switched off (see "charter" in pack.json). Open it with ?pack=<this folder>/ . Format: docs/PACK-FORMAT.md. Guide: docs/ADAPT.md.\n`);
  return out;
}

if (process.argv[1]?.endsWith("new-pack.mjs")) {
  const a = process.argv.slice(2), flag = (n) => { const i = a.indexOf(`--${n}`); return i < 0 ? undefined : a[i + 1]; };
  const pos = a.filter((x, i) => !x.startsWith("--") && !(i && a[i - 1].startsWith("--")));
  try { const out = newPack(pos[0], pos[1], { folder: flag("folder"), gloss: flag("gloss"), from: flag("from") }); console.log(`Started ${out}. Next: replace every FILL IN, then  node local/check-pack.mjs ${out}`); }
  catch (e) { console.error(`${e.message}\nUsage: node local/new-pack.mjs <id> "<Language, community>" [--folder <dir>] [--gloss English] [--from <pack folder>]`); process.exit(2); }
}
