# TYT-MAT-16 · İkinci yüzdeyi hangi tutardan alırsın?

| Ders | Kopya Kağıdı | Öğrencinin deneyi |
|---|---|---|
| [Yüzde problemleri](https://kaansavukduran.github.io/yksmania/#/lesson?id=yuzde-problemleri) | [detail-213](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-213) | İlk indirimi seç ve etiketin yeniden 200 TL olduğu artışı bul. |
| [Kâr ve zarar problemleri](https://kaansavukduran.github.io/yksmania/#/lesson?id=kar-zarar-problemleri) | [detail-214](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-214) | Maliyete eklenen oranı değiştir. %20 kârı koruyarak yapabileceğin en büyük indirimi bul. |
| [Faiz problemleri](https://kaansavukduran.github.io/yksmania/#/lesson?id=faiz-problemleri) | [detail-215](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-215) | İlk yılın getirisini saklamakla yeniden yatırmayı karşılaştır. |

[TTKB 2026 YKS, s. 128](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=128) 9.3.5.2 (b) yüzde problemlerini kapsar ve faiz problemlerini bu kazanımın dışında bırakır. [S. 152](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=152) temel düzey TD.12.1.2.1 yüzde, vade farkı ve getiri karşılaştırmalarıyla ilişkilidir. Üçüncü çalışma mevcut faiz dersine ek bir karşılaştırmadır. Örnek tutarlar uygulamadaki [011](../../src/learning/forge011Math.ts), [021](../../src/learning/profitProblemsSource021Revision.ts) ve [022](../../src/learning/interestProblemsSource022Revision.ts) derslerinden gelir.

## Fişi okuma

Her çubuk aynı fişte aynı TL ölçeğini kullanır. Ortadaki etiket ikinci işlemin tabanını, kesik çizgi üç satırda da karşılaştırma tutarını gösterir. İlk oran düğmeleri ve ikinci oran sürgüsü, birer puanlık düğmelerle birlikte elle kullanılır. Otomatik hareket yoktur. Tutarlar, işlem dökümü ve ekran okuyucu özeti aynı hesaplamadan gelir. Her kağıtta iki sabit fiş yan yana veya dar ekranda alt alta basılır.

- 200 TL’ye %20 indirimle 160 TL kalır. %20 artışla 32 TL geri gelir ve sonuç 192 TL olur. Gerekli artış 40/160 = %25. İlk indirim %100 olursa artışın tabanı sıfırlanır.
- Maliyeti 300 TL olan ürünün 450 TL’lik etiketinde %20 indirim 360 TL’ye, %21 indirim 355,50 TL’ye iner. İkinci satış kârlıdır, ancak 60 TL’lik kâr hedefinin altında kalır.
- 4.000 TL ilk yıl %10 ile 4.400 TL olur. İkinci yıl %15 getiri 4.400 TL üzerinden 660 TL, 4.000 TL üzerinden 600 TL’dir. İlk getiriyi de yeniden yatırmak 60 TL fark yaratır.

## Doğrulama sınırı

[Model](../../src/learning/priceRibbon.ts) mevcut 011 ve 012 hesaplarını kullanır. [Birim testi](../../tests/price-ribbon.test.ts) 658 oran birleşimini bağımsız kuruş hesabıyla, sıfır tabanını, indirim sınırını, üç bölüm adını ve altı basılı fişi sınar. [Tarayıcı testi](../../tests/e2e/price-ribbon.spec.ts) 320 px genişlikte ve azaltılmış hareketle dersleri klavyeden çevrimdışı açar, çizimdeki çubuk ve eşik konumlarını, kağıtların yeniden yüklenmesini, öğrenme verisi ve XP’nin aynı kalmasını denetler. Canlı sürüm kabulü ve arşiv kapsamı ayrı izlenir.
