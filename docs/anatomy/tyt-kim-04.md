# TYT-KIM-04 · Periyodik sistem ve özellikler

[İyonlaşma enerjisi dersi](#/lesson?id=iyonlasma-enerjisi) · [İyonlaşma enerjisi Kopya Kağıdı](#/cheatsheets?topic=detail-150)

“Hangi atom ilk elektronunu bırakabilir?” atölyesi iki nötr gaz atomuna aynı enerjide birer foton sunar. Her bölmede bir elektronun ayrılması için gereken eşik, öğrencinin ayarladığı enerjiyle karşılaştırılır. Öğrenci üçüncü periyotta komşu atomları soldan sağa, ikinci grupta yukarıdan aşağıya seçebilir. Her örnek için aynı enerji ayarı, ortak göstergenin konumunu, çizimi, sayısal tabloyu ve ekran okuyucu açıklamasını belirler. Çizim tek fotonla ayrılmanın enerji bakımından mümkün olup olmadığını gösterir. Soğurma olasılığı, iyonlaşma verimi ve uyarılmış durumlar modellenmez. Elektron noktalarının konumları şematiktir.

## Kapsam ve ölçüm verisi

2026 TTKB belgesinin fiziksel ve basılı 185. sayfası metin ve sayfa görüntüsü olarak incelendi. 9.2.3.3 periyodik özelliklerin değişim eğilimlerini, aralarında iyonlaşma enerjisini ve görsel simülasyonla açıklamayı içerir. Burada deneysel eşikler eşit enerjiyle yorumlanır. Öğrenciden ölçüm tekniği veya orbital denklemi istenmez. Mg/Al ve P/S için kısa alt kabuk açıklamaları ilgili sapmanın nedenini açıklar. [MEB TTKB, s. 185](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=185) · [OpenStax Chemistry 2e, §6.5](https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties)

PubChem periyodik tablosunun `IonizationEnergy` alanı ve temel hâl elektron dizilimleri okundu. Tablodaki basamaklar, bir atomun ilk iyonlaşma enerjisini eV cinsinden verir. Her element ayrıca Royal Society of Chemistry’nin kJ/mol cinsinden yayımladığı birinci iyonlaşma değeriyle karşılaştırıldı. Buradaki değerler üründe çevrimdışı bulunur. [NIH PubChem, kaynak tablosu](https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/JSON) · [RSC periyodik tablo](https://periodic-table.rsc.org/)

| Yön | İlk iyonlaşma enerjileri (eV) |
| --- | --- |
| 3. periyot, soldan sağa | Na 5,139 · Mg 7,646 · Al 5,986 · Si 8,152 · P 10,487 · S 10,360 · Cl 12,968 · Ar 15,760 |
| 2. grup, yukarıdan aşağıya | Be 9,323 · Mg 7,646 · Ca 6,113 · Sr 5,695 |

Düşüşlerin biri Mg ile Al, öteki P ile S arasındadır. Örneğin 10,42 eV’de P için eşik henüz aşılmamıştır. S’nin eşiği daha düşük olduğundan iyonlaşma enerji bakımından mümkündür. İkinci grupta aşağı inildikçe bu örneklerde ilk elektron daha düşük enerjiyle ayrılabilir. [RSC magnezyum](https://periodic-table.rsc.org/element/12/magnesium) · [RSC alüminyum](https://periodic-table.rsc.org/element/13/aluminium) · [RSC fosfor](https://periodic-table.rsc.org/element/15/phosphorus) · [RSC kükürt](https://periodic-table.rsc.org/element/16/sulfur)

Bu bölüm, dersteki ikinci periyot grafiğinin ve ardışık iyonlaşma enerjisi çalışmasının sonuna eklenir. Çözümlü Kopya Kağıdı, fosfor ve kükürdün aynı foton karşısında neden farklı sonuç verdiğini gösterir. Atölyedeki aktarım sorusu Mg ile Al çiftini kullanır.

Dört birim testi 11 atomun verisini bağımsız molar değerlerle, eşik sınırlarını, tüm komşu çiftlerin sıralamasını, görseli ve çözümlü kâğıdı denetler. Chromium’da 320, 375 ve 1280 px için on çiftin her biri üç enerji ayarında incelendi. 90 SVG denetiminde yerleşim sorunu görülmedi. Ders, klavye, çevrimdışı açılış ve öğrenci kayıtlarının korunması için tarayıcı senaryosu hazırlandı. [Birim testleri](../../tests/ionization-gate.test.ts) · [Tarayıcı senaryosu](../../tests/e2e/ionization-gate.spec.ts)
