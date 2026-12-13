# TYT-GEO-08 · Üçgenin yardımcı elemanları

[Üçgen Merkezleri](#/lesson?id=tyt-geo-ucgen-merkezleri-031) ve [Kopya Kağıdı](#/cheatsheets?topic=topic-tyt-geo-ucgen-merkezleri-031) içinde **Aynı üçgende dört merkez nerede?** bölümünü aç.

- [MEB TTKB 2026 YKS, fiziksel ve basılı s. 130](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=130) metni ve görüntüsü incelendi. 9.4.3.1 iç açıortayı, 9.4.3.2 kenarortayı, 9.4.3.3 kenar orta dikmeyi, 9.4.3.4(a) yüksekliklerle diklik merkezini ele alır. Bu sahne dört yapının birlikte karşılaştırılmasını işler. Dış açıortay için tamlık iddiası yoktur.
- Eski tek merkezli laboratuvar ve çember modları korunur. Dört çizimde de aynı koordinat sistemini ve `geometry031Centers` sonuçlarını kullan. Halka sürüklenebilir. Klavyede iki kaydırıcı ile konumu değiştirebilir, çizgileri gizleyip merkezleri karşılaştırabilirsin.
- B = (0, 0) ve C = (10, 0). A içerideki bir taban konumunun üzerindedir. Böylece B ve C açıları daima dardır. A açısı 90° iken H = A, O = (5, 0). A açısı genişlediğinde H tepenin yukarısına ve O tabanın altına çıkar. Yükseklikler için gerekiyorsa kenarların uzantıları çizilir. G ile I içeride kalır. Kağıtta dik üçgenin hipotenüsünden yarıçap bulunur.
- `tests/center-panels.test.ts` 42 üçgenin yardımcı çizgilerini, kesişimlerini, uzaklıklarını ve çizim sınırlarını inceler. `tests/e2e/center-panels.spec.ts` çevrimdışı ders, sürükleme, klavye, kağıt, erişilebilirlik ve XP kontrolleri içindir. Yayın doğrulaması ayrı tutulur.
