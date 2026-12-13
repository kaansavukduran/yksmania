# TYT-GEO-03 · Üçgende açılar

[Üçgende Açılar](#/lesson?id=tyt-geo-ucgende-acilar-031) ve [Kopya Kağıdı](#/cheatsheets?topic=topic-tyt-geo-ucgende-acilar-031) içinde **Üç köşe bir doğruyu nasıl doldurur?** bölümünü aç.

- [MEB TTKB 2026 YKS, fiziksel ve basılı s. 129](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=129) metni ve görüntüsü karşılaştırıldı. 9.4.1.1 (b, c) paralellerle kesenin yaptığı açılar ve üçgende iç açı işlemleriyle ilgilidir. Örnek ve şekiller özgündür.
- Önceki sabit 50°, 70°, 60° ispatı, kat izi, yön açısı ve C sürükleme laboratuvarı korunur. Yeni düzenekte iki taban açısıyla üçgeni kur, B ve C’nin kopyalarını istediğin sırada taşı. Birini geri alarak açıkta kalan açıyı sınayabilirsin.
- BC yatay, A taban ışınlarının kesişimi. Çizimin ölçeği üç köşeyi aynı oranda değiştirir. `geometry031Triangle` açıları koordinatlardan ölçer. A’dan BC’ye çizilen paralel üzerinde iç ters açıların kopyaları yarım tur döner. Yerleşme sonunda B yayı A’nın sol, C yayı sağ ışınıyla birleşir. İspat paralellikten gelir. Hareketin süresi ölçümlere katılmaz.
- Kağıt 35°, 90°, 55° örneğini adım adım çözer. Başka bir üçgende 42° ve 63° ile bağımsız deneme yapılır. `tests/angle-fit.test.ts` 121 üçgeni kenarlardan, yay uçlarından ve dört taşıma durumundan denetler. `tests/e2e/angle-fit.spec.ts` çevrimdışı ders, kağıt, klavye, dar ekran, erişilebilirlik ve XP akışını sınar. Canlı doğrulama ayrı tutulur.
