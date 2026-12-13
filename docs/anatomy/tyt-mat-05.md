# TYT-MAT-05 · EBOB ve EKOK

Ders `ebob-ekok`, Kopya Kağıdı `detail-201`. Bölümün adı “Şeritlerin ve ritimlerin ortak ölçüsünü bul”.

## Var olanla ilişkisi

- `DivisionModels.CommonNumberModel` iki şeridi en büyük ortak boyla otomatik ayırır. Zamanı tek tek değiştirmeye izin verir. Bu model ve Öklid adımları korunur.
- Ana dersteki “Eş parça ile ortak buluşmayı ayır” görseli 12 × 18 dikdörtgene kare döşer ve otobüslerin 36. dakikada birlikte kalkışını gösterir. Elektronik tablo örneği de yerinde kalır.
- `tyt-mat-ebob-ekok-kaynak-034` ayrıca kare kaplama, ip kesimi, periyot ve başlangıç kaymasını işler. Yeni bölüm `ebob034Geometry`, `ebob034Pair` ve `ebob034Timeline` hesaplarını doğrudan kullanır. Kaynak dersine ikinci bir kopya eklenmez.

## Öğrenci neyi sınar?

1. 6 ve 9 cm şeritlere 2 cm parça dener. B şeridinde taralı uç 1 cm’dir. 1 cm ikisini tam böler, 3 cm de böler ve en büyük ortak boydur. 5 parça için iki şeridi ayrı ayrı toplam 3 kez kesmek yeter.
2. Aynı iki sayıyı bu kez saniye cinsinden davul aralığı olarak kullanır. Her adımda yalnız bir sonraki vuruş anına geçer. Sıfırda iki davul birlikte başlar. 6, 9 ve 12. saniyelerde tek davul, 18. saniyede iki davul çalar. Geri dönünce henüz gelmeyen vuruşlar görünmez.
3. A veya B değişince ritim başa döner. Parça boyunu değiştirmek ritmi etkilemez. 8 ve 12 ile ayrı bir deneme yapılır. Kağıtta iki şerit deneyi ve ilk ortak tekrara kadarki vuruşlar, çözümlü örnekle birlikte sabit gösterilir.

## Kaynak ve denetim

[TTKB 2026 YKS konu ve kazanımları](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=127), fiziksel ve basılı s. 127. 9.3.2.2 gerçek hayatta EBOB ve EKOK uygulamalarını ve elektronik tablo işlevlerini, 9.3.2.3 periyodik durumları kapsar. Bu etkinlikte aynı anda başlayan iki ritim esas alınır. Deneyler ve alıştırma özgündür. Başka belgelerin bütünüyle işlendiği veya bir sınav sorusunun aktarıldığı sonucu çıkarılamaz.

- `tests/strip-pulse.test.ts` 144 sayı çiftinin tümünde 12 aday boyu, ortak bölenleri, kesim sayısını ve başlangıçtan ilk pozitif ortak ana kadar her vuruşu doğrudan sayarak denetler. İki çizimin verilerini, ders ve kağıt bağlantılarını ayrıca karşılaştırır.
- `tests/e2e/strip-pulse.spec.ts` 320 pikselde çevrimdışı klavye akışını, şekil ile ölçümü, geri adımı, erişilebilirliği, bağımsız denemeyi, kağıda geçiş ve yeniden açılışı, öğrenme kaydının ve XP’nin korunmasını sınar.
