# TYT-MAT-27 · Kombinasyon ve binom

| Ders | Kopya Kağıdı | Atölye |
| --- | --- | --- |
| [Kombinasyon](#/lesson?id=tyt-mat-kombinasyon-kaynak-034) | [İkili seçim](#/cheatsheets?topic=topic-tyt-mat-kombinasyon-kaynak-034) | Baskı şeridinde aynı seçimi bul |
| [Binom açılımı](#/lesson?id=tyt-mat-binom-kaynak-035) | [Üç yapraklı terim](#/cheatsheets?topic=topic-tyt-mat-binom-kaynak-035) | Dört kalıptan binom katsayısını çıkar |

MEB TTKB 2026 kapsamının fiziksel ve basılı 133. sayfası metin ve sayfa görüntüsünden doğrulandı. 10.1.1.4 seçimi alt kümelerle, 10.1.1.6 iki terimli açılımı Pascal üçgeniyle ilişkilendirir. 10.1.1.5 kapsamındaki tarihsel anlatım mevcut binom dersindedir. Çizimdeki kalıplar ve örnekler özgündür. [MEB TTKB 2026 YKS kapsamı, s. 133](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=133)

Kombinasyon atölyesinde baskı sırası tersine çevrildiğinde kâğıttaki izler yerinde kalır. Öğrenci kaç yaprak bastığını değiştirip o sayıda yaprağı olan bütün desenleri karşılaştırabilir. Boş desen de sayılır. Kopya Kağıdı iki yapraklı altı desene karşılık gelen on iki sıralı basışı açıklar.

Binom atölyesinde dört basılabilir hücre dört ayrı çarpanı gösterir. Her yaprak x, boş bırakılan hücre 1 ile çarpma anlamına gelir. Konumları farklı ama yaprak sayıları eşit baskılar aynı üslü terimi verir. Çözümlü örnek üç yapraklı dört farklı desenin neden 4x³ verdiğini gösterir. Ayrı beş kalıplı sorular aynı ilkenin yeni durumda uygulanmasını ister.

Ders kimlikleri kaynak katalogla ve canlı uygulamanın kaynaklarıyla karşılaştırıldı. Eski `calisma-konulari.csv` binom dersini TYT-MAT-26 satırına bağlamış olsa da `ANATOMY_UNITELER.md` içindeki TYT-MAT-27 başlığı açıkça binomu içerir. İki atölye ayrı ders kimlikleriyle açılır.

`tests/print-blocks.test.ts` tüm 65 basış sırasını, 16 ayrı deseni, katsayıları ve çözümlü iki kağıdı denetler. Üç yerel birim testi geçti. `tests/e2e/print-blocks.spec.ts` gerçek derslerin klavye etkileşimini, dar ekranı, çevrimdışı kağıtları ve öğrenme kaydını denetler. Bu dosyadaki tarayıcı testlerinin ve iki yayının sonucu sürüm kabulünde tutulur.
