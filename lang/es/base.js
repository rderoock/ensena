// Base language: Spanish. What holds across varieties lives here.
// A variety layer (lang/es/<variety>/) adds how one place and community actually speaks.

export default {
  id: "es",
  name: "Spanish",
  originLayers: ["Latin", "Arabic", "Greek", "Germanic", "French", "Italian", "Portuguese", "English", "Indigenous American", "African", "Other", "Unknown"],
  voice: { locales: ["es-419", "es-US", "es-MX", "es"], fallback: "es-MX", test: "Buenos días, ¿cómo está?", nameHint: "español|spanish|castellano" },
  asr: { whisper: "spanish", code: "es" },
  learner: "An English-speaking adult who studied classroom Spanish and can read it, intermediate. He wants to hear how people actually talk and understand why: what is dropped or changed in speech, where words come from, and what each choice says about register and relationship.",
  languageNotes: `SPANISH, ACROSS VARIETIES
- Words are built from a root plus endings and affixes: verb endings that mark person, tense and mood; gender and number on nouns and adjectives; diminutives and augmentatives (-ito, -illo, -ón, -azo, -ísimo); prefixes (re-, des-, in-); -mente adverbs.
- Clitic pronouns (me, te, se, lo, la, le, nos) attach before the verb or to the end of an infinitive or command, and se has several jobs.
- Ser and estar both mean "be" and are chosen by what is said about the subject, not by how long it lasts.
- Address is a choice: tú, usted, and in some regions vos, each with its own verb forms. Usted keeps distance or shows respect.
- Spoken Spanish drops, merges and softens sounds; spelling mostly does not show it.`,
  rootNotes: `Give the dictionary form as root: the infinitive for verbs, the masculine singular for nouns and adjectives. For a diminutive or other derived form, give the base word as root and the ending in affixes. For a contracted spoken form (pa', to', na'), give the full form as root and say so. Most core words descend from Latin; name Arabic, Indigenous American, African and other layers only where there is solid evidence.`,
};
