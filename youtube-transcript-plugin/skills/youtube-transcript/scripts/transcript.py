#!/usr/bin/env python3
"""Save a YouTube video's transcript as a text file."""
import argparse
import os
import re
import subprocess
import sys
import venv
from pathlib import Path
from urllib.parse import parse_qs, urlparse

ENV = Path(__file__).resolve().parent.parent / ".venv"
PY = ENV / ("Scripts/python.exe" if os.name == "nt" else "bin/python")
ID = re.compile(r"[A-Za-z0-9_-]{11}")


def video_id(value):
    value = value.strip()
    if ID.fullmatch(value):
        return value
    url = urlparse(value if "://" in value else "https://" + value)
    host = (url.hostname or "").lower()
    parts = [p for p in url.path.split("/") if p]
    found = ""
    if host == "youtu.be" and parts:
        found = parts[0]
    elif host == "youtube.com" or host.endswith(".youtube.com"):
        if parts == ["watch"]:
            found = parse_qs(url.query).get("v", [""])[0]
        elif len(parts) > 1 and parts[0] in ("shorts", "live", "embed"):
            found = parts[1]
    return found if ID.fullmatch(found) else None


def fail(code, message):
    print(message, file=sys.stderr)
    sys.exit(code)


def ensure_env():
    """Re-run inside the skill's own virtual environment."""
    if Path(sys.prefix).resolve() == ENV.resolve():
        return
    ready = PY.exists() and subprocess.run(
        [str(PY), "-c", "import youtube_transcript_api"], capture_output=True
    ).returncode == 0
    if not ready:
        print("First run: installing youtube-transcript-api...", file=sys.stderr)
        venv.create(ENV, with_pip=True, clear=True)
        subprocess.run(
            [str(PY), "-m", "pip", "install", "-q", "--disable-pip-version-check",
             "youtube-transcript-api>=1.2,<2"], check=True)
    sys.exit(subprocess.run([str(PY), __file__, *sys.argv[1:]]).returncode)


def stamp(seconds):
    s = int(seconds)
    return f"[{s // 3600:02d}:{s % 3600 // 60:02d}:{s % 60:02d}] "


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("video")
    ap.add_argument("--lang", default="en")
    ap.add_argument("--timestamps", action="store_true")
    ap.add_argument("--out", type=Path)
    ap.add_argument("--force", action="store_true")
    # An ID may start with "-", which argparse would read as an option.
    argv = sys.argv[1:]
    dashed = next((a for a in argv if a.startswith("-") and not a.startswith("--")
                   and ID.fullmatch(a)), None)
    if dashed:
        argv.remove(dashed)
        argv += ["--", dashed]
    args = ap.parse_args(argv)
    vid = video_id(args.video)
    if not vid:
        fail(2, f"Not a YouTube video link or ID: {args.video}")
    out = args.out or Path(f"{vid}.txt")
    if out.exists() and not args.force:
        fail(2, f"{out} already exists. Use --force to overwrite it.")
    ensure_env()

    from youtube_transcript_api import (
        IpBlocked, NoTranscriptFound, RequestBlocked, TranscriptsDisabled,
        YouTubeTranscriptApi)
    try:
        listing = YouTubeTranscriptApi().list(vid)
        codes = [t.language_code for t in listing]
        # Accept regional variants, such as en-GB for en.
        wanted = [args.lang] + [c for c in codes if c.startswith(args.lang + "-")]
        try:
            track = listing.find_transcript(wanted)
        except NoTranscriptFound:
            names = "\n".join(f"  {t.language_code}: {t.language}" for t in listing)
            fail(3, f"No '{args.lang}' transcript. Available:\n{names}")
        lines = track.fetch()
    except (IpBlocked, RequestBlocked):
        fail(4, "YouTube blocked the request from this network. No transcript was saved.")
    except TranscriptsDisabled:
        fail(4, "This video has no captions. No transcript was saved.")
    except Exception as e:
        fail(4, f"Could not get the transcript ({type(e).__name__}): {str(e).strip()}")
    text = "\n".join((stamp(s.start) if args.timestamps else "") + s.text for s in lines)
    out.write_text(text + "\n", encoding="utf-8")
    print(f"Saved {track.language} transcript to {out.resolve()}")


if __name__ == "__main__":
    main()
