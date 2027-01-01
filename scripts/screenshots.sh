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
rm -f "$out"/*.webp
for tab in net-worth investments assets spending real-estate journal news; do
  picture "desktop-$tab" "desktop-$tab" 2080
  picture "phone-$tab" "phone-$tab" 600
done
picture phone-strategy phone-strategy 600
picture phone-compare phone-compare 600
# The phone's cards: its whole width but for its outline, so their shadows are never cut.
picture card-investments phone-performance 780 4 490 772 900
picture card-spending phone-budgets 780 4 212 772 1000
picture card-real-estate phone-property 780 4 500 772 1000
picture card-policy phone-policy 780 4 660 772 1000
picture card-net-worth desktop-net-worth 1500 640 858 2146 942
picture card-assistant desktop-assistant 1200 1510 456 1264 1100
picture card-advisor-profile phone-advisor-profile 780 4 270 772 1000
picture card-advisor-requests phone-advisor-requests 780 4 520 772 1000
picture card-advisor-clients phone-advisor-clients 780 4 660 772 1000
picture card-advisor-client desktop-advisor-client 1500 584 176 2256 1866
du -h "$out"/*.webp
