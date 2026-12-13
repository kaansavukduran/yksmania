# TYT-GEO-11 · Çokgenler

**Öğrenci görevi** `#/lesson?id=tyt-geo-cokgenler-032` içinde **Bir köşeden üçgenler kur** bölümünü aç. Altıgende önce AB’yi dene. Komşu iki köşeyi zaten bir kenar birleştirir. AD, AC ve AE’yi bu sırayla çiz. Son olarak AD’yi sil. Renkli bölgelerin her birinde tek nokta var.

| A’dan çizilenler | Bölgeler | Üçgenler |
| --- | --- | --- |
| AD | ABCD ve ADEF dörtgenleri | 0 |
| AD, AC | ABC, ACD, ADEF | 2 |
| AD, AC, AE | ABC, ACD, ADE, AEF | 4 |
| AC, AE | ABC, ACDE, AEF | 2 |

**Dersle bağı** [032 laboratuvarı](../../src/learning/GeometryExpansion032Lab.tsx#L252) bir köşeden bütün çizgileri birlikte gösterir. [Yeni etkinlik](../../src/learning/cornerFan.ts) aynı [çokgen modelinde](../../src/learning/geometryExpansion032Model.ts#L8) çizgileri tek tek ekletir ve sildirir. A’dan çıkan iki ardışık çizginin uçları komşuysa aradaki bölge üçgendir. Yalnız tüm bölgeler üçgen olunca iç açı toplamı ve düzgün çokgenin bir iç açısı gösterilir.

**Kopya Kağıdı** `#/cheatsheets?topic=topic-tyt-geo-cokgenler-032` altıgenin iki dörtgenli ve dört üçgenli hâllerini karşılaştırır. Toplam 4 × 180° = 720°, bir iç açı 720° ÷ 6 = 120° olur. Dersteki bağımsız soru düzgün ongenin bir iç açısını sorar. Yanıt değişince gerekçe kapanır. XP yazılmaz.

**Kapsam** [TTKB 2026 YKS, Matematik, fiziksel s. 137, 10.5.1.1](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=137) (b) düzgün çokgenin iç ve dış açılarını kapsar. (a) içbükey çokgenleri, (c) çokgen köşegenlerinin özelliklerini ve alan problemlerini kapsam dışında tutar. Bu etkinlikte çizilen köşegenler iç açı toplamını açıklayan yardımcı çizgilerdir. Toplam köşegen sayısı ya da alan sorulmaz. Örnekler özgündür. 13 Aralık 2026’da incelenen PDF’nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.

[Model testi](../../tests/corner-fan.test.ts) 46 çizim düzenindeki bölgeleri, üçgenleri, bağımsız ongen sorusunu ve çözümlü çizimleri denetler. [Tarayıcı testi](../../tests/e2e/corner-fan.spec.ts) 320 pikselde klavyeyle çizim, SVG etiket aralıkları, çevrimdışı Kopya Kağıdı ve öğrenme kayıtlarını sınar.
