# TYT-KIM-11 · Yemek sodasının ayrışması

[Kimyasal tepkimeler ve denklemler](https://kaansavukduran.github.io/yksmania/#/lesson?id=tepkimeler-denklemler) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-175)

İlk taslakta 3 NaHCO₃ → Na₂CO₃ + 2 CO₂ + 2 H₂O yazılır. İki tarafta da 18 atom vardır. Öğrenci satırlardaki boş dairelerden solda bir Na, sağda bir H fazla olduğunu görür. Her katsayı 1 ile 4 arasında seçilebilir. Daireler atom sayısını temsil eder. Bu, bağ geometrisi veya tepkime mekanizması çizimi değildir.

Katı sodyum hidrojen karbonatın ısıtılarak ayrışması için en küçük tam sayılar 2, 1, 1, 1 olur. Sırasıyla 2 Na, 2 H, 2 C ve 6 O eşleşir. Kağıt bu durumu gösterir. 4, 2, 2, 2 için de eşitlik kabul edilir ve sadeleştirme açıklanır. Mevcut [katı kütlesi](../../src/learning/depth222.ts) ve [gaz çıkışı](../../src/learning/depth223.ts) örneklerindeki aynı ayrışma burada eşit toplamlı bir karşı örnekle çalışılır.

[MEB TTKB 2026 YKS](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=189) fiziksel s. 189, 10.1.3.1 a, b ve ç. Metin ve sayfa görünümü kontrol edilen dosyanın SHA-256 özeti `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. [TYT Kimya](../TTKB2026_TYT_KIMYA.md) kayıtlarıyla ilişkili MEBİ Konu Özetleri fiziksel 66, basılı 64. sayfada girenler, ürünler, atom türü ve sayısını koruyarak denkleştirme bölümlerinin metni ve görseli incelendi. Deneme özgün. Tepkime türlerinin tümü bu çalışmaya dahil değildir.

[Birim testi](../../tests/atom-rows.test.ts) 256 katsayı dizisini tarayıp yalnız iki tam sayı çözümünü doğrular. [Tarayıcı testi](../../tests/e2e/atom-rows.spec.ts) çevrimdışı klavye, 320 pikselde çizim, sadeleştirme, ilk duruma dönüş ve kağıt akışını kapsar. Yayınlar ayrıca doğrulanır.
