# TYT-MAT-25 · Bileşke ve ters fonksiyon temeli

**Gerçek ders** [Konu dizininde](calisma-konulari.csv) TYT-MAT-25 için ayrı bir kayıt yok. [Fonksiyonlar](../../src/learning/forge021Geometry.ts#L1233) dersinin uygulama kimliği `ayt-fonksiyonlar`, konusu `detail-463`. Dizin bu dersi AYT-MAT-02, 03, 04 ve 05 ile ilişkilendiriyor. Bu etkinlik AYT-MAT-03 içindeki bileşke ve ters işlem sırasını ele alır. Ters için tanım aralığı seçimini ayrıca öğretmez.

**Öğrenci görevi** `#/lesson?id=ayt-fonksiyonlar` içinde **Üç yıldız ekle, şeridi ikiye katla** bölümünü aç. f(x) = x + 3 sona üç yıldız ekler. g(x) = 2x eldeki şeridi kopyalar. Dört daireyle başla. Geri adımları seç, sırayı değiştir ve aynı girdiyi tekrar dene.

| Bileşke | İlk çıktı | Son çıktı | Geri dönüş |
| --- | --- | --- | --- |
| g ∘ f | 4 + 3 = 7 | 2 × 7 = 14 | 14 ÷ 2 = 7, 7 − 3 = 4 |
| f ∘ g | 2 × 4 = 8 | 8 + 3 = 11 | 11 − 3 = 8, 8 ÷ 2 = 4 |

**Mantık** Üç yıldız önce eklenirse onlar da kopyalanır. Altı şekilden üçe hem bölerek hem çıkararak inebilirsin. Bu tek tesadüf iki ters kuralı denk kılmaz. [Model](../../src/learning/stickerOrder.ts) mevcut [compose021 ve rational021](../../src/learning/forge021Geometry.ts#L311) hesaplarıyla ileri adımları ve geri dönüşü bağlar. İki kural da ℝ’den ℝ’ye bire bir ve örtendir. Çizim 0 ile 6 arasında tam sayı girdiler kullanır.

**TYT bağı** [Kesir problemlerindeki geriye doğru çözüm](../../src/learning/forge011Math.ts#L359) son kalan miktardan önceki bütüne dönmeyi öğretir (`detail-211`). [Birinci dereceden denklemlerdeki](../../src/learning/guides/algebra.ts) ax + b = c eşitliğini a ≠ 0 iken x = (c − b)/a biçiminde çözme adımı, aynı fikri doğrusal kural için gösterir (`detail-203`).

**Kopya Kağıdı** `#/cheatsheets?topic=detail-463` iki çizimi ve ters sırayı karşılaştırır. Dersteki bağımsız h ve k sorusunda açıklama kontrolle açılır, seçim değişince kapanır. XP yazılmaz.

**Kaynak** [TTKB 2026 YKS, Matematik, fiziksel s. 135, 10.2.2.1, 10.2.2.2 ve 10.2.2.3](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=135) bire bir ve örten fonksiyonları, işlem sırasının etkisini ve tersin koşullarını kapsar. 13 Aralık 2026’da incelenen 581 sayfalık PDF’nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Örnekler özgün. Bu kazanımlardan TYT oturumuna özel bir konu dağılımı çıkarılmadı.

[Model testi](../../tests/sticker-order.test.ts) 14 dizilişi ve ters adımları denetler. [Tarayıcı testi](../../tests/e2e/sticker-order.spec.ts) çevrimdışı derste klavyeyle sıra değiştirmeyi, çizimdeki yıldız sayısını ve makine konumunu, dar ekranı, çözümlü kağıdı ve kayıtları sınar.
