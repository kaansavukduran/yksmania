# TYT-MAT-10 · Üssü değiştir, katsayıyla sonucu izle

| Konu | Ders | Kopya Kağıdı |
|---|---|---|
| Üslü Sayılar | [uslu-sayilar](https://kaansavukduran.github.io/yksmania/#/lesson?id=uslu-sayilar) | [detail-206](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-206) |
| Bilimsel Gösterim ve Katsayı | [bilimsel-gosterim-katsayi](https://kaansavukduran.github.io/yksmania/#/lesson?id=bilimsel-gosterim-katsayi) | [detail-207](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-207) |

[TTKB 2026 YKS, fiziksel ve basılı s. 128](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=128) 9.3.4.1 (a, b, c) ve [s. 152](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=152) temel düzey TD.12.1.1.1 (a) sayfalarının metni ve görüntüsü karşılaştırıldı. Sahne tam sayı üsleri ve kuvvetlerin bölümünü çalıştırır. Bilimsel gösterim burada bu becerileri kullanmanın bir yoludur. Örnekler bu etkinlik için yazıldı.

## İki cetvelde aynı değişkeni izle

[093](../../src/learning/Forge093MathLab.tsx) değeri koruyarak katsayıyı normalleştirir. [039](../../src/learning/PowersSource039Lab.tsx) bilimsel gösterim işlemlerini ve logaritmik konumu inceler. Yeni sahne aynı başlangıç ve aynı son üs için iki farklı deneyi karşılaştırır. Öğrenci hangi büyüklüğün korunacağını seçer. Sabit virgülün iki yanındaki rakamlar üstte katsayının, altta sayının basamaklarını gösterir.

| Başlangıç | Yeni üs | Korunan | Sonuç |
|---|---|---|---|
| 3,2 × 10⁻¹ | 1 | Katsayı | Üs farkı 2. Sayı 100 katına çıkar ve 32 olur. |
| 3,2 × 10⁻¹ | 1 | Sayı | 0,032 × 10¹ = 0,32. Değer korunur. Katsayı 1’den küçük olduğu için bu yazım standart değildir. |
| 3,2 × 10⁻¹ | −3 | Katsayı | 0,0032 başlangıcın 1/100’üdür. Negatif üs sayının işaretini değiştirmez. |
| 6,4 × 10⁰ | −2 | Sayı | Öğrenci 640 katsayısını bulur ve ikinci çizimde 640 × 10⁻² = 6,4 eşitliğini görür. |

Her iki kağıt ilk iki deneyi karşılaştırır. [039 kesin kesir hesabı](../../src/learning/powersSource039Model.ts) iki satırın rakamlarını, çarpanı ve standart gösterimi besler. [Birim denetimi](../../tests/exponent-rail.test.ts) yedi üs, iki başlangıç ve iki seçimde tam sayı basamaklarını bağımsız hesaplar. [Çevrimdışı sınama](../../tests/e2e/exponent-rail.spec.ts) iki ders ve kağıtta gerçek rakam konumlarını, klavyeyi, dar ekranı, azaltılmış hareketi ve öğrenme kayıtlarını inceler.

Bu tek sahne iki derse bağlıdır. Taban 10’dur. Üs −3 ile 3 arasında bir tam sayıdır. Katsayılar pozitiftir. Sıfır, negatif katsayı ve başka tabanlar önceki anlatımlarda korunur. Kaynak arşivi ile iki sunucudaki yayın kabulü ayrı izlenir.
