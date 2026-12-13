# TYT-KIM-03 · Atom modelleri

| Ders | Konu | Atölye |
| --- | --- | --- |
| `atom-modelleri` | `detail-143` | Hidrojenin parlak ve koyu çizgileri neden çakışır? |

## Aynı gazı iki kayıtta okumak

Öğrenci cetveli uyarılmış atomik hidrojenin yayma tayfı ve sürekli ışık önündeki daha serin atomik hidrojenin soğurma tayfı üzerinde birlikte gezdirir. Soğuran gazda ikinci enerji düzeyinde atomlar bulunur. 486,1 nm’de yayma çizgisi ve soğurma çizgisi çakışır. 540 nm çevresinde lambanın kaydı karanlık, arka ışığın kaydı süreklidir. Model seçimi gözlenen izleri korur ve açıklamayı değiştirir. Rutherford’un çekirdek önerisi hangi dalga boylarının seçileceğini belirlemez. Bohr, ters yönlü iki geçişi aynı düzey farkıyla açıklar.

Kopya Kağıdı 485–487 nm ve 539–541 nm aralıklarını aynı veri ve çizim işlevleriyle açar. Bölüm ve örnek eski ders sırasının sonuna eklenir. Etkinlik yereldir ve puan yazmaz. “Hangi model neyi açıklar?” çizelgesini veya kitaptaki alfa taneciklerinin izlerini tekrarlamak yerine öğrenci hareketli bir okuma penceresinde eşleşen çizgiyi ve çizgisiz aralığı bulur.

## Kaynaklar

TTKB’nin 2026 YKS konu ve kazanımları, fiziksel s. 184, 9.2.1.1(a–c), Bohr modelinin ışın soğurma ve yaymayla ilişkilendirilmesini, modellerin sınırlılıklarının belirtilmesini ve hesaplamalara girilmemesini ister. Atölyedeki sayılar cetvelden okunan dalga boylarıdır. [TTKB, s. 184](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=184)

NIST’in “Strong Lines of Hydrogen” tablosunda havadaki dalga boyları ångström biriminde verilir. 4101,74 Å, 4340,462 Å ve 4861 ile 6563 Å yakınındaki bileşenler, burada 410,2, 434,0, 486,1 ve 656,3 nm olarak gösterilir. Görüntü dört çizginin konumunu karşılaştırır. Parlaklıklar ve çizgi genişlikleri şematiktir. [NIST, hidrojen çizgileri](https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable2.htm)

OpenStax şekil 5.20 ve yanındaki “Formation of Spectral Lines” açıklaması, hidrojenin Balmer tayfındaki yayma ve soğurmayı ikinci düzeyle ilişkili elektron geçişleriyle açıklar. [OpenStax Astronomy 2e, §5.5](https://openstax.org/books/astronomy-2e/pages/5-5-formation-of-spectral-lines)

## Doğrulama

`tests/hydrogen-ruler.test.ts` tüm cetvel konumlarını, iki kayıttaki çizgi hizalarını, model açıklamalarını ve çözümlü çizimi kapsar. `tests/e2e/hydrogen-ruler.spec.ts` 320 px çevrimdışı ders ve kopya kâğıdı rotalarında klavyeyi, çizgi okumalarını, çizim yerleşimini, erişilebilirliği ve ilerleme kayıtlarını denetler.
