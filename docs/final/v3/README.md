> Arşiv. Bu betikler önceki 28 slaytlık sürüme aittir. Güncel sunum yüklenen PowerPoint üzerinden düzenlendi. Betikleri çalıştırmak mevcut dosyaların üzerine yazar.

# Final sunumunu üretme

docs/final dizininde Node.js, LibreOffice, Poppler, ImageMagick, FFmpeg ve PyMuPDF kurulu ortamda çalıştırın. Kaynak kareler ve klipler depoda mevcut. Demo kesitlerini yenilemek için önce v3/klip.sh betiğini inceleyin.

```bash
deps=$(mktemp -d)
npm install --prefix "$deps" pptxgenjs@4.0.1 qrcode pngjs
NODE_PATH="$deps/node_modules" bash v3/uret.sh
python3 v3/paket.py
```

PDF için aynı slaytlar video kapak kareleriyle dışa aktarılır. Paket betiği metinleri, sayfa sınırlarını, yerleşim kutularını, süreleri, gömülü dosyaları, yerel video bağlantılarını ve ZIP bütünlüğünü kontrol eder.
