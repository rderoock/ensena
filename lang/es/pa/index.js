// Variety layer: Panamanian Spanish as spoken.
// A base language supplies morphology and history; this layer supplies how one country's speakers
// actually talk, what it is contrasted with, and where the scenes happen.
// Written by a model, not by a Panamanian speaker. It is a starting point for speakers to correct.
import { SAMPLE_SCENE, FIRST_SCENE } from "./sample.js";

export default {
  id: "pa",
  name: "Panamanian Spanish",
  shortName: "Panamanian",
  endonym: "Español panameño",
  // What this variety is distinguished from. Drives the "In Panama" layer on each word.
  contrastWith: "classroom Spanish and the Spanish of Mexico and Spain",
  voice: { locales: ["es-PA", "es-419", "es-US", "es-MX", "es-CO", "es-VE", "es-CU", "es"], nameHint: "español|spanish|castellano" },
  theme: { accent: "#12766a", accent2: "#956500" },
  charter: { status: "model-generated", authors: ["Roberto de Roock"], orthography: "Standard Spanish spelling, with an apostrophe for common clippings such as pa' and to'", sharing: "Private for now. Contains no recordings of community speech.", notes: "Scenes and word analyses are written by a model, not by a Panamanian speaker. Slang is kept to a minimum on purpose. Origins carry a confidence label. A speaker must review this before it is used for teaching." },
  askStarters: [
    "Why do Panamanians drop the s at the end of words?",
    "When do people say tú, usted or vos in Panama?",
    "Which words here came from English or Indigenous languages?",
    "What do pa' and to' mean, and when are they used?",
  ],

  styleGuide: `VARIETY: PANAMANIAN SPANISH AS SPOKEN
- Natural, everyday spoken Spanish as used in Panama, mostly in the capital and the central provinces. Not textbook formal, not text-message shorthand.
- Spell in standard Spanish. Show only the most common clippings with an apostrophe (pa' for para, to' for todo, na' for nada), and only in relaxed speech. Do not spell out sound changes such as a weakened final -s, d-dropping or r and l swaps. Describe them in the "variety" field when a word shows them.
- Address: write tuteo (tú with its usual verb forms) between peers, with children and from elders to younger people. Use usted with elders, strangers and in service talk. Do not use vos by default. Vos is heard in some western provinces; if a character uses it, say so in "variety".
- Endearments are normal: mija/mijo, mi amor, mi vida, doña and don with a first name. Keep them realistic to the speaker's age and role.
- Light local vocabulary is welcome only where you are confident it is Panamanian (for example fonda, tienda, doña, chao). Leave out slang you are unsure of. Never invent a regional word to make a scene sound local.
- Settings are Panamanian: dollars and cents (and the balboa coin), the Metro de Panamá and buses, Casco Viejo, San Francisco, El Cangrejo, Calidonia, San Miguelito, the Cinta Costera, a fonda, a corner shop, the mercado de mariscos, a home in the interior (Las Tablas, Chitré, Santiago, David). Foods: sancocho, arroz con pollo, hojaldras, carimañolas, patacones, chicheme.
- Contact with English is real (Canal Zone, the Caribbean coast, commerce). A loanword or an English switch is natural when it is common; say where it comes from.
- AVOID Mexican and Peninsular forms and settings (ahorita, órale, chido, mande, vosotros, vale, coger meaning to take, ordenador, zumo) unless the scene is about the contrast.`,

  ladder: [
    { tier: "transactional", situations: [
      "ordering lunch at a fonda", "buying small things at a corner shop (tienda)", "taking a taxi in Panama City",
      "buying fish at the mercado de mariscos", "asking the way to a Metro station", "a pharmacy counter",
      "buying fruit from a street vendor", "paying a bus fare" ] },
    { tier: "social", situations: [
      "neighbours greeting each other on the street", "coworkers at lunch", "friends meeting at a plaza",
      "parents waiting outside a school", "two people on the Metro", "friends watching a baseball game" ] },
    { tier: "family and ceremony", situations: [
      "a Sunday lunch at a grandmother's house", "a phone call with an aunt", "cooking for a birthday party",
      "a family dinner where an elder asks about work", "getting ready for Carnaval in Las Tablas", "a visit to relatives in the interior" ] },
    { tier: "extended talk", situations: [
      "telling a friend about something that went wrong on the way to work", "debating where to go for the weekend",
      "explaining a decision to an older relative", "friends arguing about the best sancocho", "giving advice to a younger cousin" ] },
  ],

  sample: FIRST_SCENE,
  samples: [FIRST_SCENE, SAMPLE_SCENE],
};
