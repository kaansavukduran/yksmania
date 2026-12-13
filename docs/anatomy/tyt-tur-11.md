# TYT-TUR-11 · İsim, sıfat ve tamlamalar

**Öğrenci görevi** Önce “Neyin kapağı?” sorusunun yanıtını değiştir. Sonra “mavi” sözcüğünü taşı. Hangi parçanın rengi belirtiliyor? Hangisinin rengi hakkında karar veremezsin?

| Ders ve bölüm | Kopya Kağıdı | Karşılaştırma |
| --- | --- | --- |
| `#/lesson?id=isimler-isim-tamlamasi` · Tamlayanı değiştir, kapağı taşı | `#/cheatsheets?topic=detail-252` | “Kutunun mavi kapağı” ve “sepetin mavi kapağı” arasında kapak aynı kalır. Tamlayan değişince kapak öteki bütüne geçer. |
| `#/lesson?id=sifatlar` · Sıfatı taşı, nitelenen adı bul | `#/cheatsheets?topic=detail-253` | “Mavi kutunun kapağı” kutunun rengini, “kutunun mavi kapağı” kapağın rengini bildirir. |

[Aynı model](../../src/learning/phraseWorkshop.ts) çizimi, sözcük sırasını, nitelenen adın alt çizgisini, ekleri ve ekran okuyucu açıklamasını belirler. Hareket azaltılınca kapak doğrudan yerine oturur. Her Kopya Kağıdı iki çözülmüş örnek sunar. Derste keman ve çekmece soruları yeni bağlamda sırasıyla sahiplik ve nitelemeyi sınar. Seçime özgü açıklama kontrolle açılır ve yanıt değişince silinir. Çalışma XP yazmaz.

**Dayanak** [TTKB 2026 YKS Türk Dili ve Edebiyatı](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=17) fiziksel s. 17 ve 18'de metinde isim ve sıfatları, [s. 27 ve 28'de](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=27) isim ve sıfat tamlamalarını bulmayı ve işlevlerini belirlemeyi kapsar. 13 Aralık 2026'da incelenen PDF 581 sayfa, 21.896.317 bayt. SHA-256 `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Özgün örnekler ve çizim [belirtili isim tamlaması](../../src/learning/forge093Turkish.ts#L91) ve [sıfatın ilgili adla bağı](../../src/learning/forge093Turkish.ts#L253) için hazırlandı. 2027 sınav kapsamı hakkında çıkarım yapılmadı.

**Kontrol** [Model testleri](../../tests/phrase-workshop.test.ts) dört dizilişi ve iki sorunun tek doğru yanıtını, [tarayıcı testi](../../tests/e2e/phrase-workshop.spec.ts) klavye akışını, çevrimdışı Kopya Kağıdı yolunu, dar ekranı, yanıt değişimini ve öğrenme kaydının korunmasını denetler.
