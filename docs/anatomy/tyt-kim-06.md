# TYT-KIM-06 · Bir atomun iki olaydaki yeri

[Ders](../../src/learning/atomTrail.ts) `#/lesson?id=fiziksel-kimyasal-degisimler` · [Çizim](../../src/learning/AtomTrailFigure.tsx) · Kopya Kağıdı `#/cheatsheets?topic=detail-160`

[TTKB 2026 YKS, fiziksel ve basılı s. 186](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=186), 9.3.5.1. Tanecikler arasındaki etkileşimlerle molekül içi bağların enerji bakımından farkı ve fiziksel, kimyasal değişimlerin simülasyonla karşılaştırılması. [NOAA Ocean Acidification Program](https://oceanacidification.noaa.gov/what-is-ocean-acidification/) çözünmüş CO₂ ile suyun karbonik asit oluşturmasını açıklar. [Projede tersinir denge](../../src/learning/forge019Biology.ts) CO₂ + H₂O ⇌ H₂CO₃ basamağını da içerir.

Önceki 011 örnekleri, MEBİ tabloları ve 223 atom sayımı korunur. Yeni deneyde öğrenci başlangıçtaki altı atomdan birini seçer. CO₂ suyu gaz olarak terk ederse iki molekülün de iç bağları korunur. Diğer durumda H₂CO₃ oluşur. Molekül formülü doğrudan çizilen bağlarla birbirine ulaşan atomlardan üretilir. Birden çok olay aynı örnekte yaşanabilir. Çizim biri diğerini izleyen iki basamak yerine aynı başlangıçtan iki bağımsız sonuç gösterir.

Oksijen ve hidrojenlerin bireysel kimlikleri için olası bir eşleme seçildi. Model ara basamak, hız, denge derişimi ya da gerçek deneyde belirli bir atomun yolunu saptama iddiası taşımaz. Örnek ve şema özgündür.

- `tests/atom-trail.test.ts` altı atomun üç durumdaki kimliği, bağ sayısı, bağlı olduğu molekül, yerleşim ve statik çözüm.
- `tests/e2e/atom-trail.spec.ts` 320 px, çevrimdışı ders, klavye, işlem ve atom seçimleri, alıştırma, erişilebilirlik, yeniden açılan Kopya Kağıdı ve öğrenme verilerinin korunması.
