# TYT-KIM-13 · Karışımlar ve çözeltiler

**Öğrenci görevi** `#/lesson?id=karisim-sinif-cozunme` içinde **Bir damla bütün kabı anlatır mı?** bölümünde A kabının önce üstünden, sonra dibinden alınan örneği incele. B ve C’ye geç. Her görünümde yalnızca gösterilen gözlemle hangi sonucun desteklendiğine karar ver.

| Kap | Tüm kap, çıplak gözle | Üst örnek, tanecik modeli | Dip örneği, tanecik modeli |
| --- | --- | --- | --- |
| A · Şekerli su ve çözünmemiş şeker | Heterojen, kristaller görünür | Homojen çözelti | Heterojen, katı ve sıvı |
| B · Süt | Gözlem yetersiz | Heterojen, damlacıklar | Heterojen, damlacıklar |
| C · Tamamı çözünmüş şeker ve su | Gözlem yetersiz | Homojen çözelti | Homojen çözelti |

**Ölçüt** Tekdüze görünümden homojenlik sonucu kesin olarak çıkarılamaz. Tanecik görünümleri seçili bölümdeki dağılım biçimini temsil eder. Damlacık ve molekül işaretleri farklı ölçeklerdedir. Çizimden derişim veya tanecik çapı okunmaz. A’da dip örneği çözünmemiş kristalleri de içerir. Doymuş üst çözeltinin kendisi homojendir.

**Dersle bağı** [015 laboratuvarı](../../src/learning/Forge015ChemistryLab.tsx#L1034) çözünme ve süzme koşullarını inceler. [224 sınıflandırması](../../src/learning/depth224.ts#L120) çözelti ve kolloid ayrımını sağlar. Yeni etkinlikte bu ayrımı örneğin alındığı bölgeyle birlikte kullan. [Model](../../src/learning/sampleWindow.ts) kabın dibindeki büyük kristalleri süspansiyon saymadan ayrı faz olarak değerlendirir. `#/cheatsheets?topic=detail-184` aynı kabın üst ve dip örneklerini yan yana çözer. Ayrı soru iki gazın bileşen ve faz sayılarını karşılaştırır. XP yazılmaz.

**Kaynaklar** [TTKB 2026 YKS, Kimya s. 190, 10.2.1.1 (a, b, c, ç)](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=190) karışımları faz, tanecik boyutu ve dağılımla sınıflandırır. 13 Aralık 2026’da incelenen PDF’nin SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. OpenStax Chemistry 2e [§11.3 Solubility](https://openstax.org/books/chemistry-2e/pages/11-3-solubility) doygunluğa ulaşıldığında çözünmeden kalan şekeri, [§11.5 Colloids](https://openstax.org/books/chemistry-2e/pages/11-5-colloids) süt örneğiyle kolloid ve çözelti ayrımını açıklar. Örnekler ve çizimler özgündür.

[Model testi](../../tests/sample-window.test.ts) dokuz görünümü, iki ayrı büyütme alanını ve gerekçelerin kapalı kalmasını denetler. [Tarayıcı testi](../../tests/e2e/sample-window.spec.ts) 320 pikselde klavyeyi, geri dönüşü, çevrimdışı Kopya Kağıdı’nı ve öğrenme kayıtlarını sınar.
