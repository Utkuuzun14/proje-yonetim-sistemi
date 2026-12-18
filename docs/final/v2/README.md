# V2 üretimi

docs/final içinden çalışın. [sunum.cjs](sunum.cjs) başındaki tests ve cover dizilerini, ci adresini, sha sabitini ve tarihleri aynı koşunun kanıtıyla güncelleyin. Gövde, Markdown, üretim notları ve [akis.json](akis.json) içindeki tarihli bilgileri de kontrol edin. 600 saniye aşılırsa üretim durur. [kesit.sh](kesit.sh) yalnızca yeni tam sayfa çekimlerinden kesit almak gerektiğinde kullanılır.

Node 22+, pptxgenjs@4.0.1, qrcode@1.5.4, pngjs@7, Python 3 ve PyMuPDF, LibreOffice, ImageMagick, Poppler gereklidir. Arial veya Liberation Sans kullanın. Örnek Linux komutları:

```bash
deps=$(mktemp -d)
npm install --prefix "$deps" pptxgenjs@4.0.1 qrcode@1.5.4 pngjs@7
NODE_PATH="$deps/node_modules" RENDER_DIR="$deps/render" bash v2/uret.sh
```

Betik PPTX, PDF, önizleme, final-sunum.md, konuşmacı notları, kontrol verisi ve ZIP’i günceller. Mert metni, soru-cevap, prova ve kalite belgesini ayrıca gözden geçirin. MP4 dosyasını değiştirmeden paketler. Grafikler için test sayılarını ve kapsamı tek bir sürümden alın. Önizlemeyi ve varsa taşmaları commit öncesinde inceleyin.
