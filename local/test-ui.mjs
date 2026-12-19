// A new interface language can be added without touching the app: registerUi, then t().
import assert from "node:assert/strict";
const g = globalThis; g.document = { documentElement: {}, body: {} }; g.window = { confirm: () => true };
g.MutationObserver = class { observe() {} disconnect() {} };
g.NodeFilter = { SHOW_TEXT: 4 }; g.document.createTreeWalker = () => ({ nextNode: () => false }); g.document.body = { nodeType: 1 };
const { registerUi, t, setLang, listUi, hasUi } = await import("../engine/i18n.js");
assert.deepEqual(listUi().map((x) => x[0]), ["en", "es"]);
assert.equal(t("Scene"), "Scene");                       // English by default
registerUi("xx", { name: "Test", strings: { "Scene": "Skena" }, patterns: [[/^Level (\d+)$/, "Lvl $1"]] });
assert.ok(hasUi("xx")); assert.deepEqual(listUi().map((x) => x[0]), ["en", "es", "xx"]);
setLang("xx"); assert.equal(t("Scene"), "Skena"); assert.equal(t("Level 3"), "Lvl 3"); assert.equal(t("Atlas"), "Atlas"); // untranslated stays English
setLang("es"); assert.equal(t("Scene"), "Escena"); assert.equal(t("Level 3"), "Nivel 3");
setLang("zz"); assert.equal(t("Scene"), "Scene");        // unknown code falls back to English
console.log("ok  interface languages: register, translate, fall back");
