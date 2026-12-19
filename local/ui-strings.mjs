// Lists every English string the app can translate, with the Spanish as a starting point, as a tab-separated table.
// Give it to a translator: fill the third column, then put the pairs in engine/ui/<code>.js (see engine/ui/template.js).
//   node local/ui-strings.mjs > ui-strings.tsv
import { uiStrings } from "../engine/i18n.js";
const es = uiStrings("es");
const clean = (s) => String(s).replace(/[\t\r\n]+/g, " ");
console.log("English\tSpanish\tYour language");
for (const [en, sp] of Object.entries(es)) console.log(`${clean(en)}\t${clean(sp)}\t`);
