# TYT-GEO-02 · Doğruda açılar ve paralellik

[Ders](#/lesson?id=tyt-geo-temel-acilar-031) · [Kopya Kağıdı](#/cheatsheets?topic=topic-tyt-geo-temel-acilar-031) · **İki rayı kesen çubuk**

Resmî programın fiziksel ve basılı 129. sayfasındaki 9.4.1.1(b), «Açı çeşitleri ve paralel iki doğrunun bir kesenle yaptığı açılar hatırlatılır» diyor. Bu atölye üçgen kazanımında gerekli olan bu alt beceriyi çalıştırır. Kaynak sayfasının metni ve görüntüsü incelendi. Ray çizimi ve sorular özgündür. [MEB TTKB 2026 YKS kapsamı, s. 129](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=129)

Mevcut «Açıların ilişkisini gör» laboratuvarında ters, komşu ve yöndeş açı; derinleştirme bölümünde sekiz açının konum ve ölçü tablosu vardır. Bu sahnede öğrenci aynı çizimde **yöndeş, iç ters, dış ters ve aynı yan iç** çiftleri seçer. Alt rayın sağ ucunu 10° kaldırdığında alt kesişim ve iki açının yayları geometriyle birlikte değişir. Ölçümlerdeki farklılık, paralellik koşulunun neden gerektiğini gösterir.

Çözümlü kağıtta üstteki 65° ile aynı yandaki alt iç açı 115°dir. Sağ uç kaldırıldığında alt açı 125° olur. Ayrı aktarım sorusu 72° ve 108° aynı yan iç açılarından paralelliği geriye doğru belirlemeyi ister.

`tests/rail-cutter.test.ts` üç birim testinden geçti. Dört çift, 21 çubuk yönü ve iki alt ray eğiminde toplam 168 çizimin kesişimleri, gerçek vektörler arasındaki açılar, seçili yayların konumu ve ekrandaki sınırları karşılaştırıldı. `tests/e2e/rail-cutter.spec.ts` gerçek ders girişini, klavye ve çevrimdışı kağıdı sınar; uçtan uca çalıştırma ve yayın sonuçları ayrıca sürümde izlenir.
