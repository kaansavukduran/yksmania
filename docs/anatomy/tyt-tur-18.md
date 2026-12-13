# TYT-TUR-18 · Cümle türleri

[Cümle türleri](https://kaansavukduran.github.io/yksmania/#/lesson?id=cumle-turleri) dersinde **Araçlar ve içindekiler → Yüklem yer değiştirince ne değişir?** bölümüne git. [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-262) dört çözülmüş bilet ve konser örneğini içerir. Bunlar mevcut ders adresleridir. Yeni bölümün yayını her sunucuda ayrıca doğrulanır.

## Kaynaklar ve sınır

- TTKB 2026 YKS belgesinin [13. sayfasında](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=13) B.8 farklı cümle yapı ve türlerinin yazıda kullanımını, [31. sayfasında](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=31) anı ünitesi cümle çeşitlerini ve metindeki işlevlerini kapsar. Fiziksel ve basılı numaraları aynı olan iki sayfanın görüntüsü ile metni 13 Aralık 2026 tarihinde karşılaştırıldı. 581 sayfalık dosyanın SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Bu denetim 2027 kapsamını belirlemez.
- [Dersin ilk dört bölümü](../../src/learning/forge015Turkish.ts#L402) tam yüklemi, türü, yeri ve anlamı ayrı ele alır. Bilet, bu yöntemle [mevcut sınıflandırmayı](../../src/learning/depth226.ts#L641) kullanır. Vapur ve konser cümleleri özgündür.
- Bu etkinlikte tek yargı içeren örneklerin yapısı sabit kalır. Sıralı, bağlı, birleşik ve eksiltili örnekler önceki bölümlerdedir. Biletteki görünüm bu türlerin tamamını sınamaz.

## Deneme

Güneş “o sabah” sözünü, vapur özneyi temsil eder. İki çizginin arasındaki yüklemi bütün olarak taşı. Hareket için ok, konum için iskele işareti kullanılır. Olumsuz yargıda ilgili işaretin üstüne çizgi gelir. “İskelede değildi” sözü vapurun yerini bildirmediği için çizim başka bir konum göstermez.

| Cümle | Değişim | Sabit kalan |
|---|---|---|
| O sabah vapur hareket etti. | İki sözcüklü yüklem sonda, cümle kurallı | Tek temel yargı |
| O sabah hareket etti vapur. | Yüklem ortada, vapurun adı sona kalır | Olumlu, basit fiil cümlesi |
| O sabah iskeledeydi vapur. | Hareketin yerine bir yer bildirilir, isim cümlesi olur | Devrik, olumlu ve basit |
| O sabah iskelede değildi vapur. | “Değil” ile birlikte yüklem olumsuzdur | Devrik, basit isim cümlesi |

Üç yer, iki tür ve iki anlam seçeneği 12 görünüm üretir. Öğrenci “Henüz hazır değildi müzisyenler.” cümlesinde tam yüklemi ve dört ayrı ölçütü işaretler. İlk uyuşmayan seçim için gerekçe verilir. Seçim değişince önceki değerlendirme temizlenir.

[Model ve 48 yanıt birleşimi](../../tests/ferry-sentence.test.ts) · [Önceki ders ve kağıdı koruma](../../tests/depth226.test.ts) · [Çevrimdışı öğrenci akışı](../../tests/e2e/ferry-sentence.spec.ts)
