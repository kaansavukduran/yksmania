# TYT-FIZ-13 · Katı ve su göstergelerini eşleştir

[Basınç dersi](https://kaansavukduran.github.io/yksmania/#/lesson?id=basinc) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-125)

[TTKB 2026 YKS, fiziksel ve basılı s. 163](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=163) 10.2.1.1 (b) ve [MEBİ TYT Fizik Konu Özetleri, fiziksel s. 133–135, basılı s. 131–133](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=133) metin ve görüntüsü incelendi. TTKB katı basıncı ve durgun sıvı basıncı modellerini verir. Öğrenci ölçüleri yorumlar. MEBİ’deki farklı taban alanları ve serbest yüzeyden ölçülen derinlik, bu özgün karşılaştırmada aynı basınç ölçeğine bağlandı.

[Mevcut laboratuvar](../../src/learning/Forge011PhysicsLab.tsx) düzenekleri tek tek inceler. Burada [aynı hesapla](../../src/learning/forge011Physics.ts) iki ayrı düzenek yan yana çalışır. Solda tablaya uygulanan dik kuvvetin tamamı zemine iletilir. Tablanın kendi ağırlığı ihmal edilir. Tabanın sayfaya dik boyu sabit olduğundan çizimdeki genişlik temas alanıyla orantılıdır. Sağdaki algılayıcı durgun suda yüzeyden aşağı iner. Sıvının yoğunluğu 1000 kg/m³ ve yer çekimi ivmesi 10 m/s² alınır. Her çubukta on eşit bölme 0–10 kPa aralığını gösterir.

1. 8 N ve 20 cm² için 4 kPa elde edilir. Sudaki eşleşme derinliği 40 cm. Alan yarıya indiğinde sol çubuk iki katına çıkar. Sağ çubuğu eşitlemek için derinliği 80 cm yap.
2. Hava basıncını 100 kPa yerine 90 kPa seçince solda da sağda da 8 kPa görülür. Sağdaki mutlak basınç 108 kPa yerine 98 kPa olur. Algılayıcıyı yüzeye çıkarınca suyun katkısı sıfırdır, mutlak basınç 90 kPa kalır.
3. Kağıtta ilk iki eşleşme ve çözümlü örnek yer alır. Yüzey basıncı hazır bir veridir. Bu karşılaştırma gazlar ve basınç ölçüm araçları konularının tümünü kapsamaz.

[Model](../../src/learning/pressureMatch.ts) · [Şekil](../../src/learning/PressureMatchFigure.tsx) · [Birim testi](../../tests/pressure-match.test.ts) · [Tarayıcı testi](../../tests/e2e/pressure-match.spec.ts)

Birim testi 6 kuvvet, 3 alan, 21 derinlik ve 2 hava basıncının oluşturduğu 756 durumu sınar. Tarayıcı testi 320 px genişlikte klavyeyle taban, kuvvet, algılayıcı ve ölçüm çubuklarının konumlarını, çevrimdışı kağıdı ve puan kaydını denetler. Yayın kabulü ayrı izlenir.
