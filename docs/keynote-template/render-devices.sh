#!/bin/zsh
# Re-render the 3D device shots for slides 1 and 2 with your own screenshots.
#
#   1. Put screenshots in ./screens:  mac.png  iphone-left.png  iphone-right.png  (.jpg also works)
#      Mac: a MacBook Pro screenshot (3456×2234 or 3024×1964). iPhone: 1179×2556.
#      Other sizes are centre-cropped to fit, never stretched. Missing ones use a placeholder.
#   2. Run:  ./render-devices.sh
#   3. In Keynote, click the devices on slide 1 → Format → Image → Replace → renders/slide-1.png
#      (same for slide 2 with renders/slide-2.png). Position, size and your text stay as they are.
#
# Needs only the Xcode command line tools (swiftc). First run compiles the renderer (~30 s).
set -euo pipefail
cd "${0:A:h}"

MAC_MODEL="MacBook_Pro_PROLED_XDR.usdz"
PHONE_MODEL="Apple_iPhone_18_Pro_Max_Black_2026.usdz"
BIN="render/.scene-bin"

if [[ ! -x "$BIN" || "render/scene.swift" -nt "$BIN" ]]; then
  echo "Compiling renderer…"
  swiftc -O render/scene.swift -o "$BIN"
fi

pick() {
  for ext in png jpg jpeg; do
    [[ -f "screens/$1.$ext" ]] && { echo "screens/$1.$ext"; return; }
  done
  echo "render/placeholders/$1.png"
}
MAC=$(pick mac); LEFT=$(pick iphone-left); RIGHT=$(pick iphone-right)
echo "Mac: $MAC | iPhone L: $LEFT | iPhone R: $RIGHT"

mkdir -p renders
"$BIN" "$MAC_MODEL" "$PHONE_MODEL" hero renders/slide-1.png 3840 2160 "$MAC" "$LEFT" "$RIGHT"
"$BIN" "$MAC_MODEL" "$PHONE_MODEL" side renders/slide-2.png 3840 2160 "$MAC" "$LEFT" "$RIGHT"

echo
echo "Done → renders/slide-1.png, renders/slide-2.png"
echo "In Keynote: select the devices image → Format → Image → Replace."
