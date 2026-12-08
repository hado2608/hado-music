#!/usr/bin/env bash
#
# Print the w/h for every thumbnail in public/images/media/, so you can
# paste the right numbers into content/media.ts.
#
#   ./scripts/measure-media.sh
#
# The masonry grid uses these to reserve the right space before an image
# loads. Wrong numbers mean the layout jumps as the page settles.

set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../public/images/media"

for f in *.jpg *.png; do
  [ -e "$f" ] || continue
  w=$(sips -g pixelWidth  "$f" 2>/dev/null | tail -1 | awk '{print $2}')
  h=$(sips -g pixelHeight "$f" 2>/dev/null | tail -1 | awk '{print $2}')
  printf 'thumbnail: "/images/media/%s",\n    w: %s,\n    h: %s,\n\n' "$f" "$w" "$h"
done
