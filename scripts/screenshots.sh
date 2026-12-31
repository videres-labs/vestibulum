#!/usr/bin/env bash
# Takes the site's pictures again (public/images/*.webp) after the app's look changes: the app itself,
# drawn off screen by videres_wealth's own harness on invented data. Nothing is read from the network.
#
#   scripts/screenshots.sh [path to videres_wealth]     # needs Flutter and cwebp (brew install webp)
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
app="$(cd "${1:-$here/../../videres_wealth}" && pwd)"
out="$here/../public/images"
command -v cwebp > /dev/null || { echo "cwebp is missing: brew install webp" >&2; exit 1; }

made="$(mktemp -d)"
entry="$app/tool/screenshots/site.dart"
[[ ! -e "$entry" ]] || { echo "$entry is already there" >&2; exit 1; }
trap 'rm -rf "$made" "$entry"' EXIT
cp "$here/screenshots/site.dart" "$entry"

# The device leaves when the pictures are taken: flutter run then ends too, with an error or not.
(cd "$app" && SCREENSHOTS_OUT="$made" flutter run --show-test-device -d flutter-tester \
  -t tool/screenshots/site.dart < /dev/null > "$made/log" 2>&1) || true

picture() { # name, source, width, [crop: x y w h]
  local name=$1 source=$2 width=$3
  shift 3
  [[ -f "$made/$source.png" ]] || { cat "$made/log" >&2; echo "$source wasn't taken" >&2; exit 1; }
  cwebp -quiet -q 84 -m 6 ${1:+-crop "$@"} -resize "$width" 0 "$made/$source.png" -o "$out/$name.webp"
}

mkdir -p "$out"
for tab in net-worth investments spending real-estate; do
  picture "desktop-$tab" "desktop-$tab" 2080
  picture "phone-$tab" "phone-$tab" 600
done
picture card-investments phone-performance 780 26 490 728 900
picture card-net-worth desktop-net-worth 1500 640 858 2146 942
picture card-spending phone-budgets 780 26 212 728 1000
picture card-real-estate desktop-real-estate 1500 641 895 2144 905
picture card-assistant desktop-assistant 1200 1510 456 1264 1100
picture card-stress-test phone-stress-test 720 26 200 728 1260
picture card-projection phone-projection 720 26 200 728 1260
picture card-taxes phone-taxes 720 26 200 728 1010
du -h "$out"/*.webp
