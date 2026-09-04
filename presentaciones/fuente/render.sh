#!/bin/bash
# Usage: ./render.sh out/deck.pptx [outdir]  -> PDF + slide-N.jpg files in outdir (default: same dir as pptx, subfolder <name>_img)
set -e
SK=/root/.claude/skills/synced/225d14bc-19fb-4f3e-8bec-82b83196cce9_5f9f9854-0322-4bac-8e86-a5d75f2f037c/pptx
PPTX="$(realpath "$1")"
NAME="$(basename "${PPTX%.pptx}")"
DIR="${2:-$(dirname "$PPTX")/${NAME}_img}"
mkdir -p "$DIR"
rm -f "$DIR"/slide-*.jpg "$DIR/$NAME.pdf"
python3 $SK/scripts/office/soffice.py --headless --convert-to pdf --outdir "$DIR" "$PPTX" >/dev/null 2>&1
pdftoppm -jpeg -r 110 "$DIR/$NAME.pdf" "$DIR/slide"
ls -1 "$DIR"/slide-*.jpg
