#!/usr/bin/env bash
# docs/final klasöründe çalıştırın. RENDER_DIR çıktı PNG'lerinin dizinidir.
set -eu
out=${RENDER_DIR:-$(mktemp -d)}
mkdir -p "$out"
node v2/sunum.cjs
soffice -env:UserInstallation=file://$(mktemp -d) --headless --convert-to pdf final-sunum.pptx
pdftoppm -scale-to 1920 -png final-sunum.pdf "$out/s"
montage "$out"/s-??.png -thumbnail 480x270 -tile 3x -geometry +6+6 -background '#263451' -quality 94 sunum-onizleme.jpg
python v2/kontrol.py
python v2/paket.py
