# TYT-GEO-07 · Üçgenlerde eşlik ve benzerlik

[Ders](#/lesson?id=tyt-geo-eslik-benzerlik-031) · [Kopya Kağıdı](#/cheatsheets?topic=topic-tyt-geo-eslik-benzerlik-031) · **Aydıngerle iki üçgeni çakıştır**

TTKB 2026 kapsam belgesinin basılı ve fiziksel 129–130. sayfalarında 9.4.2.1, ölçümlerle eşlik koşullarını; 9.4.2.2, benzerlik koşulları ile eşlik ve benzerliğin ilişkisini kapsar. İki sayfanın metni ve görüntüsü incelendi. Atölyede karşılıklı üç kenar, üç açı ve alan ölçülür. Çizim ve fotokopi problemi özgündür. [MEB TTKB 2026, s. 129–130](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=129)

Mevcut 031 laboratuvarı iç paralelin böldüğü iki üçgende uzunluk ve alan oranını değiştirir. Bu atölyede öğrenci bağımsız bir kâğıt kalıbı yatay öteleyebilir, döndürebilir, merkezine göre küçültüp büyütebilir. Daire, kare ve baklava aynı köşeyi iki üçgende de tanıtır. Ölçüm tablosu koordinatlardan hesaplanır. Konum ve yön eşleştirildiğinde ölçek seçimi korunur. Böylece kopya ile asıl aynı merkezde ve yönde olsa bile köşelerin farklı büyüklükte çakışmadığı gözlenir.

Çözümlü kağıt 3–4–5 üçgeninin %150 boyunda, 90° döndürülmüş kopyasını açıklar. Dik kenarlar 6 ve 4,5 cm, alan 13,5 cm² olur. Ayrı soruda 5–7–8 üçgeninin 120° döndürülmesinin eşlik ve benzerliğe etkisi sorgulanır.

`tests/tracing-triangle.test.ts` içindeki üç birim testi geçti. 324 konum, yön ve ölçek birleşiminde ölçü, çakışma, SVG noktaları ve sahne sınırları karşılaştırıldı. `tests/e2e/tracing-triangle.spec.ts` gerçek ders girişinde klavye etkileşimi, dar ekran, çevrimdışı çözümlü kağıt ve öğrenme kaydını sınar. Tarayıcı ve yayın sonuçları sürüm kabulünde tutulur.
