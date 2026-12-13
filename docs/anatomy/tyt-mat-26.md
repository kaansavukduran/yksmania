# TYT-MAT-26 · Kukla tiyatrosunda oturma sırası

| Ders | Kopya Kağıdı | Karşılaştırma |
|---|---|---|
| [Faktöriyel](https://kaansavukduran.github.io/yksmania/#/lesson?id=faktoriyel) | [detail-198](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-198) | İlk sıradan son koltuğa 3!, 2!, 1!, 0! |
| [Faktöriyel ve kısıtlar](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-mat-faktoriyel-kaynak-033) | [Kısıtlı sıralama](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=topic-tyt-mat-faktoriyel-kaynak-033) | Bir kuklanın ilk koltuğa oturamaması |
| [Permütasyon](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-mat-permutasyon-kaynak-032) | [Sıralı seçim](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=topic-tyt-mat-permutasyon-kaynak-032) | Dört kukladan ikisini seçerken AB ve BA |
| [Tekrarlı permütasyon](https://kaansavukduran.github.io/yksmania/#/lesson?id=tyt-mat-tekrarli-permutasyon-kaynak-033) | [Özdeş kuklalar](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=topic-tyt-mat-tekrarli-permutasyon-kaynak-033) | AABC dizisindeki iki A’nın özdeşliği |

[TTKB 2026 YKS, fiziksel ve basılı s. 133](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=133) metin ve sayfa görüntüsünde 10.1.1.1 (b) faktöriyel ve sayma ilkesi, 10.1.1.2 sıralı seçim, 10.1.1.3 (a, b) sınırlı sayıda özdeş nesnenin tüm dizilişleriyle eşleştirildi. Bu etkinlik 10.1.1.1 (a) tarihsel gelişim maddesi için kanıt sunmaz. Örnekler bu ders için yazıldı.

## Bir koltuğu doldurunca ne değişir?

[Mevcut faktöriyel](../../src/learning/factorialSource033.ts), [permütasyon](../../src/learning/permutationSource032Teaching.ts) ve [tekrarlı permütasyon](../../src/learning/repeatedPermutationSource033Teaching.ts) anlatımları korunur. Yeni sahnede öğrenci bir başlangıç dizisini kendisi kurar. Her düğme, o harfi seçerse kaç farklı sırayı tamamlayabileceğini gösterir. Bekleyen kuklalar üst rafta, oturanlar numaralı koltuklarda görünür. Yanıtı geri alıp aynı koltuk için iki farklı seçimi karşılaştırabilir.

- Üç farklı kukla için A ile başlarsan ABC ve ACB kalır. ABC tamamlandığında 0! = 1 olur.
- Dört farklı kuklada A ilk yere oturamıyorsa üç başlangıcın her biri 3! biçimde tamamlanır. A ikinci yere oturabilir. Toplam 3 × 6 = 18.
- İki koltuk için 4 × 3 = 12 sıra vardır. AB ve BA iki sıradır. Ekip olarak sayarken 12 ÷ 2 = 6 bulunur.
- A, A, B, C ile başta 4! ÷ 2! = 12 sıra vardır. İlk yere A gelirse üç farklı kukla kalır ve 6 sıra mümkündür. B veya C gelirse iki A elde kalır. Bu iki başlangıcın her biri yalnız 3 sıra verir. 6 + 3 + 3 = 12.

[Hesaplar](../../src/learning/puppetRow.ts) 033 modelinin tam sayı faktöriyel ve ilk yer yasağı işlevlerini kullanır. [Görünüm](../../src/learning/PuppetRowFigure.tsx) elle ilerler, zamanlayıcı ve puan yazımı içermez. [Birim testi](../../tests/puppet-row.test.ts) her kuklaya geçici numara vererek olası sıraları bağımsız üretir. Numaraları silip her başlangıç için kalan tekil sıraları karşılaştırır. [Tarayıcı testi](../../tests/e2e/puppet-row.spec.ts) 320 px, azaltılmış hareket, klavye, koltuklar, çevrimdışı kağıtlar, kayıtlar ve XP eşitliğini denetler. Yayın durumu ayrıca izlenir.
