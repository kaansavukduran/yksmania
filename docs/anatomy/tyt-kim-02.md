# TYT-KIM-02 · Kaptaki işaretten önleme

[Kimyada iş sağlığı ve güvenliği](https://kaansavukduran.github.io/yksmania/#/lesson?id=kimya-guvenlik) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-142)

[TTKB 2026 YKS, fiziksel ve basılı s. 184](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=184) metni ve sayfa görseli, 9.1.4.1 (a–b) için incelendi. Laboratuvar tehlike işaretlerini tanıma ve neden gerekli olduklarını açıklama hedefi izlendi. İyonlaştırıcı radyasyon uyarısı GHS serisine ait değildir. Daha önce eklenen laboratuvar levhaları bölümünde kalır.

## Görsel ve anlam denetimi

[OSHA kamu malı işaretler](https://www.osha.gov/hazcom/pictograms) içindeki dokuz resmî şekil ayrı ayrı açıldı. Sayfadaki image1.png ile image9.png arasındaki sıra GHS03, GHS02, GHS01, GHS06, GHS05, GHS04, GHS08, GHS09, GHS07. Mevcut yerel WebP dosyaları ile karşılaştırıldığında beyaz üzerine 240 × 240 boyutta, dokuz karşılaştırmada da kanal başına ortalama mutlak fark 0,56/255 altında kaldı. Dosya biçimleri farklı. Yeni bir simge üretilmedi. [Ortak görüntü eşlemesi](../../src/learning/sectionFigures/workplacePictogramFigure.ts) derse ve kağıda çevrimdışı ulaşır.

[OSHA Ek C](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1200AppC) tehlike ve önlem ayrımına kaynaklık eder. Örneğin alevlenir sıvı için tutuşturucu kaynaklar, oksitleyici için yanıcı malzemeler ele alınır. GHS09, OSHA kapsamında zorunlu olmayan sucul çevre işaretidir. Çevreye karışmayı önleme örneği bu işaretin anlamından türetilmiştir. Türkçe kısa ifadeler öğretim örneğidir, ürünün tam etiketinin yerini tutmaz.

## İki karar

Önceki şekil kataloğu ve etiket kuralları korunur. Bu yeni etkinlikte öğrenci her kabın üzerindeki şekli iki yazılı uyarıdan biriyle eşler. Ekran okuyucu da yalnız görülen biçimi okur. İkinci seçimde yazılı uyarıyla ilişkili önlem aranır. Doğru ve hatalı seçimler gerekçeleriyle açıklanır. Yeni kaba geçince önceki seçimler kapanır. Kimyasal maddeyle çalışılmaz. Kağıtta tek alev ile çember üzerindeki alev, yeni çözümlü örnekle birlikte karşılaştırılır.

[Model](../../src/learning/labelMatch.ts) · [Etiketler](../../src/learning/LabelMatchFigure.tsx) · [Birim testi](../../tests/label-match.test.ts) · [Çevrimdışı tarayıcı testi](../../tests/e2e/label-match.spec.ts)

Birim testi dokuz işaretin 36 seçim bileşimini ve kağıdın iki örneğini sınar. Tarayıcı testi 320 px genişlikte dokuz farklı resmi çevrimdışı çözümler, klavyeyle iki aşamayı ve hatadan dönüşü dener. Öğrenme kaydı ile XP değişmemelidir. Yayın ve diğer kazanımlar ayrıca izlenir.
