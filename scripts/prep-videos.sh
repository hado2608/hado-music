#!/usr/bin/env bash
#
# Turn raw clips into web-ready files for the media grid.
#
#   ./scripts/prep-videos.sh ~/Desktop/clips/*.mov
#
# For each input it writes, into public/videos/ and public/images/media/:
#   <name>.mp4   H.264, max 1080px tall, no audio track, fast-start
#   <name>.jpg   poster frame grabbed at 1 second
#
# Then add the clip to content/media.ts (the script prints the block).
#
# Needs ffmpeg:  brew install ffmpeg

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VID_DIR="$ROOT/public/videos"
IMG_DIR="$ROOT/public/images/media"

if ! command -v ffmpeg >/dev/null 2>&1; then
  echo "ffmpeg not found. Install it with:  brew install ffmpeg" >&2
  exit 1
fi

if [ $# -eq 0 ]; then
  echo "Usage: $0 <video files...>" >&2
  echo "Example: $0 ~/Desktop/clips/*.mov" >&2
  exit 1
fi

mkdir -p "$VID_DIR" "$IMG_DIR"

for src in "$@"; do
  [ -f "$src" ] || { echo "skip (not a file): $src" >&2; continue; }

  base="$(basename "${src%.*}")"
  # lowercase, spaces and punctuation to hyphens
  slug="$(echo "$base" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+|-+$//g')"

  out_mp4="$VID_DIR/$slug.mp4"
  out_jpg="$IMG_DIR/$slug.jpg"

  echo "→ $slug"

  # -an strips audio: these autoplay muted, so the audio track is dead weight.
  # +faststart moves the index to the front so playback can begin while loading.
  ffmpeg -loglevel error -y -i "$src" \
    -vf "scale='min(1080,iw)':'min(1920,ih)':force_original_aspect_ratio=decrease" \
    -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p \
    -movflags +faststart -an \
    "$out_mp4"

  ffmpeg -loglevel error -y -ss 1 -i "$src" -frames:v 1 -q:v 4 "$out_jpg" 2>/dev/null \
    || ffmpeg -loglevel error -y -i "$src" -frames:v 1 -q:v 4 "$out_jpg"

  size="$(du -h "$out_mp4" | cut -f1 | tr -d ' ')"
  echo "   $out_mp4 ($size)"
  echo "   $out_jpg"
  echo
  echo "   Add to content/media.ts:"
  cat <<BLOCK
  {
    type: "video",
    src: "/videos/$slug.mp4",
    thumbnail: "/images/media/$slug.jpg",
    shape: "tall",
    alt: "DESCRIBE THIS CLIP",
  },
BLOCK
  echo
done

echo "Done. Paste the blocks above into content/media.ts and edit shape + alt."
