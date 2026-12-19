# Enseña

A phone app for learning how people really speak a language: you listen to a short scene, take its words apart, ask questions, then take part yourself. One app, with a language pack for each language or variety. Two are built in: **Panamanian Spanish** (the default) and **Singapore Malay**. Both were written by a model and wait for speakers to correct them. Other languages are added as packs, with no change to the code: see [docs/ADAPT.md](docs/ADAPT.md).

Enseña began as Serambi, the Malay prototype, and is also the prototype for **Enseña Común**, a learning tool for [Común](https://github.com/rderoock/comun) in which elders teach and the scenes come from the community. See [docs/ENSENA.md](docs/ENSENA.md).

## What it does

**Learn**
- **Scene.** A short conversation, read and heard as a bystander. Tap any word for its root, how it is built, where it comes from, and what choosing it says socially. Each line has a Grammar note, and Listen first hides the text until you have heard the line and said it yourself; with speech recognition on (on this device or a server), the app writes down what it heard and marks which words matched. Five levels, from first words to longer talk; Easier and Harder change it any time, and the app offers the next level after five scenes. The next scene is written in the background, so it opens at once.
- **Atlas.** Every word you open is filed under its root, so you see a word family grow.
- **Ask.** Questions about words, grammar or usage, about the scene or word you are on. Words in the answers open like any other.
- **Join.** Play one part in a new version of the scene. Nobody corrects you; the other characters answer as people would, and you see how a speaker would have said it.

**Teach** (with speakers, usually a younger person running the phone with an elder)
- **Record a scene.** The speaker tells a short conversation and the younger person records it line by line with one large button. Writing each line down can wait, or someone else can do it later. They can add what the speaker says about words, in the speaker's own voice if they like, and play it all back for the speaker to confirm. Learners see who told it and who wrote it down. No model is involved.
- **Correct the model.** The model tries to speak, the speaker accepts or corrects each line, and the model uses the corrections for the rest of the session. This is the pilot described in [docs/PILOT.md](docs/PILOT.md).

Speakers are added under a pseudonym, choose whether to be named, and say what their recordings may be used for. Deleting a speaker deletes everything recorded from them on the device.

## Getting started

1. Open **https://rderoock.github.io/ensena/** on your phone in Chrome or Safari and add it to the home screen. To run it on one machine instead, see [docs/LOCAL.md](docs/LOCAL.md).
2. In **Settings**, pick a model. The default, **On this device**, downloads a small open model once (about 1 to 2.5 GB) and runs it in the browser, with nothing leaving the phone; it needs WebGPU (recent Chrome, Edge or Safari). Or point it at a **community or local server**, or paste a Claude API key. Recording scenes needs no model.
3. For spoken Spanish, the phone needs a Spanish voice. Panamanian (es-PA) voices are rare; the app falls back to Latin American Spanish voices. Settings shows which voices the browser can use and what to do if there are none. On Android, Brave may hide them; Chrome does not.

To serve the app and a model from one machine, such as a community server, see [docs/LOCAL.md](docs/LOCAL.md).

## Communities and languages

Each community sets, in its own pack and on its own server, what differs between languages: whether there are first-language speakers, where a line comes from (speaker, learner or archive), spelling systems and their letters, varieties, who may hear what, and in which season. A community server can share confirmed scenes between phones under those rules, and withdrawing a scene removes it everywhere at the next sync. See [docs/COMMUNITIES.md](docs/COMMUNITIES.md), which also explains how this differs from Mukurtu.

## Help test it

Open the app on a phone or laptop and try three things: read the level 1 scene and tap a few words; in Settings, choose **On this device** and download the smaller model; then press **New scene**. Report what happened with the [test report form](https://github.com/rderoock/ensena/issues/new?template=test-report.md), or by email to rderoock@ucsc.edu if you don't use GitHub. Device and browser matter most: the in-browser model has not yet been run on real hardware.

Circled question marks next to most controls explain them in plain words. The app's screens can be switched to Spanish in Settings (**Language of the app**). Scenes and word notes stay in the language pack's own gloss language. To find screens still in English, open the app with `?i18n=missing` and run `missingStrings()` in the browser console.

## Other languages

A language pack holds what the app knows about one language and one community's way of speaking it, and the rules the community set for it. For languages that models handle poorly, the pack is written by speakers and the model is switched off. **To start one:** `node local/new-pack.mjs <id> "<Language, community>"`, then follow [docs/ADAPT.md](docs/ADAPT.md), which also covers hosting a pack without forking the app, adding an interface language, and keeping a fork up to date. [docs/PACKS.md](docs/PACKS.md) describes every field.

A pack is a plain folder of JSON and recordings that Aprende and other programs can read, with each speaker's consent attached to their scenes: [docs/PACK-FORMAT.md](docs/PACK-FORMAT.md). **Teach** exports and imports packs, and Settings opens one from a folder or an address. A language program with ELAN files, a FLEx dictionary or a Mukurtu export can bring them in, and write training data only from what its speakers agreed to: [docs/BRING-YOUR-DATA.md](docs/BRING-YOUR-DATA.md). Speakers can review a pack through an issue, with the **Speaker review of a pack** template.

## Limits

- Daily scenes, word origins and Ask answers come from a model. They can be wrong, and origins carry a confidence label. Recorded scenes come from speakers.
- Synthetic Spanish voices are mostly Mexican or US Latino, not Panamanian. They will not show the weak final -s or the clipped endings the scenes describe.
- Packs are not reviewed by speakers yet. The Panamanian Spanish and Singapore Malay packs are marked model-generated, and their scenes and origins can be wrong.
- Not yet tested: the in-browser text and speech models on a real device (only the setup screens and the no-WebGPU path were checked), a real local model, phones on a local network, and sessions with speakers other than the author.

## Licence

The code is AGPL-3.0, like the other Común repositories (`LICENSE`). A pack carries its own terms in its charter (`sharing`). The two built-in packs are public and contain no recordings. Fonts in `fonts/` are Atkinson Hyperlegible Next and Literata, under the SIL Open Font License.

## Plan

1. Have Panamanian and Singapore Malay speakers read their packs, correct what is wrong, and record scenes. Nothing in them is checked yet.
2. Compare a local model with the Claude API (`local/check-model.mjs`).
3. Fill in a real pack with a partner community and fix what the template gets wrong.
4. Ground word origins in a source the community trusts instead of the model's memory.
5. Local HTTPS for phones, sync to a community machine, and training in [Aprende](https://github.com/rderoock/aprende). These depend on Común's setup and on decisions that belong to the communities involved.

## For developers

Static site, no build step: plain ES modules served as files. `lang/` holds the built-in language packs (a base language plus a variety layer, joined by `lang/compose.js`, registered in `lang/index.js`); `packs/` holds the same packs as plain data, and any pack folder can be opened from an address. `engine/ui/` holds interface languages. `engine/` holds the model providers (Claude API or any OpenAI-compatible server), the prompts, and on-device storage (IndexedDB for recordings). `local/` holds the local server and the checking scripts. `relay/` holds the small Cloudflare Worker used for remote pilots.
