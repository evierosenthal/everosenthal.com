#!/usr/bin/env bash
#
# Regenerate the web-sized photo copies in www/ from the originals in photos/.
# The originals are never modified. Safe to re-run; existing outputs are overwritten.
#
#   bash tools/build-photos.sh
#
# Requires `sips`, which ships with macOS.

set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
src_dir="$root/photos"
out_dir="$root/www/photos"
thumb_dir="$out_dir/thumb"
img_dir="$root/www/img"

mkdir -p "$out_dir" "$thumb_dir" "$img_dir"

count=0
for src in "$src_dir"/*.jpeg "$src_dir"/*.jpg "$src_dir"/*.png; do
  [ -e "$src" ] || continue

  file="$(basename "$src")"
  base="${file%.*}"

  # The game screenshot is not a gallery photo; it is handled separately below.
  [ "$base" = "neon_nebula" ] && continue

  # Full size: longest edge 1600px, used by the lightbox.
  sips -s format jpeg -s formatOptions 72 -Z 1600 "$src" --out "$out_dir/$base.jpeg" >/dev/null
  # Thumbnail: longest edge 640px, used by the gallery grid.
  sips -s format jpeg -s formatOptions 65 -Z 640 "$src" --out "$thumb_dir/$base.jpeg" >/dev/null

  count=$((count + 1))
  echo "  $file -> $base.jpeg (1600px + 640px)"
done

# The Neon Nebula title screen stays a PNG — it is UI and text, which JPEG smears.
if [ -e "$src_dir/neon_nebula.png" ]; then
  sips -Z 900 "$src_dir/neon_nebula.png" --out "$img_dir/neon-nebula.png" >/dev/null
  echo "  neon_nebula.png -> img/neon-nebula.png (900px)"
fi

echo "Done: $count gallery photos."
