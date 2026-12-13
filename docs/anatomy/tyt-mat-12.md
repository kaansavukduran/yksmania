# TYT-MAT-12 · Özdeşlikler ve çarpanlara ayırma

**Öğrenci görevi** `#/lesson?id=carpanlara-ayirma` içinde **Cebir karolarını diz, çarpanları bul** bölümünü aç. 15 birim kareyle başla. **Sağdan alta** düğmesi en dıştaki uzun karoyu çeyrek tur döndürür. Bir kez daha taşırsan kaç kare artar? Bir önceki dizilişe dönüp 16 birim kareyi seç. Aynı uzun karolarla tam kare oluştur.

| Sağdaki ve alttaki x karoları | Eldeki birim kare | Köşede gereken | Sonuç |
| --- | ---: | ---: | --- |
| 4 ve 4 | 15 | 16 | Bir birim kare eksik |
| 3 ve 5 | 15 | 15 | x² + 8x + 15 = (x + 3)(x + 5) |
| 2 ve 6 | 15 | 12 | Üç birim kare artar |
| 4 ve 4 | 16 | 16 | x² + 8x + 16 = (x + 4)² |

**Neden çalışır?** Kenarlara p ve q uzun karo konduğunda p + q = 8 değişmez. Sağ alt köşede pq birim kare gerekir. Elde tam pq tane olduğunda bütün alan (x + p)(x + q) olur. Çizimde x için 4 ve 5 birim seçilebilir. Çarpımı dağıtarak doğrulanan eşitlik tüm gerçek x değerlerinde geçerlidir.

**Mevcut içerikle bağı** [Tam sayı karoları](../../src/learning/factorTiles.ts) eş karelerden bölenleri buldurur. [Çarpanlara Ayırma laboratuvarı](../../src/learning/FactorizationExplorer.tsx#L196) seçilen iki çarpımı dört alanla gösterir. [Yeni diziliş](../../src/learning/algebraTiles.ts) sabit bir karo kümesinden kenarları aratır ve [dersin cebir hesabını](../../src/learning/factorizationModel.ts) kullanır. Özgün aktarım sorusunda 7 uzun karo ve 12 birim kare vardır. Gerekçe kontrolden sonra açılır, seçim değiştiğinde silinir. XP yazılmaz.

**Kopya Kağıdı** `#/cheatsheets?topic=detail-221` eksik köşeyi, aynı karolarla kurulan dikdörtgeni ve bir kare eklenerek yapılan tam kareyi üç çizimde gösterir.

**Kaynak** [TTKB 2026 YKS, Matematik, fiziksel s. 136, 10.3.2.1 b ve c](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=136) tam kare özdeşliği ve ikinci dereceden ifadeleri çarpanlarına ayırmayı kapsar. 13 Aralık 2026'da incelenen 581 sayfalık PDF'nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Sahne baş katsayısı 1 olan iki örnekle sınırlı. 2027 sınav kapsamı hakkında çıkarım yapılmadı.

[Model ve çizim testi](../../tests/algebra-tiles.test.ts) 28 dizilişin kapladığı alanı, çakışmaları, eksik ve artan kareleri, dönüşü ve çözümlü görünümü denetler. [Tarayıcı testi](../../tests/e2e/algebra-tiles.spec.ts) klavyeyi, azaltılmış hareketi, dar ekranı, seçim değişimini ve çevrimdışı ders ile Kopya Kağıdı bağlantılarını sınar.
