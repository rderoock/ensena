// A new pack starts valid enough to open, with the model off and every blank marked, and the check refuses it until filled in.
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { newPack } from "./new-pack.mjs";
import { packFromData } from "../lang/pack-data.js";

const tmp = mkdtempSync(join(tmpdir(), "newpack-")), dir = join(tmp, "xx-test");
newPack("xx-test", "Testish, a test town", { folder: dir, gloss: "Spanish" });
const m = JSON.parse(readFileSync(join(dir, "pack.json"), "utf8"));
const P = packFromData(m, { samples: m.samples.map((p) => JSON.parse(readFileSync(join(dir, p), "utf8"))) });
assert.equal(P.id, "xx-test"); assert.equal(P.glossLanguage, "Spanish");
assert.equal(P.charter.modelWritesLanguage, false); assert.equal(P.charter.modelAnalyses, false); assert.equal(P.charter.ask, false); assert.equal(P.charter.status, "draft");
assert.deepEqual(P.voice.locales, []);
assert.throws(() => newPack("xx-test", "Again", { folder: dir }), /already has a pack/);
assert.throws(() => newPack("Bad Id", "x"), /lowercase/);
let r = spawnSync("node", ["local/check-pack.mjs", dir], { encoding: "utf8" });
assert.equal(r.status, 1); assert.match(r.stdout + r.stderr, /still say FILL IN/);
// fill the blanks the check asks for, and it passes with warnings only
let txt = readFileSync(join(dir, "pack.json"), "utf8").replace(/FILL IN[^"\\]*/g, "ok"); writeFileSync(join(dir, "pack.json"), txt);
const sc = readFileSync(join(dir, "scenes/first.json"), "utf8").replace(/FILL IN[^"\\]*/g, "ok"); writeFileSync(join(dir, "scenes/first.json"), sc);
r = spawnSync("node", ["local/check-pack.mjs", dir], { encoding: "utf8" });
assert.equal(r.status, 0, r.stdout + r.stderr);
// --from keeps the structure and marks the copied text
const d2 = join(tmp, "es-mx"); newPack("es-mx", "Mexican Spanish", { folder: d2, from: "packs/es-pa" });
const m2 = JSON.parse(readFileSync(join(d2, "pack.json"), "utf8"));
assert.match(m2.styleGuide, /^FILL IN/); assert.equal(m2.asr.code, "es"); assert.equal(m2.charter.modelWritesLanguage, false); assert.equal(m2.samples.length, 1);
console.log("ok  new pack: starts safe, check refuses placeholders, --from copies structure");
