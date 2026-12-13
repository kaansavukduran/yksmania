# TYT-GEO-09 · Dik üçgende trigonometrik oranlar

[Direk büyürken hangi oranlar aynı kalır?](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-geo-trigonometrik-oranlar-040) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=topic-tyt-geo-trigonometrik-oranlar-040)

[Ünite sırası](../ANATOMY_UNITELER.md) sabit açıda ölçek değişimini, [ders çizelgesi](calisma-konulari.csv) 040 numaralı trigonometrik oranlar dersini gösterir. [Önceki çizimler](../../src/learning/sectionFigures/geometryFiguresCircle040.ts) kenar adları ve benzerliği ayrı anlatır. Bu deneyde öğrenci direk ile halatın kurduğu üçgende önce açıyı ve karşı kenarı seçer, ardından açıyı sabit tutarak direği büyütür.

A zemindeki bağlantı, B direğin tabanı, C tepesi. AB, BC ve AC uzunlukları metre olarak sırasıyla (8, 6, 10), (12, 9, 15), (16, 12, 20) olur. AC her boyda hipotenüstür. A için karşı kenar BC olduğundan tan A = 3/4. C için karşı kenar AB olduğundan tan C = 4/3. Yanlış seçimde ipucu verilir. Doğru seçimde ölçümlerle sadeleştirilmiş oranlar aynı tabloda okunur. Kağıt iki açıyı aynı boyda karşılaştırır.

[MEB TTKB 2026 YKS Matematik](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=131) basılı ve fiziksel s. 131 metni ve görseli incelendi. 9.4.4.3(a, c, ç) sinüs, kosinüs, tanjant ve kotanjantın dik üçgende tanımı, gerçek hayat problemleri ve teknoloji kullanımını kapsar. Direk örneği özgündür. 13 Aralık 2026’da doğrulanan 21.896.317 baytlık dosyanın SHA-256 özeti `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.

[Birim testi](../../tests/guy-wire.test.ts) SVG kenarlarını ölçüp dört oranı iki köşeden bağımsız hesaplar. [Tarayıcı testi](../../tests/e2e/guy-wire.spec.ts) klavyeyle yanlış kenar seçimini, altı doğru durumu, çevrimdışı ders ve kağıdı, dar ekranda etiketleri ve öğrenme verisini denetler. Yayın kanıtı ayrıca izlenir.
