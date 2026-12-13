# TYT-GEO-14 · Daireyi dilimlerden kurmak

[Ders](../../src/learning/sectorStrip.ts) `#/lesson?id=tyt-geo-daire-040` · [Şekil](../../src/learning/SectorStripFigure.tsx) · Kopya Kağıdı `#/cheatsheets?topic=topic-tyt-geo-daire-040`

[TTKB 2026 YKS, fiziksel ve basılı s. 142](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=142) · 11.5.4.1 a, b ve ç. Dairenin çevresi ve alanı, bir dilimin yayı ve alanı, yuvarlak keçe uygulaması. Özgün öğretim örneği. Arşimet’in çalışmaları (c) ayrı kapsamda.

Önceki “Daire alanını dilimlerden kur” çiziminde merkezler arası yatay adım yarım yay, düşey adım yarıçaptı. Bunlar yaklaşım olduğundan sonlu sayıda dilimin düz kenarları ayrılıyordu. İki çizim de artık aynı hesabı kullanıyor. Komşu uçlar yatayda r sin(π/n), düşeyde r cos(π/n) uzaklıkta. Aralarındaki uzunluk tam r. Üstteki n/2 yayın toplamı her durumda πr. Bir yayın kirişten en büyük uzaklığı r(1 − cos(π/n)). Dilim sayısı arttıkça bu uzaklık azalır.

Yeni deneyde aynı yaylar dairede ve dizili şeritte görünüyor. Yarıçap ve dilim sayısı bağımsız değişiyor. Kesikli πr × r dikdörtgeni sınır şekli gösteriyor. Sonlu şeritte alan tam korunuyor. Kopya Kağıdı’nda 4 cm ve 8 dilim sabit. Ayrı denemede 3 cm’den 6 cm’ye geçiş sınanıyor.

- `tests/sector-strip.test.ts` 25 yeni ölçü, 11 eski diziliş, eş alan, ortak kenar uçları ve sabit çözüm.
- `tests/e2e/sector-strip.spec.ts` 320 px, çevrimdışı ders, klavye, karşılaştırma, aktarım denemesi, erişilebilirlik, yeniden açılan Kopya Kağıdı ve değişmeyen öğrenme kaydı.
