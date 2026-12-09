# MNU Listening & Writing lesson

Standalone lesson page: `dist/mnu.html`. Existing Miro-style lessons are separate.

Run from this project folder:

```powershell
node server.mjs
```

Open http://127.0.0.1:4173/mnu.html. Node.js is required; no npm installation or build is needed. If the port is already occupied by this project's server, open that URL directly.

## Content and audio

- `dist/mnu-content.js`: original listening scripts, Russian translations, questions and evidence.
- `dist/mnu-writing.js`: models, phrase banks, writing exercises and prompts.
- `dist/mnu.js`: lesson UI, audio players, scoring, drafts, teacher rubric and mock exam.
- `dist/audio/mnu/*.mp3`: 22 original recordings using British neural voices. Basic playback needs no paid API, installed voices, or TTS service.
- Browser speech synthesis is an optional fallback; voices and timing depend on the device.

Generate recordings again with `generate-mnu-audio.py` after installing `edge-tts` and `imageio-ffmpeg` in the workspace `.mnu-tools` folder (or adjust the import path). Audio generation requires internet; playback of generated MP3 files does not.

Run content checks: `node check-mnu.mjs`. Check JavaScript: `node --check dist/mnu.js`.

## Deployment

Deploy the existing static `dist` folder. For Vercel choose **Other**, no install/build command, output directory **dist**. There are no server-side keys or mandatory accounts. HTTPS or localhost is recommended for clipboard access.

Student progress, drafts and grades use localStorage under `mnu-key-prep-v1`. Each browser profile has separate data. Teacher Mode is a convenience toggle, not access control. The mock timer continues through reloads; Listening is locked after moving to Writing. Writing is scored manually, never by a simulated AI grader.

Original independent teaching material based on the supplied brief. It is not an official MNU or Cambridge test. The 40–70 word range and 30-point combined scale are for this training resource.
