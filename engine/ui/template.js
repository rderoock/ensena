// Template for a new interface language. Copy to engine/ui/<code>.js (the code is the language's ISO 639 code),
// fill in the translations, and add `import "./<code>.js";` to engine/ui/index.js.
//
// Only what is translated changes; any string left out stays in English, so a partial file is fine to start.
// `node local/ui-strings.mjs` lists every English string with its Spanish translation as a starting point.
// Text that belongs to a language pack (scenes, situations, word notes) is never translated here.
import { registerUi } from "../i18n.js";

registerUi("xx", {
  name: "FILL IN: the language's name, as its speakers say it",
  strings: {
    "Scene": "FILL IN", "Atlas": "FILL IN", "Past": "FILL IN", "Ask": "FILL IN", "Teach": "FILL IN", "Settings": "FILL IN",
    // "English text exactly as it appears": "translation",
  },
  // Text with a name or a number in it. The first part is a pattern, the second the replacement ($1 is the first group).
  patterns: [
    // [/^Level (\d+)$/, "FILL IN $1"],
  ],
  credit: [],
});
