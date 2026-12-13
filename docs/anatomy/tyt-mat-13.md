# TYT-MAT-13 · Karışımın oranını koru

[Oran Orantı](https://kaansavukduran.github.io/yksmania/#/lesson?id=oran-oranti) dersinde **Karışımda önce bütünün kaç parça olduğunu bul** bölümünü aç. [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-209) aynı başlıkta 40 L içeceğin iki farklı hazırlanışını karşılaştırır. Mevcut bölüm yerinde genişletildi.

[TTKB 2026 YKS, s. 128](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=128) 9.3.5.1 ve [s. 152](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=152) TD.12.1.2.1 sayfalarının metni ve görüntüsü incelendi. [Kaynak 016 anlatımı](../../src/learning/ratioSource016Revision.ts#L24) öz ile suyu 3 ve 5 pay olarak veriyor. 32 L için 12 L öz ve 20 L su var. Yalnız 8 L su ekleme karşı örneği korunuyor. 48 L ve 56 L için yeni denemeler aynı tarifi kullanıyor.

## Tek sahnede iki farklı oran

[093 grafiği](../../src/learning/Forge093MathLab.tsx) doğru ve ters orantıyı, [016 altın oran çizimi](../../src/learning/GoldenRatioSource016Lab.tsx) bir uzunluğu iki karşılaştırmayla inceler. Yeni etkinlikte öğrenci, hazırlayacağı toplam miktarı seçer. Eklenen özü bir litre artırınca eklenecek su bir litre azalır. Öğrenci böylece aynı hacimde daha yoğun ve daha seyrek içecekleri karşılaştırabilir.

İki kap, karıştırılmadan önce ölçülen miktarları aynı doğrusal ölçekte gösterir. Özün suya oranı 3/5, özün bütün içindeki payı 3/8 olmalıdır. Alttaki şeridin genişliği her zaman bütünü temsil eder. Sekiz eşit bölmeden üçünün sonundaki üçgen hedefi gösterir. Başarı karşılaştırması [kesin kesirle](../../src/learning/rationalSource035Model.ts) yapılır. Yüzde yuvarlandığında yaklaşık olduğu belirtilir.

| Toplam | Eklenen öz | Eklenen su | Özün bütündeki payı |
|---|---|---|---|
| 32 L | 0 L | 0 L | 12/32 = 3/8 |
| 40 L | 0 L | 8 L | 12/40 = 3/10 |
| 40 L | 3 L | 5 L | 15/40 = 3/8 |
| 48 L | 6 L | 10 L | 18/48 = 3/8 |
| 56 L | 9 L | 15 L | 21/56 = 3/8 |

[Model denetimi](../../tests/recipe-measures.test.ts) 52 olası dağılımı çapraz çarpımla kontrol eder. [Çevrimdışı denetim](../../tests/e2e/recipe-measures.spec.ts) dar ekranda klavyeyle iki kaptaki yükseklikleri ve şerit genişliğini, çözümlü kağıdı, öğrenme kayıtlarını ve XP’yi denetler. Otomatik oynatma yoktur. Değerler hacimlerin toplandığı okul modeliyle hesaplanır. İki farklı çözeltinin derişimlerini birleştiren TYT-MAT-17 ayrı bir konudur.
