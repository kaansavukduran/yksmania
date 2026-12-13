# TYT-TUR-15 · Ek fiil ve fiilimsiler

Bir tiyatro günlüğündeki olayla hikâyedeki oyuncuyu karşılaştır. Her dersin **Araçlar ve içindekiler** bölümünde kendi etkinliği bulunur.

| Ders | Etkinlik | Kopya Kağıdı |
|---|---|---|
| [Ek fiil](https://kaansavukduran.github.io/yksmania/#/lesson?id=ek-fiil) | Perde açık mıydı, açıldı mı? | [detail-259](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-259) |
| [Fiilimsiler](https://kaansavukduran.github.io/yksmania/#/lesson?id=fiilimsiler) | Açmak, açan, açınca neye bağlanıyor? | [detail-260](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-260) |

Adresler mevcut derslere gider. Yeni etkinliklerin iki sunucudaki durumu sürüm yayımlanınca ayrı ayrı doğrulanır. Konu dökümünde bu başlıkla da ilişkilendirilmiş isim tamlamaları ayrıca TYT-TUR-11 kapsamındadır.

## Kaynaklar

- [TTKB 2026 YKS, s. 24](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=24) günlük ve blog metinlerindeki fiillerin işlevini, [s. 26](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=26) hikâyedeki fiilimsilerin işlevini kapsar. İlk kazanım ek fiili ayrıca adlandırmaz. Fiziksel ve basılı sayfa numaraları aynı. 13 Aralık 2026 tarihinde bu iki sayfanın metni ve görüntüsü karşılaştırıldı. Dosya 581 sayfa, SHA-256 `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. 2027 kapsamı ayrıca doğrulanmalıdır.
- [TDK, Ek-fiilin Yazılışı](https://tdk.gov.tr/icerik/yazim-kurallari/ek-fiilin-yazilisi/) ayrı ve bitişik yazım ile ünlüden sonra gelen y sesini açıklar. [TDK Güncel Türkçe Sözlük, fiilimsi](https://sozluk.gov.tr/gts?ara=fiilimsi) 18752 numaralı kayıtta ad, sıfat ve zarf görevlerini ayırır. İkisine de 13 Aralık 2026 tarihinde erişildi.
- [Ek fiil dersinin ilk bölümü](../../src/learning/forge014Turkish.ts#L15), [kip katmanları](../../src/learning/forge014Turkish.ts#L54), [fiilimsilerde üç görev](../../src/learning/forge015Turkish.ts#L16) ve [yüklemde fiilimsi](../../src/learning/forge015Turkish.ts#L65) ile karşılaştırıldı. Önceki ders tabloları ve örnekler korunur. Günlük ve hikâye cümleleri özgündür.

## Çizimi ve yanıtı denetle

| Yüklem | Dört temsili karede perde açıklığı (%) | Dil bilgisi kanıtı |
|---|---|---|
| açıktı | 100, 100, 100, 100 | açık + idi, geçmişteki durum |
| açılıyordu | 15, 35, 55, 75 | açılıyor + idi, geçmişte süren iş |
| açıldı | 0, 30, 65, 100 | açıl- + -dı, tek kip eki |

Ölçek iki kanadın arasındaki açıklığın tam açıklığa oranıdır. Oranlar bir sahne yorumudur. Sözcüklerden kesin açıklık, süre veya hız çıkarılamaz.

Fiilimsiler etkinliğinde öğrenci yüklemi, fiilimsi grubunu ve işlevi ayrı seçer. Işık öğrencinin tahminini gösterir. İpi çekme işi “perdeyi açmak” öznesine, oyuncu “perdeyi açan” niteleyicisine, saat ise “perdeyi açınca” zaman bildiren grubuna karşılık gelir. Her yanıt değişikliğinde önceki denetim kalkar.

**Bahçede dene** iki derste de “Koşan çocuk bahçedeydi.” cümlesine geçer. İlkinde bahçede + idi yapısı, ikincisinde çocuk adını niteleyen koşan sözü aranır. İki kağıtta da ilgili dört çözüm doğrudan okunur.

[Model testleri](../../tests/curtain-grammar.test.ts) · [Önceki ders ve kağıtları koruma](../../tests/depth226.test.ts) · [Çevrimdışı öğrenci akışı](../../tests/e2e/curtain-grammar.spec.ts)
