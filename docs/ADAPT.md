# Adapting Enseña to another language

Enseña is one app. A language is a **pack**: a folder of plain data that says how one community speaks, what the model may do with it, and what scenes learners see. Most communities never need to change the code.

## Choose how much to take on

| Route | You get | You keep control of | Cost |
|---|---|---|---|
| **A pack only** | The shared app, with your language in it | Your pack and recordings, on any web server you choose | None. No fork. |
| **A pack in this repository** | Your language listed in Settings for everyone | The pack, once you agree it may be public | A pull request |
| **A fork** | Your own address, name, icon and interface language | Everything | You merge updates from here |

Start with the first. Move to a fork only if you need your own hosting, your own name on the app, or an interface in a language that is not English or Spanish.

## A pack only

1. Start one: `node local/new-pack.mjs <id> "<Language, community>"`. It writes `packs/<id>/` with the model switched off and every blank marked `FILL IN`. For another variety of a language that already has a pack, add `--from packs/es-pa` to keep that structure.
2. Replace every `FILL IN`, with speakers. Leave a field empty rather than guess. Fields are described in [PACK-FORMAT.md](PACK-FORMAT.md) and [PACKS.md](PACKS.md).
3. Check it: `node local/check-pack.mjs packs/<id>`. Errors must be fixed. Warnings are choices to make on purpose.
4. Put the folder on any web server that lets other sites read its files (GitHub Pages does). Open it with `?pack=https://your-host/your-pack/`, or in Settings under **Open a language pack from a folder**.
5. Add scenes in the app: **Teach**, then **Record a scene**, with a speaker. **Export language pack** writes the folder back out, recordings and each speaker's consent included.

## What your language needs

| Feature | What it needs | If it is missing |
|---|---|---|
| Spoken lines | A phone voice for the language, listed in `voice.locales` | Leave `locales` empty. The app plays recordings only. |
| Speech recognition (say it, then compare) | A language Whisper knows, set in `asr` | Leave `asr` out. There is no on-device model, so checking speech needs a community server that knows the language. |
| Model-written scenes, word analyses, Ask | A model that handles the language, and the community's agreement in `charter` | They start off. The app shows only what speakers wrote. |
| Letters phones lack | `orthographies[].chars` | No letter buttons. |
| Translations | `glossLanguage`: the language learners read | Defaults to English. |
| Colours | `theme.accent` and `theme.accent2` | The app's navy, pale blue and coral. |

Whether a model "handles" a language is for its speakers to judge. For many languages it does not, and the charter exists so that the answer is theirs.

## Interface in another language

The app's own buttons and instructions are English, with Spanish built in. To add one more:

1. `node local/ui-strings.mjs > ui-strings.tsv` lists every English string with its Spanish, as a table to hand to a translator.
2. Copy `engine/ui/template.js` to `engine/ui/<code>.js`, fill in the pairs, and import it in `engine/ui/index.js`.
3. It appears in Settings under **Language of the app**. Anything not translated stays in English, so a partial file is fine to start.

Scenes, situations and word notes are never translated here. They belong to the pack and are written in its gloss language.

## A fork

Keep your changes in the places built for them, so that updates from here merge cleanly:

- `packs/` and `lang/<your-id>/` for the language
- `engine/ui/` for an interface language
- `icons/`, `manifest.webmanifest`, the title in `index.html`, and the cache name in `sw.js` for the app's name and look
- `relay/wrangler.toml` (`ALLOWED_ORIGIN`) if you use the relay for remote pilots

Then `git remote add upstream https://github.com/rderoock/ensena` and merge from `upstream` when you want fixes. Changing the engine itself (`app.js`, `engine/`, `styles.css`) is fine, but each change is one you carry through every merge, so send it upstream if it helps others.

Change the repository links in the README, the issue templates and `docs/`, and decide what your own repository says about who may see recordings. The licence of the code is in `LICENSE`.

## Before you publish anything

A pack committed to a public repository is published. Scenes, analyses and recordings should live where the community controls them, or be committed only with its agreement, as `charter.sharing` records. The check warns when `sharing` is empty. See [COMMUNITIES.md](COMMUNITIES.md) for what differs between communities, and [BRING-YOUR-DATA.md](BRING-YOUR-DATA.md) for bringing in ELAN, FLEx or Mukurtu data with each speaker's consent attached.

## Getting a pack reviewed

Speakers can review a pack without touching code. Open an issue with the **Speaker review of a pack** template and say which scenes and words are wrong, in whatever words they use. Reviewed packs change `charter.status` to `speaker-reviewed`, with who reviewed it in `charter.review`.
