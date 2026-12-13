# TYT-GEO-06 · Özel üçgenler

[Özel üçgende boy değişir, oran korunur](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-geo-dik-ucgen-031) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=topic-tyt-geo-dik-ucgen-031)

[Ünite sırası](../ANATOMY_UNITELER.md) özel bir üçgeni büyütürken değişmeyen bir kenar oranını inceletir. [Mevcut ders](../../src/learning/geometryFoundation031.ts) içinde “Özel üçgenler” bölümü var. Çalışma çizelgesindeki Dik Üçgen dersi ve kağıdı TYT-GEO-05 ile ortak. Pisagor ve Öklid’den ayrı olarak burada sabit açıda benzerlik ve karşı kenar / hipotenüs oranı ölçülür.

[TTKB 2026 YKS Matematik](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=131) basılı ve fiziksel s. 131 metni ve görüntüsü incelendi. 9.4.4.3(a, b, ç) kapsamında dar açıların sinüsünü, 30°, 45° ve 60° için özel üçgenlerle ve sayısal araçla bulma hedeflendi. Kosinüs, tanjant ve kotanjant bu sahnenin kapsamı dışında. 13 Aralık 2026'da doğrulanan 21.896.317 baytlık belgenin SHA-256 özeti `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.

Ölçüm tahtasında sol alt köşe ve çizim birimi sabit. Kenarları büyütmek gerçekten daha büyük bir gönye verir. 60° için kısa kenar 2 cm iken karşı kenar 2√3 cm ve hipotenüs 4 cm. Kısa kenarı iki katına çıkarınca 4√3 cm ile 8 cm elde edilir. İki oranın da değeri √3/2. 45° seçiminde eş dik kenarlar ayrıca çizgiyle işaretlenir. Kağıt aynı gönyedeki iki dar açıya göre karşı kenarın değişimini gösterir.

[Birim testi](../../tests/special-ratio.test.ts) dokuz ayarda çizilen kenarları ölçerek Pisagor ve sinüsü bağımsız kontrol eder. [Tarayıcı testi](../../tests/e2e/special-ratio.spec.ts) ders ve kağıda çevrimdışı erişimi, klavyeyi, tablodaki işareti, SVG ölçülerini ve kayıtların korunmasını denetler. Sürüm ve host kabul sonuçları ayrıca izlenir.
