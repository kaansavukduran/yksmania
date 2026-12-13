# TYT-KIM-16 · pH kâğıdı hangi aralığı gösteriyor?

Ders `asit-baz-tuz-ozellikleri`, Kopya Kağıdı `detail-187`. İkisi de “Günlük numuneyi kanıtla tanı” bölümünü kullanır. Önceki tablo, bitkisel göstergeler, geçiş aralıkları ve tuz örnekleri korunur.

## Kaynak ve karar

- [TTKB 2026, fiziksel ve basılı s. 191](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=191), Kimya 10.3.1.1 c, ç, d, e. Öğrenci bir göstergenin rengini skala ile karşılaştırır ve etiketteki pH değerini yorumlar. Sirke, limon suyu, çamaşır suyu, NaOH, HCl ve NaCl örneklerini kapsar. Logaritma hesabı gerekmez.
- [OpenStax Chemistry 2e §14.2, Şekil 14.5](https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh). pH kâğıdındaki boyalar ve 25 °C’de sulu çözeltinin sınıflandırılması. Bir ürünün pH değeri bileşime göre değişebilir.
- Çizim özgün bir alıştırmadır. Altı renk bölgesi, örneklerin tam sayı etiketlerini gruplar. Gerçek şeritler kendi anahtarıyla okunur. Sirke, limon suyu ve sabunlu su için dersin `dailyPhTable` değerleri kullanılır. Diğer sayılar öğretim amaçlı varsayımlardır. Çamaşır suyu için boyanın solabileceği belirtilir. Evde deney önerilmez.

## Nasıl sınanır?

1. Sirke seçiliyken sarıya bas. Seçimi gösteren çerçeve 5–6’ya yerleşir, örnek etiketi gizli kalır. Turuncuda çerçeve 3–4’ü kapsar ve ok 3’ü gösterir. Renk adı ve pH bölgesi metinden de okunur.
2. Örneği değiştir. Önceki çerçeve ve ok kaybolur. NaCl için 7, amonyum klorür için 5 ve sodyum asetat için 9 değerlerini sınıflandır. Kopya Kağıdı bu üç tuzu bir çözümlü örnekte karşılaştırır.
3. Aktarım sorusunda sabunlu su ile sodyum asetat aynı mavi aralığa düşer. Renk tek başına kesin pH vermez.

`tests/ph-paper.test.ts` sınırları, tablo uyumunu ve karşı örneği denetler. `tests/e2e/ph-paper.spec.ts` normal girişte çevrimdışı ders ve kağıt, klavye, dar ekran, kalıcı öğrenme durumu ve XP denetimidir. Bu kapsam yalnızca pH gösterge etkinliğidir. Asit ve bazların tepkimeleri, metaller ve günlük kullanımlar ayrı kalır.
