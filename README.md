# youtube-skill-installation

Tools and content for a Hindi/Hinglish HVAC YouTube channel, plus a Claude Code plugin that fetches YouTube transcripts.

## What is here

| Folder | Contents |
|---|---|
| `youtube-transcript-plugin/` | Claude Code plugin with the `youtube-transcript` skill |
| `video-maker/` | Scripts and animation code that build the HVAC videos |
| `channel/` | Playlist plan, upload schedule and thumbnails |

## youtube-transcript skill

Needs Python 3. To install it as a personal skill:

```bash
mkdir -p ~/.claude/skills && cp -r youtube-transcript-plugin/skills/youtube-transcript ~/.claude/skills/
```

The first run installs `youtube-transcript-api` in the skill's own `.venv`. YouTube blocks most cloud servers, so run it on your own computer. It has not been tested on a real transcript yet, because YouTube blocked the cloud session it was written in.

## video-maker

Each video has an id (`01`, `01b`, `02` to `13`):

- `episodes/<id>.txt`: narration, one line per sentence, as `scene|Hindi speech|Hinglish caption`
- `episodes/<id>.js`: scene drawings, added to the shared `lib.html` (01 to 03 are complete pages, `<id>.page.html`)

You need Python 3, Node.js with Playwright and Chromium, ffmpeg, and the Noto Sans font.

```bash
pip install kokoro-onnx sherpa-onnx soundfile numpy
```

Download these into `video-maker/models/` (not stored in git):

- [`kokoro-v1.0.onnx`](https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx), saved as `kokoro.onnx`
- [`voices-v1.0.bin`](https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin), saved as `voices.bin`
- [`sherpa-onnx-whisper-small`](https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2), unpacked; it checks that the speech is understandable

Then build a video from inside `video-maker/`:

```bash
python tts.py 0 1 04 && python mix.py 04 && node render.js shot 04 && node render.js render 04
```

`tts.py` takes a worker number, the number of workers and the ids. `shot` makes a preview sheet and thumbnail, `render` makes the MP4. Output goes to `episodes/` and is not stored in git.

## Not in this repository

Finished MP4 files, voice models, and the ISHRAE Databook PDF used as a reference (copyright ISHRAE). This project is not affiliated with ISHRAE.
