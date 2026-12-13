# TYT-GEO-04 · İki çemberin buluştuğu nokta

[Üçgen eşitsizliği ve açı–kenar ilişkileri](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-geo-ucgen-esitsizligi-031) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=topic-tyt-geo-ucgen-esitsizligi-031)

[TTKB 2026 YKS, fiziksel ve basılı s. 129](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=129) metninde ve sayfa görüntüsünde 9.4.1.2 (a, b) kenar ile karşı açı arasındaki ilişkiyi, 9.4.1.3 (a, b) üç doğru parçasının hangi durumda üçgen oluşturduğunu ve üçüncü kenarın aralığını dinamik olarak incelemeyi kapsar.

[Önceki atölye](../../src/learning/GeometryFoundation031Lab.tsx) verilen üç uzunluğu ve alanı denetler. [Yeni sahnede](../../src/learning/RodCompassFigure.tsx) iki kolun bütün olası uçları aynı ölçekteki iki çemberle gösterilir. Tabanın sol ve sağ uçları çemberlerin merkezleridir. Öğrenci iki iz arasındaki en kısa uzaklığı, iki temas biçimini ve iki kesişimi karşılaştırır. Çemberler kesiştiğinde iki C konumu birbirinin yansımasıdır ve aynı açıları verir.

## Karşılaştırmalar

- 6 ve 4 cm’lik kollarda taban 1 cm olursa içteki çember dıştakine 1 cm uzakta kalır. 2 cm’de çemberler içten teğettir.
- 8 cm’de iki kesişim vardır. 8 cm en uzun kenardır ve karşısındaki C açısı en büyüktür.
- 10 cm’de dıştan temas vardır. 11 cm’de uçlar arasında en az 1 cm kalır.
- Kağıtta 2, 8 ve 10 cm karşılaştırılır. Uygulama sorusunda kollar 7 ve 3 cm olur. 4 ve 10 cm seçenekleri farklı sınırlara karşılık gelir. 5 cm aralıkta kaldığı için üçgen verir.

[Hesaplar](../../src/learning/rodCompass.ts) mevcut 031 modelinin koordinatlarını ve açılarını kullanır. Sıfır uzunluk seçilemez. Eşit kolların farkı sıfırken içten temas düğmesi gösterilmez. Öğrenci tüm değişiklikleri elle yapar. Deneme yanıta göre açıklama gösterir ve puan yazmaz.

[Birim testi](../../tests/rod-compass.test.ts) 1.539 ayarı Heron formülüyle bağımsız karşılaştırır. 489 üçgen, 153 teğet ve 897 ayrı çember durumu bulunur. [Tarayıcı testi](../../tests/e2e/rod-compass.spec.ts) çizilen üç çubuğun uzunluğunu, iki izin yarıçaplarını, temas sayısını ve en kısa açıklığı dersin içinde kontrol eder. Ayrıca 320 px, azaltılmış hareket, klavye, çevrimdışı kağıt ve öğrenme kaydı denetimlerini kapsar. Yayın doğrulaması ayrıdır.
