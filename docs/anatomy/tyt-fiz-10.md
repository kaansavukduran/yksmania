# TYT-FIZ-10 · Aynı yükün iki küredeki dağılımı

[Ders](../../src/learning/chargePatch.ts) `#/lesson?id=durgun-elektrik` · [Dağılım](../../src/learning/ChargePatchFigure.tsx) · Kopya Kağıdı `#/cheatsheets?topic=detail-122`

[TTKB 2026 YKS, fiziksel ve basılı s. 161](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=161), 9.6.1.2 a. Elektriklenen iletken ve yalıtkanlarda yük dağılımlarının simülasyonla karşılaştırılması. Faraday kafesi, topraklama ve Coulomb yasası ayrı hedeflerdir.

Dersin “İletken ve yalıtkanda aynı yük başka dağılır” başlığına şekil bağlandı. Önceki 093 laboratuvarı elektron alışverişini, etkiyi ve bağlantı sırasını ele alıyor. Burada her seçim bağımsızdır. Başlangıçtaki nötr küre topraktan yalıtılmıştır. Yüklemede aynı miktarda elektron verilir, kaynak uzaklaştırılır, dış alan yoktur. Yük kaçağı ihmal edilir.

Altı işaret eşit miktarda fazla yükü temsil eder. Tek tek elektron konumları gösterilmez. İletken kürenin dış yüzeyindeki düzgün dağılım iki yarıda eşittir. Kuru plastik modelinde yük temas bölgesinde kalır. Giriş tarafını değiştirmek yeni bir deney başlatır, önceki kürenin yükünü öteki yanına taşımaz. Sivri uçlu iletken alıştırması, düzgün kürenin simetrisini genelleme hatasını sınar.

- `tests/charge-patch.test.ts` altı düzen, ortak toplam, ayrık işaretler, giriş tarafı ve iki malzemeli statik çözüm.
- `tests/e2e/charge-patch.spec.ts` 320 px, çevrimdışı gerçek ders, klavye, malzeme ve yön değişimi, alıştırma, erişilebilirlik, yeniden açılan Kopya Kağıdı, değişmeyen öğrenme verisi.
