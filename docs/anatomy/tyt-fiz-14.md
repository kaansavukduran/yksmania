# TYT-FIZ-14 · Kaldırma kuvveti

**Öğrenci görevi** `#/lesson?id=sivilarin-kaldirma-kuvveti` içindeki **Bloğu geri çekince su nereye gider?** bölümünde yarı batık küpü tam batır. Daha derine indir, sonra yeniden yarıya getir. Ana kaptaki su çizgisini, yan kaptaki miktarı ve dinamometreyi karşılaştır. Yeni denemede ana kabı yeniden doldur ve yan kabı boşalt.

| Konum | Batık hacim | Yan kap | Kaldırma | Gerilme |
| --- | --- | --- | --- | --- |
| İlk kez yarı batık | 500 mL | 500 mL | 5 N | 11 N |
| Tam batık | 1000 mL | 1000 mL | 10 N | 6 N |
| Tam batık, 4 cm daha aşağıda | 1000 mL | 1000 mL | 10 N | 6 N |
| Yarıya geri çekilmiş | 500 mL | 1000 mL | 5 N | 11 N |
| Alt yüz su düzeyinde | 0 mL | 1000 mL | 0 N | 16 N |

**Önceki dersle bağı** [Arşimet çizimi](../../src/learning/sectionFigures/physicsFiguresFluidsCircuits.ts#L325) her ayarda çıkışa kadar dolu bir kapla başlar. [Dinamometre çiziminde](../../src/learning/sectionFigures/physicsFiguresFluidsCircuits.ts#L401) konum sabittir. [011 laboratuvarı](../../src/learning/Forge011PhysicsLab.tsx#L545) serbest denge ve tam batırmayı karşılaştırır. [Yeni model](../../src/learning/overflowCatch.ts) tek deneyde taşan suyu korur. 10 cm ayrıtlı katı küpün her dilimi 100 cm³. Ana kabın kesiti 400 cm². Ana düzeyin alçalması, yan kaptaki hacimden o anki batık hacim çıkarılıp kesite bölünerek bulunur. Derinlik anlık yüzeyden ölçülür. Hava basıncı çıkarıldıktan sonra alt ve üst yüzlere etkiyen basınç kuvvetleri aynı ölçekte çizilir. İp gergin, blok kenarlardan ve tabandan uzakta, su durgun ve sabit yoğunluktadır.

**Kopya Kağıdı** `#/cheatsheets?topic=detail-126` ilk ve son yarı batık konumları yan yana çözer. Yeni bölüm ve çözümlü örnek eski listenin sonuna eklenir. Ayrı silindir sorusu, sabit hacimde derinliğin etkisini sorar. Gerekçe seçim değişince kapanır. XP yazılmaz.

**Kapsam** [TTKB 2026 YKS, Fizik s. 164, 10.2.2.1](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=164) basınç kuvveti farkını ve Arşimet ilkesini kapsar. (b) matematiksel modeli verir, hesaplama istemez. Öğrenciden nitel karşılaştırma istenir. Sayısal gösterge değerleri özgün ek pratiktir. 13 Aralık 2026’da kontrol edilen PDF’nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`.

[Model testi](../../tests/overflow-catch.test.ts) 165 durum ve geri çekme dizisini, [tarayıcı testi](../../tests/e2e/overflow-catch.spec.ts) 320 pikselde klavyeyi, çizimleri, çevrimdışı açılışı ve kayıtların korunmasını denetler.
