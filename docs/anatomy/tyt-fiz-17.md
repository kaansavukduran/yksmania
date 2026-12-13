# TYT-FIZ-17 · Perdeden kaynağa bakmak

[Ders](../../src/learning/screenProbe.ts) `#/lesson?id=golge-yari-golge` · [Çizim](../../src/learning/ScreenProbeFigure.tsx) · Kopya Kağıdı `#/cheatsheets?topic=detail-132`

[TTKB 2026 YKS, fiziksel ve basılı s. 166](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=166), 10.4.2.1 a ve b. Öğrenci sınır ışınlarını izleyerek tam ve yarı gölgeyi açıklar. Çizim ölçüyü gösterir, alıştırma matematiksel hesap gerektirmez. Aynı kodla ilişkilendirilen Işık bilgisi (`detail-131`) ve malzeme saydamlığı bu deneyin dışındadır.

Önceki 213 tablosu sekiz sabit düzeni karşılaştırır. Yeni deney [aynı boy hesabına](../../src/learning/depth213.ts) 17 kaynak boyu, üst ve alt kenarı ayrı ayrı izleme, 65 perde konumu ve her konumdan kaynağın görünen bölümünü belirleme ekler. Lambanın önündeki kapalı bölüm, perdedeki noktayla kaynak arasına giren opak kartın izdüşümüdür.

İki boyutlu kesitte 6 cm’lik kart lamba ile perdenin tam ortasındadır. Kaynak üzerindeki s ile perde üzerindeki p arasındaki yolun orta yüksekliği (s+p)/2 olur. Bu değer −3 ile 3 cm arasında kaldığında yol kapalıdır. Noktasal kaynakta keskin sınır ayrı gösterilir. 12 cm’de tek nokta kalan tam gölge, daha geniş kaynakta tamamen kaybolur. Bölge renkleri görünürlük sınıfını anlatır. Aydınlanma şiddeti hesaplanmaz.

- `tests/screen-probe.test.ts` sınır ışınları, 1.105 gözlem konumu, teğetlik, sabit çözümlü çizim.
- `tests/e2e/screen-probe.spec.ts` 320 px, klavye, çevrimdışı ders ve kağıt, nitel alıştırma, erişilebilirlik ve öğrenme kaydının korunması.
