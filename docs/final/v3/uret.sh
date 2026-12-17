#!/bin/bash
set -eu
tmp=${RENDER_DIR:-$(mktemp -d)}
mkdir -p "$tmp"
node v3/sunum.cjs
STATIC_PPT="$tmp/final-sunum.pptx" node v3/sunum.cjs
soffice -env:UserInstallation=file://"$tmp/lo" --headless --convert-to pdf --outdir . "$tmp/final-sunum.pptx"
pdftoppm -scale-to 1920 -png final-sunum.pdf "$tmp/s"
montage "$tmp"/s-??.png -thumbnail 480x270 -tile 3x -geometry +5+5 -background '#223347' -quality 94 sunum-onizleme.jpg
