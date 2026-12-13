# TYT-MAT-03 · Sayı basamakları

**Soru** Bir boncuğun çubuğunu değiştirince ve on boncuğu bir üst basamakta toplayınca hangi nicelikler korunur?

- `#/lesson?id=sayi-basamaklari` yolundaki **Bir boncuğu taşı, on boncuğu grupla** bölümünde önce Birler, sonra Onlar çubuğunu seç. Klavyede Tab ile çubuğa gel, Enter veya boşlukla seç. Aynı çubuğu tekrar seçmek boncuğu bırakır. Geri al son işlemi geri çevirir.
- **199 ile başla → 1 birlik ekle** adımlarını izle. Elde oluşunca 10 boncuğu seçili basamağın solundaki bir boncuğa dönüştür. Birler ve onlar için bu işlemi sırayla yap. Kesik çizgi bir eldeyi oluşturan grubu gösterir.
- `#/cheatsheets?topic=detail-199` üzerinde aşağıdaki beş durum aynı [abaküs modeli](../../src/learning/beadExchange.ts) ile çizilir. Dersteki 296 sorusu iki işlemi birleştirir. Yanıta özgü gerekçe kontrolle açılır, seçim değişince silinir. Çalışma XP yazmaz.

| İşlem | Yüzlük, onluk, birlik | Sayı | Boncuk |
| --- | --- | --- | --- |
| Başlangıç | 1, 8, 9 | 189 | 18 |
| Bir boncuk birlerden onlara geçer | 1, 9, 8 | 198 | 18 |
| Yeni örnekte 199’a bir birlik eklenir | 1, 9, 10 | 200 | 20 |
| 10 birlik 1 onluğa çevrilir | 1, 10, 0 | 200 | 11 |
| 10 onluk 1 yüzlüğe çevrilir | 2, 0, 0 | 200 | 2 |

**Kaynak ve sınır** [TTKB 2026 YKS, fiziksel s. 127, 9.3.1.1 a ve c](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=127) doğal sayıları sayı kümeleri içinde ve toplamanın özelliklerini gerçek sayılar kapsamında ele alır. Sayı basamaklarını veya abaküsü ayrı kazanım olarak belirtmez. 13 Aralık 2026'da incelenen 581 sayfalık PDF'nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Özgün çalışma [dersin konum ağırlığı](../../src/learning/forge026Math.ts#L499) ve [elde](../../src/learning/forge026Math.ts#L527) açıklamalarına dayanır. Üç çubuk 0–999 aralığını temsil eder. 2027 kapsamı hakkında çıkarım yapılmadı.

**Denetim** Başlangıçta [digitParts](../../src/learning/narrativeCalculations.ts#L1) kullanılır. [Model testi](../../tests/bead-exchange.test.ts) 999 artışı [carry026](../../src/learning/forge026Math.ts#L69) ile karşılaştırır, tüm çubuk çiftlerinin sınırlarını ve aktarım sorusunu denetler. [Tarayıcı testi](../../tests/e2e/bead-exchange.spec.ts) hareket, geri alma, düzeltme, dar ekran, çevrimdışı çözümler ve kayıt korumasını sınar.
