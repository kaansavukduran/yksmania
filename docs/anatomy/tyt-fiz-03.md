# TYT-FIZ-03 · Madde, kütle, hacim ve özkütle

[Ders](#/lesson?id=madde-ozkutle) · [Kopya Kağıdı](#/cheatsheets?topic=detail-115) · **Su seviyesinden özkütleyi bul**

TTKB 2026 kapsam belgesinin basılı ve fiziksel 155–156. sayfaları metin ve görüntü üzerinden denetlendi. 9.2.1.1 kapsamında kütle ve hacim birimleri, düzgün şekli olmayan cismin hacmi ve sabit sıcaklık ile basınçta özkütle ilişkisinin kurulması hedeflenir. Bu deney için ölçüm örnekleri ve cihaz çizimleri özgündür. [MEB TTKB 2026, s. 155–156](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=155)

Mevcut derste eşit kütleli örnekler, üç tür grafik ve karışım incelemeleri vardır. Yeni atölyede öğrenci numuneyi havada tartar, dereceli kaptaki suyu önce ve daldırmadan sonra okur. 1 mL ve 1 cm³ eşdeğerdir. Kütle ve hacim ayrı değiştirilebilir. Her ayar başka bir örnek anlamına gelir. Hacim arttıkça aynı biçimdeki silüetin boyutları hacim oranının küpköküyle değişir. Numuneler sudan yoğundur, su emmez, tamamen batar ve kap taşmaz.

Su yüzeyindeki içbükey çizginin en alt noktası gerçek ölçek okumasına oturur. Referans numunesi 80 g / 20 cm³, çözümlü kağıttaki numune ise 120 g / 30 cm³. Her ikisinde de özkütle 4 g/cm³. Ayrı soruda 35’ten 55 mL’ye yükselen seviyeye bakılarak 50 gramlık katının özkütlesi bulunur.

Üç odaklı birim testi geçti. `tests/sample-cylinder.test.ts` toplam 98 durumda kilogram yerine gramla alınan terazi okumasını, kabın ölçeğini, gerçek menisküs koordinatını, hacmi ve özkütleyi sınar. Bağımsız Chromium SVG yerleşim denetimi 320, 375 ve 1280 px’de 98’er çizimde sıfır sorun buldu. `tests/e2e/sample-cylinder.spec.ts` normal ders girişini, karşılaştırmaları, klavyeyi ve çevrimdışı çözümlü kağıdı denetler. Bu uçtan uca testin ve yayınların sonuçları ayrıca sürümde izlenir.
