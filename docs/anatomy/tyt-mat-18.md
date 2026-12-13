# TYT-MAT-18 · Hareket problemleri

**Öğrenci görevi** `#/lesson?id=hiz-problemleri` içinde **Sahil yolunda otobüs bisikletliye ne zaman yetişir?** bölümünü aç. Ortak saati dakika dakika ilerlet. Kare dairenin içine oturduğunda araçların sahilde aynı kilometrede olduğunu denetle. Otobüsün ve bisikletlinin kalkış saatlerini ayrı ayrı değiştir.

| Otobüs | Bisikletli | İlk kesişim | Konum | Bisikletli |
| --- | --- | --- | --- | --- |
| 08.03 | 08.00 | 08.18 | 7,5 km | 18 dakikadır yolda |
| 08.01 | 08.07 | 08.07 | 3 km | O anda kalkıyor |
| 08.00 | 08.08 | 08.06 | 3 km | Hâlâ bekliyor |

**Model** [Mevcut laboratuvar](../../src/learning/Forge012MathLab.tsx#L689) aynı anda hareket eden iki aracın kapanma hızını gösterir. [026](../../src/learning/sharedSpeedSource026Model.ts) farklı günlerdeki hız aralıklarını karşılaştırır. [Sahil yolu](../../src/learning/coastalChase.ts) beklemeyi grafiğe yatay parça olarak ekler. Saat 08.00’den sonra geçen süre t, iki aracın beklediği süreler b ve c dakika olsun. Otobüsün konumu 0,5 × max(0, t − b), bisikletlinin konumu 3 + 0,25 × max(0, t − c) kilometredir. Otobüs 3. kilometreye b + 6 dakikada varır. Bisikletli o zamana kadar yola çıktıysa t = 12 + 2b − c, bekliyorsa t = b + 6 olur.

**Kopya Kağıdı** `#/cheatsheets?topic=detail-219` tablonun ilk ve son durumlarını çizer. Son durumda iki aracın da hareket ettiğini varsayınca bulunan 4. dakika, bisikletlinin kalkışından öncedir. Dersin bağımsız minibüs sorusunda gerekçe kontrol edilince açılır. Seçim değişince silinir. XP yazılmaz.

**Kaynak** [TTKB 2026 YKS, Matematik, fiziksel s. 128, 9.3.5.2 a ve b](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=128) hız ve hareket problemlerini, birim dönüşümünü ve gündelik ilişkilerin cebirsel, grafiksel, sayısal gösterimlerini kapsar. 13 Aralık 2026’da incelenen 581 sayfalık PDF’nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Örnekler özgün. 2027 kapsamına ilişkin çıkarım yapılmadı.

[Model testi](../../tests/coastal-chase.test.ts) 63 kalkış düzeninde 25’er anda konumları bağımsız metre hesabıyla denetler. [Tarayıcı testi](../../tests/e2e/coastal-chase.spec.ts) yol ve grafik işaretlerini, klavyeyi, azaltılmış hareketi, dar ekranı, yanıt değişimini ve çevrimdışı Kopya Kağıdı’nı sınar.
