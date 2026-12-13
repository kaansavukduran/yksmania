# TYT-TUR-08 · Anlatım biçimleri ve düşünceyi geliştirme

**Öğrenci görevi** Parçanın amacını belirle. Düşünceyi somutlaştıran cümleyi seç ve nasıl bir katkı yaptığını açıkla. Destek cümlesini değiştirdikten sonra parçanın amacı ile değişen yöntemi ayrı ayrı sınayabilirsin.

- Ders yolu `#/lesson?id=paragrafta-anlatim-bicimleri`. **Araçlar ve içindekiler → İçindekiler → Anlatım biçimi ve dayanağını ayır**.
- Kopya Kağıdı yolu `#/cheatsheets?topic=detail-277`. Aynı başlıkta iki özgün metin, her metnin ilk ve alternatif destek cümlesi, işaretlenmiş kanıt ve gerekçeler bulunur.
- [TTKB 2026 YKS, Türk Dili ve Edebiyatı, bilgilendirici metinler, fiziksel s. 11, A.4.5](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=11) anlatım biçimlerinin, düşünceyi geliştirme yollarının ve işlevlerinin belirlenmesini kapsar. Resmî dosya 13 Aralık 2026 tarihinde yeniden okundu. 581 sayfa, 21.896.317 bayt, SHA-256 `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.
- Sınıflama [dersin amaç ve araç ayrımına](../../src/learning/forge022Humanities.ts#L89) dayanır. Metinler ve çizimler bu çalışma için üretildi. Buradaki iki anlatım biçimi ile iki yöntem, tüm türlerin veya 2027 sınav kapsamının kabulü anlamına gelmez.

| Parça | Korunan amaç | İlk kanıt | Değişen kanıt |
| --- | --- | --- | --- |
| Ödünç defteri | Açıklama. Defterin işleyişi öğretilir. | 3. cümlede Ece’nin kaydı örneklenir. | Raf listesi ile defter karşılaştırılır. |
| Okuma köşesi | Tartışma. Köşenin korunması savunulur. | 2. cümlede ev ve okuma köşesi karşılaştırılır. | Deniz’in durumu örneklenir. |

[Büyüteç](../../src/learning/PassageReader.tsx) seçilen cümleyi gösterir. Cümle değişince ilgili sahne değişir. Bütün için yapılan seçim korunur, önceki cümleye özgü yanıt ve sonuç temizlenir. Keşif elle yönetilir ve XP vermez. Hiçbir aşama zamana bağlı değildir.

[Model denetimi](../../tests/passage-layers.test.ts) dört metin sürümünde üç cümleyi, dört anlatım biçimini ve üç yöntemi çapraz sınar. [Öğrenci akışı](../../tests/e2e/passage-layers.spec.ts) klavye, yanlış seçimden dönüş, yeni cümleyi geri alma, ikinci metne geçiş, çevrimdışı Kopya Kağıdı ve XP kaydını kapsar. Üretim derlemesi ve canlı yayın ayrıca doğrulanır.
