# TYT-MAT-15 · Yaş problemleri

**Öğrenci görevi** `#/lesson?id=yas-problemleri` içinde **İki doğum gününü aynı cetvelde izle** bölümünü aç. Şubattan marta bir ay ilerle. Umut’un doğum gününe git ve bir yıl ileri al. İki işaret arasındaki mesafeyi tamamlanmış yılların farkıyla karşılaştır.

| Gün | Nil | Umut | Tamamlanmış yılların farkı | Ay cinsinden fark |
| --- | --- | --- | --- | --- |
| 1 Şubat 2026 | 15 yıl 11 ay | 11 yıl 5 ay | 4 | 191 − 137 = 54 |
| 1 Mart 2026 | 16 yıl | 11 yıl 6 ay | 5 | 192 − 138 = 54 |
| 1 Eylül 2026 | 16 yıl 6 ay | 12 yıl | 4 | 198 − 144 = 54 |
| 1 Eylül 2027 | 17 yıl 6 ay | 13 yıl | 4 | 210 − 156 = 54 |

**Mevcut içerikle bağı** [Yaş laboratuvarı](../../src/learning/Forge011MathLab.tsx#L461) iki yaşı tam yıllarla ilerletir. [Yeni cetvel](../../src/learning/birthdayTimeline.ts) iki doğum günü için [019 takvim hesabını](../../src/learning/calendarAgeSource019Model.ts) kullanır. Tarihler ayın ilk günüdür. Bir ay ilerleyince iki yaşın toplamı iki ay artar, fark değişmez. Yalnız tamamlanmış yıllar çıkarıldığında her iki yaşın ay kısmı ayrı ayrı atıldığı için sonuç martta ve eylülde değişir.

**Kopya Kağıdı** `#/cheatsheets?topic=detail-212` mart ve eylül hesaplarını iki çizimde gösterir. Martta 16 yıl, 15 yıl 12 ay olarak yazılır. Eylülde ayları doğrudan çıkarabilirsin. İki hesap da 4 yıl 6 ay verir. Dersteki bağımsız Ekin ve Sarp sorusunun gerekçesi kontrolden sonra açılır, seçim değişince silinir. XP yazılmaz.

**Kaynak** [TTKB 2026 YKS, Matematik, fiziksel s. 128, 9.3.5.2 a ve b](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=128) yaş problemleri ile günlük yaşam ilişkilerinin cebirsel, grafiksel ve sayısal gösterimlerini kapsar. 13 Aralık 2026’da incelenen 581 sayfalık PDF’nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Özgün örneklerdeki tarihlerden sonraki yılların sınav kapsamına ilişkin çıkarım yapılmadı.

[Model ve çizim testi](../../tests/birthday-timeline.test.ts) 24 tarih, ay dönüşümü, aktarım sorusu ve iki çözümlü çizimi denetler. [Tarayıcı testi](../../tests/e2e/birthday-timeline.spec.ts) çevrimdışı dersi, gerçek işaret konumlarını, klavyeyi, azaltılmış hareketi, dar ekranı ve Kopya Kağıdı’nı sınar.
