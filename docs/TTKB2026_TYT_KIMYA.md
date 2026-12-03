# TYT Kimya · TTKB 2026 karşılaştırması

0.329.0 kaynak ağacı `7e3a8ca` üzerinden salt okunur denetim. Çalışma planındaki 55 başlığın tümünde gerçek anlatım, çözümlü örnek, ayrı Kopya Kağıdı ve hikâye kaydı bulundu. `studyGuide(lessonId)` ve `studyCheatSheet(topicId)` çıktıları CSV’deki anlatım/kağıt ve örnek sayılarıyla satır satır eşleşti. Tablo hazır içerik ve kazanım bağını gösteriyor. Öğretim kalitesi, PDF’nin tam aktarımı ve yayın kanıtı ayrı doğrulamalar gerektiriyor.

**Kaynak.** 581 fiziksel sayfalı TTKB 2026 YKS listesinin kimya bölümü 182–193 metin ve görüntü olarak incelendi. Fiziksel 182 ayırıcı kapak, 183–189 başı 9. sınıf, 189–193 10. sınıftır. SHA-256 `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Bu sayfalar kazanım metinleri ve sınır açıklamalarıdır. İstenen kaynak kitap veya soru görseli için belge, revizyon ve fiziksel sayfa ayrı sabitlenir. 2027 sınav kapsamına ilişkin hüküm bu okumadan çıkmaz. [TTKB 2026 duyurusu](https://ttkb.meb.gov.tr/www/icerik_goruntule.php?DIL=tr&KNO=831&slug=osym-tarafindan-2026-yilinda-gerceklestirilecek-quotyuksekogretim-kurumlari-sinavi-yksquotna-esas-derslere-ait-konu-ve-kazanimlar)

**Uygulama bağları.** Rotalar `#/lesson?id=<ders kimliği>` ve `#/cheatsheets?topic=<konu kimliği>`. A/K, anlatım ve ayrı kopya kağıdı. Son sütun, A ve K bölümlerinde kayıtlı bölüm figürüne bağlanan farklı başlık sayılarını gösterir. Hikâye içi özel figür, kağıt başındaki `VisualLab`, semantik HTML tablo ve fotoğraf bu ölçüme dahil değildir.

| Konu ve kimlik | Fiziksel s. · TTKB maddesi | Kazanım bağı ve sınır | İlk anlatım | İlk Kopya Kağıdı | Bölüm A/K · örnek A/K | Bölüm figürü A/K |
| --- | --- | --- | --- | --- | ---: | ---: |
| Simyadan kimyaya<br>`detail-139` · `simyadan-kimyaya` | 183 · 9.1.1.1 | Simya ile deneysel kimya, kültürler ve bilim tarihi katkıları. | İhtiyaçtan maddeyi değiştirmeye | İhtiyaçtan maddeyi değiştirmeye | 10/10 · 6/4 | 4/2 |
| Kimya disiplinleri<br>`detail-140` · `kimya-disiplinleri` | 183 · 9.1.2.1 | Kimya disiplinleri, üretim alanları ve meslekler. | Madde aynı, sorulan soru farklı olabilir | Madde aynı, sorulan soru farklı olabilir | 8/8 · 5/4 | 5/1 |
| Kimyanın sembolik dili<br>`detail-141` · `sembolik-dil` | 183 · 9.1.3.1–2 | Element/sembol ve bileşik/formül/yaygın ad bağları. | Görünenden tanecik modeline geç | Görünenden tanecik modeline geç | 9/9 · 6/4 | 4/2 |
| Kimyada iş sağlığı ve güvenliği<br>`detail-142` · `kimya-guvenlik` | 184 · 9.1.4.1–3 | Uyarı işaretleri, sağlık/çevre etkileri, temel laboratuvar malzemesi. | Tehlike ve risk aynı bilgi değildir | Tehlike ve risk aynı bilgi değildir | 8/8 · 5/4 | 6/2 |
| Atom modelleri<br>`detail-143` · `atom-modelleri` | 184 · 9.2.1.1 | Dalton, Thomson, Rutherford, Bohr ve bulut modelinin gerekçesi. Orbital ve Bohr hesabı hariç. | Model, atomun büyütülmüş fotoğrafı değildir | Model, atomun büyütülmüş fotoğrafı değildir | 9/9 · 5/4 | 5/2 |
| Atomun temel tanecikleri<br>`detail-144` · `atomun-temel-tanecikleri` | 184 · 9.2.2.1 | p/n/e yük, kütle, yer; atom ve kütle numarası. | Üç taneciği iki bölgeyle ilişkilendir | Üç taneciği iki bölgeyle ilişkilendir | 20/20 · 6/6 | 4/1 |
| Atom türleri izotop izoton izobar izoelektronik<br>`detail-145` · `izotop-izoton-izobar` | 184, 189 · 9.2.2.1, 10.1.2.1(c) | İzotop, izoton, izobar ve izoelektronik ayrımı. İzotop ile tam sayı olmayan mol kütlesinin nitel bağı. | İsimden önce tablo kur | İsimden önce tablo kur | 20/20 · 6/6 | 5/0 |
| Periyodik cetvel genel özellikler<br>`detail-146` · `periyodik-sistem` | 184–185 · 9.2.3.1 | Mendeleyev, Moseley, grup, periyot ve katman yerleşimi. | Tablo bir isim listesi değil, düzenli değişim haritasıdır | Tablo bir isim listesi değil, düzenli değişim haritasıdır | 8/8 · 6/4 | 5/1 |
| Katman elektron dizilimi<br>`detail-147` · `katman-elektron-dizilimi` | 184–185 · 9.2.3.1(b) | İlk 20 elementte katman dağılımı ve tablo konumu. | Önce taneciğin elektron sayısını bul | Önce taneciğin elektron sayısını bul | 7/7 · 5/4 | 6/1 |
| Elementlerin sınıflandırılması<br>`detail-148` · `elementlerin-siniflandirilmasi` | 185 · 9.2.3.2 | Metal, ametal, yarı metal ve asal gaz. | Sınıfı konum ve kanıtla bul | Sınıfı konum ve kanıtla bul | 7/7 · 5/4 | 7/1 |
| Atom çapı karşılaştırma<br>`detail-149` · `atom-capi-karsilastirma` | 185 · 9.2.3.3(a–c) | Atom yarıçapının değişim eğilimi. Özel yarıçap türlerinin tanımları hariç. | Önce hangi tanecikleri karşılaştırdığını sor | Önce hangi tanecikleri karşılaştırdığını sor | 7/7 · 5/4 | 7/1 |
| İyonlaşma enerjisi<br>`detail-150` · `iyonlasma-enerjisi` | 185 · 9.2.3.3(a–c) | İyonlaşma enerjisi ve periyodik eğilim. Ölçüm yöntemi hariç. | Elektron koparmak için enerji ver | Elektron koparmak için enerji ver | 7/7 · 5/4 | 5/1 |
| Elektron ilgisi / elektronegatiflik / metalik ametalik özellik<br>`detail-151` · `elektron-ilgisi-elektronegatiflik` | 185 · 9.2.3.3(a–c) | Elektron ilgisi, elektronegatiflik, metalik ve ametalik eğilimler. | Aynı elektron sözcüğü farklı süreçleri anlatır | Aynı elektron sözcüğü farklı süreçleri anlatır | 7/7 · 5/4 | 7/1 |
| Kimyasal türler / lewis yapısı<br>`detail-152` · `kimyasal-turler-lewis` | 185–186 · 9.3.1.1, 9.3.2.1, 9.3.3.1(a), 9.3.3.3(b) | Türler ve etkileşimler, atom/iyon Lewis sembolleri ve basit molekül Lewis formülleri. Radikal hariç. | Önce hangi taneciğe baktığını söyle | Önce hangi taneciğe baktığını söyle | 12/12 · 6/2 | 6/0 |
| Güçlü etkileşimler / iyonik bağ<br>`detail-153` · `iyonik-bag-ve-guclu-etkilesimler` | 185 · 9.3.2.1, 9.3.3.1 | İyonlar arası çekim, güçlü etkileşimler ve formül birimi ayrımı. | Güçlü bağda neyin bir arada tutulduğunu sor | Güçlü bağda neyin bir arada tutulduğunu sor | 9/9 · 6/4 | 2/1 |
| İyonik bileşiklerin sistematik adlandırılması<br>`detail-154` · `iyonik-bilesik-adlandirma` | 185–186 · 9.3.3.2 | Tek/çok atomlu iyonlar ve değişken değerlikli metal bileşikleri. Hidrat adı hariç. | Önce iyonik yapıyı tanı, sonra adlandır | Önce iyonik yapıyı tanı, sonra adlandır | 9/9 · 6/4 | 6/1 |
| Kovalent bağ / polar apolar bağ<br>`detail-155` · `kovalent-bag-polar-apolar` | 186 · 9.3.3.3(a–c) | Ortak elektronlarla polar/apolar bağ ve Lewis görselleştirme. İyonik, polar ve apolar örnekler aynı tabloda karşılaştırılıyor. Koordine kovalent bağ hariç. | Paylaşım bağın iki ucunu birlikte tutar | Paylaşım bağın iki ucunu birlikte tutar | 11/11 · 6/3 | 4/1 |
| Moleküllerde polarlık apolarlık<br>`detail-156` · `molekullerde-polarlik-apolarlik` | 186 · 9.3.3.3(b) | Basit Lewis yapılarında bağ kutbu ve molekül kutbunu ayırma. | Bağı etiketledikten sonra molekülü yeniden incele | Bağı etiketledikten sonra molekülü yeniden incele | 10/10 · 5/2 | 1/0 |
| Kovalent bileşiklerde isimlendirme / metalik bağ<br>`detail-157` · `kovalent-adlandirma-metalik-bag` | 186 · 9.3.3.4–5 | Kovalent bileşiklerin sistematik adı ve metalik bağda elektron denizi. | İlk karar: hangi yapıyı adlandırıyorsun? | İlk karar: hangi yapıyı adlandırıyorsun? | 9/9 · 6/4 | 4/1 |
| Zayıf etkileşimler<br>`detail-158` · `zayif-etkilesimler` | 186 · 9.3.4.1–2 | Bağ enerjisiyle güçlü–zayıf ayrımı, van der Waals türleri ve genel güçleri. | Etkileşimi adlandırmadan önce çifti yaz | Etkileşimi adlandırmadan önce çifti yaz | 9/9 · 6/4 | 4/1 |
| Hidrojen bağı<br>`detail-159` · `hidrojen-bagi` | 186 · 9.3.4.3 | Hidrojen bağının oluşumu ve kaynama noktası grafiğini yorumlama. | Hidrojen bulunması tek başına yetmez | Hidrojen bulunması tek başına yetmez | 9/9 · 6/4 | 7/1 |
| Fiziksel ve Kimyasal Değişimler<br>`detail-160` · `fiziksel-kimyasal-degisimler` | 186 · 9.3.5.1 | Kopan/oluşan bağların büyüklüğü ve madde kimliği. | Kimlik ile görünüşü iki ayrı sütunda tut | Kimlik ile görünüşü iki ayrı sütunda tut | 9/9 · 6/4 | 4/1 |
| Maddenin halleri<br>`detail-161` · `maddenin-halleri` | 187–188 · 9.4.1.1, 9.4.4.3 | Fiziksel hâllerin işlevleri ve saf maddenin hâl grafiğinin nitel yorumu. | Faz, maddenin adı kadar koşullarına da bağlıdır | Faz, maddenin adı kadar koşullarına da bağlıdır | 10/10 · 5/2 | 3/0 |
| Katılar / viskozite<br>`detail-162` · `katilar-viskozite` | 187 · 9.4.2.1, 9.4.3.1–2 | Katıda bağ–özellik ilişkisi, sıvılarda sıcaklık/etkileşim ve viskozite. | Görünen cisim ile tanecik düzeni | Görünen cisim ile tanecik düzeni | 10/10 · 6/6 | 5/1 |
| Buharlaşma / buhar basıncı<br>`detail-163` · `buharlasma-buhar-basinci` | 187 · 9.4.3.3 | Kapalı kapta buharlaşma/yoğuşma, dinamik denge, kaynama ayrımı. | Kaynamadan buharlaşabilir | Kaynamadan buharlaşabilir | 9/9 · 6/6 | 4/1 |
| Kaynama , bağıl nem , sıvılar karma test<br>`detail-164` · `kaynama-bagil-nem` | 187 · 9.4.3.3–4 | Dış basınç, kaynama ve nemin yorumu. Bağıl nem hesabı hariç. | Kabarcık neden büyüyebilir? | Kabarcık neden büyüyebilir? | 10/10 · 6/6 | 4/1 |
| Gazlar , hal değişim grafiği , plazma<br>`detail-165` · `gazlar-hal-degisim-plazma` | 187–188 · 9.4.4.1–3, 9.4.5.1 | Gazın genel özellikleri ve birimleri, saf madde grafiği, plazma. Gaz yasaları ve gizli ısı hesapları hariç. | Gaz hacmi ve çeper çarpışmaları | Gaz hacmi ve çeper çarpışmaları | 10/10 · 6/6 | 5/1 |
| Doğa ve kimya<br>`detail-166` · `doga-ve-kimya` | 188–189 · 9.5.1.1–3, 9.5.2.1–2 | Suyun önemi ve sertliği, kirleticiler, azaltma önerileri, kaynak sorgusu. | Su neden ortak bir yaşam ortamıdır? | Su neden ortak bir yaşam ortamıdır? | 10/10 · 6/6 | 4/1 |
| Su, Hayat ve Çevre Kimyası<br>`detail-167` · `su-hayat-cevre` | 188–189 · 9.5.1.1–3, 9.5.2.1–2 | Su tasarrufu ve kaynak koruma, sertlik ve çevre etkileri. | Suyu yaşama bağlayan özellikler | Suyu yaşama bağlayan özellikler | 10/10 · 6/6 | 4/1 |
| Kütle korunumu ve sabit oranlar kanunu<br>`detail-168` · `kutle-korunumu-sabit-oran` | 189 · 10.1.1.1(a–b) | Kütlenin korunumu ve sabit oranlar, bunlara ilişkin hesaplar. | Önce sistemin sınırını çiz | Önce sistemin sınırını çiz | 10/10 · 6/6 | 5/1 |
| Sabit oranlar kanunu sınırlayıcı ( aşırı ) madde problemleri<br>`detail-169` · `sinirlayici-artan-madde` | 189–190 · 10.1.1.1(a), 10.1.4.1(a) | Sabit oran ile artan ve sınırlayıcı bileşenin köprüsü. | Tarif katsayıları tüketimi belirler | Tarif katsayıları tüketimi belirler | 10/10 · 6/6 | 4/1 |
| Katlı oranlar kanunu<br>`detail-170` · `katli-oranlar` | 189 · 10.1.1.1(a) | Aynı element çiftinde sabit referansa düşen kütleleri karşılaştırma ve katlı oran. | Aynı iki element, farklı bileşim | Aynı iki element, farklı bileşim | 10/10 · 6/6 | 5/1 |
| Mol kavramı mol tanecik ilişkisi<br>`detail-171` · `mol` | 189 · 10.1.2.1, 10.1.4.1 | Mol kavramı ve miktar birimleri arasındaki geçiş. | Mol, neyin sayıldığını söyleyen bir miktar birimidir | Mol, neyin sayıldığını söyleyen bir miktar birimidir | 8/8 · 5/5 | 3/0 |
| Mol tanecik ilişkisi<br>`detail-172` · `mol-tanecik-iliskisi` | 189 · 10.1.2.1(ç), 10.1.4.1 | Mol, tanecik, atom ve molekül sayıları. | Mol saymadan önce neyi saydığını söyle | Mol saymadan önce neyi saydığını söyle | 10/10 · 6/6 | 6/1 |
| Mol kütle ilişkisi<br>`detail-173` · `mol-kutle-iliskisi` | 189 · 10.1.2.1(b–ç), 10.1.4.1 | Bağıl/molar kütle ve mol–kütle hesabı. | Bağıl atom kütlesi ile mol kütlesi | Bağıl atom kütlesi ile mol kütlesi | 10/10 · 6/6 | 6/1 |
| Gerçek kütle / AKB / normal koşullarda hacim<br>`detail-174` · `gercek-kutle-akb-nk` | 189 · 10.1.2.1(b–ç), 10.1.4.1 | Bağıl kütle ve normal şartlarda gaz hacmi. Gaz yasası ve koşul dönüşüm hesabı, ilgili 9. sınıf listesinde yok (s.187–188). | Bir atomu ve bir molü ayrı tart | Bir atomu ve bir molü ayrı tart | 9/9 · 6/6 | 4/1 |
| Kimyasal tepkimeler ve denklemler<br>`detail-175` · `tepkimeler-denklemler` | 189 · 10.1.3.1(a–ç) | Formülü koruyarak tepkimeyi denkleştirme. Redoks başlığı altında denkleştirme hariç. | Denklem bir olayın dilidir | Denklem bir olayın dilidir | 9/9 · 6/6 | 6/1 |
| Kimyasal tepkime türleri<br>`detail-176` · `tepkime-turleri` | 189 · 10.1.3.1(b–ç) | Yanma, oluşum, ayrışma, asit–baz, çözünme–çökelme. | Sınıflandırmadan önce ölçütü seç | Sınıflandırmadan önce ölçütü seç | 9/9 · 6/6 | 5/1 |
| Denklemli miktar geçiş hesaplamaları<br>`detail-177` · `denklemli-miktar-gecisi` | 189 · 10.1.4.1 | Katsayı oranlarıyla kütle, mol, tanecik ve normal şartlarda gaz hacmi. | Geçişin merkezi moldür | Geçişin merkezi moldür | 9/9 · 6/6 | 6/1 |
| Sınırlayıcı bileşen hesaplamaları<br>`detail-178` · `sinirlayici-bilesen` | 189–190 · 10.1.4.1(a) | Sınırlayıcı reaktifi tepkime katsayılarına göre belirleme. | Küçük mol tek başına sınırlayıcı değildir | Küçük mol tek başına sınırlayıcı değildir | 9/9 · 6/6 | 5/1 |
| Kimyasal hesaplamalar katı kütlesi değişim problemleri<br>`detail-179` · `kati-kutlesi-degisimi` | 189 · 10.1.1.1(a), 10.1.4.1 | Kütle korunumu ve ölçüm kapsamı, katı kütlesi örneği olarak uygulama. | Terazinin kapsamı ilk denklemindir | Terazinin kapsamı ilk denklemindir | 9/9 · 6/6 | 5/1 |
| Yüzde verim hesaplama<br>`detail-180` · `yuzde-verim` | 189–190 · 10.1.4.1(b) | Gerçek ve teorik ürün miktarından yüzde verim. | Teorik ve gerçek aynı ürünü anlatmalı | Teorik ve gerçek aynı ürünü anlatmalı | 9/9 · 6/6 | 5/1 |
| Safsızlık problemleri<br>`detail-181` · `safsizlik-problemleri` | 189–190 · 10.1.4.1 | Kütle–mol bağına uygulama. Safsızlık için ayrı kazanım yok. | Numune bütün, saf kısım paydır | Numune bütün, saf kısım paydır | 9/9 · 6/6 | 5/1 |
| Atom kütlesi hesaplama problemleri<br>`detail-182` · `atom-kutlesi-hesaplari` | 184, 189 · 9.2.2.1(b), 10.1.2.1(b–c) | Bağıl kütle ve izotopların ortalamaya nitel etkisi var. 9. sınıf maddesi ortalama atom kütlesi hesabını hariç tutar, 10. sınıf bunu ayrı bir hesap kazanımı olarak yazmaz. | İzotopun kimliğini proton sayısı belirler | İzotopun kimliğini proton sayısı belirler | 9/9 · 6/6 | 3/1 |
| Kimyasal hesaplamalar karışım problemleri<br>`detail-183` · `tepkimeli-karisim` | 189–190 · 10.1.4.1 | Kütle, mol ve hacim bağına örnek. Çok bilinmeyenli tepkimeli karışım için ayrı kazanım yok. | Bir karışımın her bileşenine ayrı satır | Bir karışımın her bileşenine ayrı satır | 9/9 · 6/6 | 5/1 |
| Karışımların sınıflandırılması / çözünme süreci<br>`detail-184` · `karisim-sinif-cozunme` | 190 · 10.2.1.1–2 | Homojen/heterojen, tanecik boyutu, çözünme ve etkileşim. | Saflık ve faz farklı sorulardır | Saflık ve faz farklı sorulardır | 9/9 · 6/6 | 7/1 |
| Çözeltilerde derişim<br>`detail-185` · `cozelti-derisimi` | 190 · 10.2.1.3 | Kütlece/hacimce yüzde ve seyreltik–derişik. Ppm tanıtılır, hesabı hariç. | Kütlece yüzde çözeltinin payıdır | Kütlece yüzde çözeltinin payıdır | 9/9 · 6/6 | 7/1 |
| Koligatif özellikler / karışımların ayrılması<br>`detail-186` · `koligatif-ayirma` | 190–191 · 10.2.1.4, 10.2.2.1 | Donma–kaynama eğilimi nitel, özellik farkıyla ayırma. Koligatif hesaplar hariç. | Eşit gram, eşit tanecik değildir | Eşit gram, eşit tanecik değildir | 16/16 · 6/6 | 6/1 |
| Asit baz ve tuzlar genel özellikler<br>`detail-187` · `asit-baz-tuz-ozellikleri` | 191–192 · 10.3.1.1–2, 10.3.4.1 | İndikatör, nitel pH, H₃O⁺/OH⁻ ve yaygın tuzlar. Logaritmik tanım ve Lewis asit–baz yaklaşımı hariç. | Suda hangi iyon artıyor? | Suda hangi iyon artıyor? | 14/14 · 6/6 | 8/5 |
| Asit baz tepkimeleri<br>`detail-188` · `asit-baz-tepkimeleri` | 191–192 · 10.3.2.1 | Tuz oluşumu ve nötralleşmeyi asit–baz mol sayısıyla açıklama. | Proton aktarımı ve yeni su | Proton aktarımı ve yeni su | 13/13 · 6/6 | 6/1 |
| Asit ve bazların metallerle tepkimeleri<br>`detail-189` · `asit-baz-metaller` | 192 · 10.3.2.2 | Aktif, yarı soy, soy ve amfoter metal kavramları. Belirtilen aşındırma örneklerinde tepkime denklemi hariç. | Kabarcık neyin kanıtı? | Kabarcık neyin kanıtı? | 13/13 · 6/6 | 7/2 |
| Hayatımızdaki asit ve bazlar<br>`detail-190` · `hayatimizda-asit-baz` | 192 · 10.3.3.1–2, 10.3.4.1 | Günlük etkiler, asit yağmuru, etiket/karıştırmama güvenliği, yaygın tuzlar. | Ürün adı bir formül değildir | Ürün adı bir formül değildir | 14/14 · 7/7 | 8/4 |
| Sabun, Deterjan ve Temizlik Maddeleri<br>`detail-191` · `sabun-deterjan-temizlik` | 193 · 10.4.1.1 | Sabun ve deterjanın kiri uzaklaştırması, temizlik maddeleri ve hijyen. | Her kir aynı yolla uzaklaşmaz | Her kir aynı yolla uzaklaşmaz | 19/19 · 8/8 | 11/6 |
| Polimerler, Kozmetik Ürünler ve İlaçlar<br>`detail-192` · `polimer-kozmetik-ilac` | 193 · 10.4.1.2–5 | Yaygın polimer, geri dönüşüm, kozmetik, ilaç biçimleri ve sorumlu kullanım. | Küçük öncül, tekrar birimi, büyük zincir | Küçük öncül, tekrar birimi, büyük zincir | 15/15 · 8/8 | 10/6 |
| Polimer - hazır gıda - ilaç - yağ<br>`detail-193` · `polimer-gida-ilac-yag` | 193 · 10.4.1.2, 10.4.1.5, 10.4.2.1–2 | Polimer ve ilaç, hazır gıda etiketi, işlenme ve yenilebilir yağ çeşitleri. | Kabın kimyası, içindekinin kimyası | Kabın kimyası, içindekinin kimyası | 14/14 · 7/7 | 9/5 |

## Dört öncelikli bulgu

1. **Bağıl nem modelinin sabit basınç koşulu eksik.** “Havayı ısıt; su buharının kısmi basıncı sabit (su alışverişi yok)” deniyor. Su alışverişi olmaması tek başına kısmi basıncı sabitlemez. Örneğin sabit hacim ve gaz fazındaki su miktarı sabitse ideal gaz modelinde 25 → 50 °C geçişinde `11,9 × 323,15 ÷ 298,15 ≈ 12,9 mmHg` olur. Sabit `11,9 mmHg` gösterimi için toplam basıncı sabit, suyun gaz fazındaki mol oranı değişmeyen bir model açıkça kurulabilir. Aynı kavramın ana ders akışında nitel yön ve varsayım gösterilebilir. Formül ve örnek hesabı 2026 TTKB fiziksel 187, `9.4.3.4(b)` gereği ek pratik olarak işaretlenmeli. İki mevcut kontrolün test değerlerini koşullar düzelmeden değiştirme. [Bağıl nem figürü](../src/learning/sectionFigures/chemistryFigures060Tyt.ts#L108)
2. **Denge buhar basıncında şekil, hız verisi ve öğrenci yönergesi ayrışıyor.** `Kapalı kapta ters olay birikir` figürü şeklen statik. Yoğuşma eğrisi `R · (1 − e^(−0,9t)) − 0,06` ile çizildiği için `t=0` noktasında eksenin altında. `t≥4,6` bölgesi “hızlar eşit” diye etiketli, ancak bu çizim modeli o bölgede de buharlaşma çizgisine erişmiyor. Başlangıcı sıfıra yerleştir. Yaklaşmayı “yaklaşık eşit” diye belirt veya “dinamik dengede” adımında iki hızı aynı y seviyesinde göster. Hızların işaretini, denge adımında her iki hızın sıfırdan büyük olduğunu ve kaptaki sıvı ile buhar arasında tanecik geçişinin devam ettiğini aynı okunabilir modelle doğrula. Kaynak fiziksel 187, `9.4.3.3`. [Denge grafiği](../src/learning/sectionFigures/chemistryFigures060Tyt.ts#L50)
3. **İki hikâye yönergesi olağan kontrolden karşılanmıyor.** `Elektronegatiflik bağ içindeki çekimdir` figürü yalnız statik Li–F periyot çubukları. Hikâye “Bağdaki iki atomu değiştir” diyor. Mevcut periyot karşılaştırmasını koruyup öğrenciye bağdaki iki atomu değiştiren ve farkı çıkaran etkileşim sunmak, zaten çalışan ayrı Kovalent Bağ figüründeki ortak atom verisini değerlendirmekle mümkün. `Faz geçişleri ve enerji yönleri` statik üçgende “gaz ve katı arasındaki iki yönü seç” işlevi yok; ayrıca altyazı tüm enerji alan okları yukarı yönlü anlatırken erime oku yatay. Süblimleşme ve kırağılaşma adımlarında mevcut çizim, yön ve enerji ilişkisini birlikte vurgulasın. `London eğilimini koşullarıyla karşılaştır` ve `Ürün toplamı ile son karışım farklıdır` da statik, fakat mevcut yönergeleri görselden karşılaştırma olarak çalışabilir. Önce yanlış vaatli iki figür düzeltilmeli. Kaynak fiziksel 185 `9.2.3.3`, 187–188 `9.4.1.1` ve `9.4.4.3`. [Elektronegatiflik figürü](../src/learning/sectionFigures/chemistryFiguresAffinity.ts#L92) · [Hâl geçişi figürü](../src/learning/sectionFigures/chemistryFigures060Tyt.ts#L192)
4. **0.329.0 denetiminde altı Kopya Kağıdında figür bağı eksikti.** 0.427.0, kovalent bağ kağıdına tablo ve çözümlü figür ekledi. `izotop-izoton-izobar`, `kimyasal-turler-lewis`, `kovalent-bag-polar-apolar`, `molekullerde-polarlik-apolarlik`, `maddenin-halleri` ve `mol` yerleşik kağıtları var. Aynı başlıklardaki mevcut anlatım figürleri, ilgili özet maddesine açık `figureTitle` veya uygun çözüm adımı bağıyla taşınabilir. Öncelikli figürler Z–n karşılaştırması, Lewis ortak/yalnız çiftleri, bağ dipolü ile net molekül dipolünün ayrımı, hâl grafiğinde plato ve mol birim dönüşümüdür. Üstteki genel görsel laboratuvar varsa ayrıca kullanılabilir. [Özetlerde bölüm bağlantısı](../src/learning/cheatsheetContent.ts#L347) · [Kağıt okuyucusu](../src/learning/CheatReader.tsx#L118)

## Kaynak, sınav ve ek pratik ayrımı

- Depo, yerleşik 55 Kopya Kağıdından ayrı olarak 56 Drive kaynak dosyasından 38’i için kısmi aktarım bildiriyor. 031 numaralı belgenin iki revizyonu fiziksel dosya paydasında ayrı. Sayacın 38’i güncel veya tam kapanışa çevrilmedi. Bu tur Drive farkı, özel defter ve gerçek kaynak sayfası aktarım kararı vermedi. [Kaynak kağıdı kaydı](ISLEME_SAYACI.md#L41)
- TTKB 2026 ortak konu gösterir. ÖSYM kitapçık/cevap anahtarı soru numarası için birincil kaynaktır. MEBİ/OGM kitap ve kaynak kağıdı, anlatım ve görsel eşleşmesinin kanıtıdır. Repo ilerleme tablosunda TYT Kimya’da 63 soru ve 9 kitapçık gözüküyor. Bu sayım bu turda normal soru rotaları, revizyonlar ya da kitapçık görselleriyle yeniden doğrulanmadı. [Depo ilerleme tablosu](ILERLEME.md#L12)
- 2026 metninde hesap **açıkça var**: temel kanunlar (fiziksel 189 `10.1.1.1`), mol/miktar, normal şart hacmi, sınırlayıcı bileşen ve yüzde verim (189–190 `10.1.2.1`, `10.1.4.1`) ve nötralleşmenin mol sayısına dayalı açıklaması (191–192 `10.3.2.1`). Kimyanın gaz ve hâl bölümünde gaz yasaları, birim dönüşümü ve gizli ısı hesabı kapsam dışı (187–188 `9.4.4.1–3`). Nitel pH kapsam içinde, logaritmik tanım hariç (191 `10.3.1.1`). Ppm ve koligatif eğilimler tanıtılır, ilgili hesaplar hariç (190–191 `10.2.1.3–4`). Atom kütlesi ağırlıklı ortalaması, saflık oranıyla hesaplanan miktar ve çok bilinmeyenli tepkimeli karışımlar için doğrudan sınav kapsamı sonucu çıkarma. Kullanıcı kaynaklarındaki yararlı örnekleri bağlamıyla koru ve ortak anlatım ile ek pratiği öğrenciye görünür kıl. 2027 için güncel resmî belgeyle yeniden karşılaştır.

Bu raporda repo ve kanonik kayıt değiştirilmedi. Tarayıcı, çevrimdışı öğrenci kaydı, güncel Drive revizyonları veya yayın üzerine kabul kararı verilmedi.

## Lewis noktalarını şıklarda say

0.506.0 adayı, güncel Kimyasal Türler ve Lewis Yapısı Kopya Kâğıdı’nın fiziksel 4 ve 8. sayfalarını 2026 TYT Fen Bilimleri 10. sorusuyla karşılaştırır. Kitapçığın fiziksel 40, basılı 38. sayfasındaki beş çizim Na, Mg²⁺, S²⁻, Ca ve F⁻ için sırasıyla 8, 2, 8, 8 ve 7 nokta gösterir. S²⁻’ün sekiz noktası ve 2− yükü sorunun C seçeneğindedir. Resmî anahtar fiziksel 45. sayfada C’yi verir. [2026 TYT soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=40) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=45)

Özgün uygulama kartı aynı beceriyi K, Ca²⁺, Cl⁻, Al ve N³⁻ çizimleriyle çalıştırır. Beş şekil kendi şıkkında yer alır. İpucunda yükün işareti, çözümün üç adımında nötr atom bütçesi, iyon bütçesi ve çizim karşılaştırması açılır. Çevrimdışı ders ile deneme sonuç ekranında şıklar ve yardım kaydı doğrulandı. Kaynağın bütün öğretim maddeleri için tam aktarım kararı açık.

## Lewis yapısını çiz ve bütçeyi denetle

0.507.0’da fiziksel 3. sayfadaki HCl, H₂O, NH₃ ve CO₂ çizimleri aynı figürde dört seçim olarak açılır. Her seçim bağ çizgilerini ve yalnız elektron noktalarını değiştirir. İlk üç yapıda sekiz, CO₂’de on altı değerlik elektronu sayılır. Yedi yöntem adımı anlatım ile ayrı Kopya Kağıdı’nda tablo halinde. Su, amonyum ve CO₂ çizimleri ilgili çözüm adımlarında da yer alır.

Fiziksel 4. sayfadaki Na⁺, Mg²⁺, Cl⁻ ve S²⁻ karşılaştırması, nokta sayısı ile iyonun bütün elektronlarının aynı işlemde neden farklı çıktığını gösterir.

## Oksijen ve peroksitte bağ mertebesi

0.508.0 adayı, fiziksel 6. sayfadaki N₂, O₂, OH⁻ ve O₂²⁻ çizimlerini dört seçimle açar. Çizgi sayısını bağ mertebesi belirler. Nokta çiftleri, toplam bütçe ve her atomun çevresindeki elektron sayısı aynı modelden gelir. O₂’de 4 ortak ve 8 yalnız elektron, O₂²⁻’te 2 ortak ve 12 yalnız elektron okunur. Ayrı Kopya Kağıdı da peroksitin son adımında 2− yüklü çizimi gösterir.

MEBİ TYT Kimya Konu Özetleri’nin 96 fiziksel sayfasından 37–40, basılı 35–38. sayfalar metin ve görüntüyle karşılaştırıldı. Fiziksel 38’de H, He, Li, O sembolleri ve Na → Cl elektron aktarım çizimi, fiziksel 40’ta HCl’deki bağ çifti ile F₂, O₂ ve N₂’nin çizimleri var. Bu işte HCl, O₂ ve N₂’nin bağ ve nokta sayıları yeniden çizilen örneklerle karşılaştırıldı. İyonik bağ, geçiş metali adları ve polarite tabloları kendi derslerine bağlanır.

## Merkez atomun çevresindeki elektronları say

0.509.0 adayı fiziksel 7. sayfadaki BF₃ ve gaz fazındaki tek BeH₂ molekülünü karşılaştırır. BF₃ çizimi 24 değerlik elektronunun altısını bağlarda, on sekizini yalnız çiftlerde gösterir. BeH₂’nin dört elektronu iki bağa gider. İki merkez çevresindeki değerler 6 ve 4’tür. Katı BeH₂ için aynı molekül çizimi kullanılmaz.

MEBİ fiziksel 38’deki H, He, Li ve O sembolleri, dört ayrı çizim olarak aynı öğretim bölümünde sayılır. Ayrı Kopya Kağıdı, bu çizimleri ve OH•/OH⁻ karşılaştırmasını da açar. Radikal karşılaştırması kavram desteği olarak kalır.

## Verilen türden doğru Lewis yoluna

0.510.0 adayı, güncel Kopya Kâğıdı’nın fiziksel 2, 4 ve 9. sayfalarından dört semantik tablo ekler. Dört tür ve sekiz ana grup kendi açıklamasının altında. Yedi sık hatanın her satırında uygulanabilir onarım, beş soru biçiminde ise ilk hamle ve son denetim bulunur. Mg²⁺ için kısa yol, H₂O’nun daha önce doğrulanmış yapısı ve Cl/Cl⁻/S²⁻ karşı örnekleri iki okuyucuda da açılır. Geçiş metallerine basit ana grup kuralı uygulanmaz.

## Lewis bağımsız prova ve hata onarımı

0.511.0 adayı, fiziksel 10–11. sayfalardaki 13 beceriyi anlatım ve ayrı Kopya Kağıdı’nda iki kapalı grup halinde açar. Nötr grup sayımı, iyon bütçesi, ortak ve yalnız çiftler, formül birimi, amonyak/amonyum, duet, He, BF₃ ve peroksit örneklerinin gerekçesi isteyince görünür. İki onarım, pozitif yükün bütçeden çıkarılmasını ve nötr O₂ çiziminde iki elektronluk fazlanın bağ değişimiyle giderilmesini çalıştırır. Fiziksel 12’deki Cl/Cl⁻, NH₃/NH₄⁺, O₂/O₂²⁻ ve OH⁻/OH• koşulları ilgili tablo ve çizimlerde karşılaştırılır.

Bu prova puan üretmez. Ders ve ayrı Kopya Kağıdı bağlantıları kaynak düzeyinde izlenir. Bütün arşivin güncel tamlık sayısı ile iki canlı adresteki kabul ayrı kayıt gerektirir.

## İki mevcut Lewis kartında verilen çizimler

0.512.0’da mevcut CO₂ kartının kökünde iki tek bağ ve on iki nokta görünür. Çözümün ikinci işlem adımında iki çift bağ ve sekiz nokta çizilir. Toplam 16 elektron korunur. Nötr NO kartının kökü verilen iki bağ çizgisini ve yedi noktayı taşır. Sayım tablosu ile eşleşmemiş elektronun yerel açıklaması ayrı çözüm adımlarında açılır. NO, 7. sayfadaki yük ve radikal ayrımını uygulayan özgün karttır.

Soru metni ve seçenekler önceki sürümle eş. Uyumlu eski kök aynı çizimi alabilir, farklı yardım revizyonu için çözüm çizimleri açılmaz. Normal ders, çevrimdışı yeniden açılış ve önceki Lewis şık görsellerinin deneme sonucu doğrulandı.

## Na’dan Cl’ye bir elektronun aktarımı

0.513.0 adayı MEBİ TYT Kimya Konu Özetleri fiziksel 38, basılı 36. sayfanın nokta aktarımını İyonik Bağ ve Güçlü Etkileşimler dersinde ve ayrı Kopya Kağıdı’nda açar. Na’nın bir, Cl’nin yedi noktasından başlanır. Hareket eden tek nokta Cl’nin dördüncü çiftini tamamlar. Son durumda Na⁺ 10, Cl⁻ 18 elektron taşır. Nötr atomların 11 ve 17 elektronuyla aynı 28 toplamı korunur. Zıt yüklerin çekimi iki karşılıklı okla gösterilir.

## Kübik NaCl hücresinde komşular ve paylar

0.514.0 adayı MEBİ fiziksel 38’in kristal ve birim hücre çizimlerini 27 konumlu üç boyutlu modelde karşılaştırır. Ortadaki Na⁺ için altı Cl⁻ komşu çizilir. Küpün sınırındaki köşe, yüz ve kenar payları ayrı tabloda okunur. Bir küpe 4 Na⁺ ve 4 Cl⁻ düşer. En sade 1:1 oran NaCl formül birimini verir. Bu hesap geleneksel küpü kullanır.

## İyon adlarını ve on iki formülü yükle denetle

0.515.0 adayı MEBİ fiziksel 39–40, basılı 37–38’deki iyon adlarını altı yük grubunda, değişken metalleri beş satırda gösterir. Cıva(I) için Hg₂²⁺ yazılır. Roma rakamı her Hg’nin yükseltgenme basamağıdır. Grupla ilgili toplam yük 2+.

On iki örneğin formülü, adı ve toplam yükü aynı veriden hesaplanır. Ca²⁺ ve O²⁻ oranı sadeleşerek CaO olur, hidroksit grubunun üç kopyası Al(OH)₃ olarak yazılır. Kaynakta ters indisle gösterilen alüminyum oksidin doğru formülü Al₂O₃. İki alüminyumun +6 yükünü üç oksidin −6 yükü karşılar.

## Aion’un Kimya hikâyelerinde iki inceleme

0.516.0’da Lewis Çiftlerinin Gişesi, HCl, H₂O, NH₃ ve CO₂’nin bağ çiftlerini mevcut öğrenme adımında karşılaştırır. Zıt Yüklerin Çekim Salonu, merkezdeki Na⁺ çevresinde altı Cl⁻ komşuyu seçtirir ve küpün paylarını açar. İki model de önceki ders ve Kopya Kağıdı ile aynı kaynağı kullanır.

İki bölüm de klavyeyle ve çevrimdışı açıldı. Eski görev ve cevaplar korunur. İnceleme açılışı akademik tamamlanma veya XP yazmaz.

## Kovalent adlandırma ve elektron denizi

0.517.0 adayı, MEBİ fiziksel 41, basılı 39. sayfadaki on sayı ön ekini ayrı bir tabloya taşır. CO, CO₂ ve N₂O önceki tabloda bulunur. N₂O₅, P₂O₃ ve NBr₃ için üç örnek daha yer alır. Aynı çizimde atom adedi, formül ve ön ek değişir. P₂O₃, fosfor(III) oksidin en basit oranıdır. Molekül formülü P₄O₆’dır. [Elektron kırınımıyla yapı ölçümü](https://doi.org/10.1021/ja01275a030)

Pozitif metal merkezleri ve yayılmış elektronlar dersin mevcut çiziminde gösterilir. Aynı çizim ayrı Kopya Kağıdı’na bağlandı. İki okuyucuda klavye ve çevrimdışı geçiş sınandı.

## Üç grupta kaynama sıcaklıkları

0.518.0 adayı, MEBİ fiziksel 43, basılı 41. sayfadaki grafiğin 2–5. periyot eksenini ve üç gruba ait 12 noktayı yeniden kurar. Tablodaki yaklaşık normal kaynama sıcaklıkları °C’ye yuvarlatıldı. 16. grubun sayıları mevcut OGM çizimiyle karşılaştırıldı. Öğrenci grupları birlikte görür veya bir çizgi seçerek formülleri okur. [Benzer kaynak grafiği](https://openstax.org/books/chemistry-atoms-first-2e/pages/10-1-intermolecular-forces) · [NH₃](https://pubchem.ncbi.nlm.nih.gov/compound/222) · [PH₃](https://pubchem.ncbi.nlm.nih.gov/compound/24404) · [AsH₃](https://pubchem.ncbi.nlm.nih.gov/compound/23969) · [SbH₃](https://pubchem.ncbi.nlm.nih.gov/compound/9359) · [HF](https://wwwn.cdc.gov/TSP/PHS/PHS.aspx?phsid=210&toxid=38) · [HCl](https://pubchem.ncbi.nlm.nih.gov/compound/313) · [HBr](https://pubchem.ncbi.nlm.nih.gov/compound/260) · [HI](https://pubchem.ncbi.nlm.nih.gov/compound/24841)

NH₃’ün −33 °C dolayındaki değeri PH₃’ten yüksek, SbH₃’ten düşüktür. Çözümlü örnekte önce sıcaklıklar sıralanır, sonra aynı grup içindeki sapma çizimde açılır. Ders ve ayrı Kopya Kağıdı’nda 320, 375, 430 ve 1280 pikselde grafik etiketleri ve klavye adımları çevrimdışı sınandı.

## Amonyak, su ve HF arasında noktalı temas

0.519.0 adayı, MEBİ fiziksel 43, basılı 41. sayfadaki iki molekül çizimini üç adımda açar. NH₃ ve H₂O sırayla verici olur. HF çiftinde vericinin H’si kendi F’sine düz çizgiyle, komşunun F’sine noktalı çizgiyle bağlanır. İki olası NH₃–H₂O yönü ayrı şekillerdir. Çözümlü örneğin ikinci adımı rolleri değiştirir.

Ders ve ayrı Kopya Kağıdı’nda üç yönlenme klavyeyle çevrimdışı açıldı. Her seçimin atom ve düz çizgi sayısı ayrıca denetlendi. Bir önceki kaynama grafiği yeniden sınandı.

## Bağ enerjisi ve tanecik kimliği

0.520.0 adayı, MEBİ fiziksel 42, basılı 40. sayfadaki yaklaşık 40 kJ/mol işaretini iki karşı örnekle açar. 25 °C’de suyun buharlaşması için yaklaşık 44 kJ/mol, H₂’nin H atomlarına ayrışması için 436 kJ/mol gösterilir. İki çubuk da işareti aşar. Suyun molekül içi bağları korunur, H₂’nin H–H bağı ayrışmada kopar. Enerjiler NIST standart oluşum entalpilerinden hesaplandı. [Su](https://webbook.nist.gov/cgi/cbook.cgi?Name=water&cTC=on&cTG=on) · [H atomu](https://webbook.nist.gov/cgi/cbook.cgi?ID=C12385136&Mask=1)

Şema, üç sütunlu tablo ve çözümlü örnek dersle ayrı Kopya Kağıdı’nda klavyeyle çevrimdışı açıldı.

## Değişim örneklerinde kimlik kanıtı

0.521.0 adayı, MEBİ fiziksel 44, basılı 42. sayfadaki 29 örneği üç tabloda açar. On iki fiziksel değişimde korunan tür, on beş kimyasal örnekte oluşan tür açıklanır. Metalin iletimi ve gökkuşağı, gözlenen fiziksel özellik olarak ayrıca okunur. Karışım oluşturan alaşım ile yeni intermetalik bileşik üreten süreç aynı yargıya bağlanmaz.

Çözümlü örnekte sütten yoğurt oluşurken laktik asit meydana geldiği, tarif edilen ayran adımında ise suyla seyreltme yapıldığı karşılaştırılır. Ders ve ayrı Kopya Kağıdı 320 pikselde çevrimdışı açıldı. Önceki değişim tablosu ve çizimi korundu.

## Havadan azot ve oksijeni ayırmada kaynama sınırları

0.522.0 adayı MEBİ fiziksel 47, basılı 45. sayfadaki kuru havayı %78 azot, %21 oksijen ve %1 diğer gazlar tablosuyla gösterir. Normal basınçtaki yaklaşık −195,8 ve −183 °C işaretleri ayrı saf maddelere aittir. Sürgüyle sıcaklığı değiştirince −190 °C’de saf azot gaz, saf oksijen sıvı görünür. Hava karışımı ısınırken buharın azotça, soğurken ilk sıvının oksijence zenginleşme eğilimi ayrı adımlarda okunur. [NIST azot](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7727379&Mask=4) · [NIST oksijen](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7782447&Mask=4)

Sıvı azot için kullanılan bir Dewar kabının gerçek fotoğrafı derste ve Kopya Kağıdı’nda çevrimdışı büyütülebilir. MikeRun’un CC BY-SA 4.0 fotoğrafı, kadraj korunarak 600 × 400 WebP biçiminde paketlendi. Fotoğraftaki kırağı gözlenebilir. Azotun kaynama noktası ayrı veriden gelir. [Wikimedia Commons kaynak sürümü](https://commons.wikimedia.org/w/index.php?title=File:Filling-of-dewar-container-with-liquid-nitrogen.jpg&oldid=1252761847) · [Lisans](https://creativecommons.org/licenses/by-sa/4.0/)

Klavye, dar ekran, çevrimdışı görüntü ve fotoğraf odak dönüşü iki okuyucuda sınandı. Önceki bağ enerjisi çizimi ait olduğu ders bölümünün adıyla eşleştirildi.

## Dört hâlde taneciklerin hareketi

0.523.0 adayı MEBİ fiziksel 45, basılı 43. sayfanın tanecik çizimlerini ve dört hâl tablosunu aynı modelde açar. Katıda parçacıklar konumlarının çevresinde titreşir. Sıvıda yakın komşular yer değiştirir. Gaz kabın hacmine yayılır. Plazma örneğinde 12 argon çekirdeğinden dördü iyonlaşmış gösterilir. 8 nötr Ar, 4 Ar⁺ ve 4 e⁻ toplamda yüksüzdür. Lav ve magma sırf sıcak oldukları için plazma sayılmaz.

Model zamanı klavyeyle değiştirilebilir. Azaltılmış hareket tercihinde otomatik oynatma kapalıdır. Artı ve eksi işaretleri her adımda ayrı okunabilir. Ders ve Kopya Kağıdı’nda çevrimdışı akış ve önceki Dewar görseli tekrar sınandı.

## Dört sanayi örneğinde hâl değişimi

0.524.0 adayı MEBİ fiziksel 46, basılı 44. sayfadaki dört uygulamayı tek seçilebilir şemada açar. LPG ve LNG örneklerinde sıvılaşma, itici maddede genleşme, soğutucuda enerji alarak buharlaşma gösterilir. Sıvılaştırılmış itici örneğinin başlangıcında sıvı ve buhar birlikte çizilir. Sıkıştırılmış gazla çalışan ürünlerin de bulunduğu açıklanır.

Dört satırlı tablo süreci ve amacı ayrı tutar. LPG’nin propan ve bütan ağırlıklı, LNG’nin metanca zengin karışım olduğu çözümlü örnekte karşılaştırılır. Dört şekil ve önceki tanecik modeli ders ile Kopya Kağıdı’nda 320 piksel ve çevrimdışı sınandı.

## Dört kristal türüne gerçek örnekler

0.525.0 adayı MEBİ fiziksel 48, basılı 46. sayfadaki dört sınıfı gerçek örneklerle karşılaştırır. Halit iyonik, elmas kovalent ağ, sakkaroz moleküler, altın metalik kristal örneğidir. Kaya tuzu ve küp şekerin köşeli görünmesi aynı tür kristal oldukları anlamına gelmez. Çözümlü örnek dış biçimi ve tanecik düzeyindeki kanıtı ayrı adımlarda ele alır.

Fotoğraflar kadrajları korunarak 560 piksel genişliğe ve WebP biçimine dönüştürüldü. Her fotoğrafın yazarı, özgün kaydı ve CC BY-SA 4.0 lisansı kendi bölümünde yer alır. Ders ve Kopya Kağıdı’nda dört görsel çevrimdışı açıldı. Büyütme, Escape ve odağın geri dönmesi klavyeyle sınandı. [Halit](https://commons.wikimedia.org/w/index.php?title=File:Halite-rock-salt-inowroclaw-poland.jpg&oldid=955511610) · [Elmas](https://commons.wikimedia.org/w/index.php?title=File:Assortment_of_diamonds.jpg&oldid=984477792) · [Şeker](https://commons.wikimedia.org/w/index.php?title=File:W%C3%BCrfelzucker_--_2018_--_3564.jpg&oldid=1308933354) · [Altın](https://commons.wikimedia.org/w/index.php?title=File:Gold_Nugget.jpg&oldid=1275107163)

## HCl, F₂, O₂ ve N₂’de ortak elektronlar

0.526.0 adayı MEBİ fiziksel 40, basılı 38. sayfada H ile Cl’nin ayrı noktalarından bağ oluşumuna geçer. HCl’de bir ortak çift ve Cl’de üç yalnız çift sayılır. F₂, O₂ ve N₂’nin bir, iki ve üç bağ çizgisi kendi elektron bütçesinden üretilir. F₂’de toplam 14, O₂’de 12, N₂’de 10 değerlik elektronu vardır.

Tablo bağ çifti sayısıyla elektronların hangi uca çekildiğini ayrı gösterir. Ders ve Kopya Kağıdı’nda çizimler klavyeyle çevrimdışı değiştirildi. O₂–peroksit karşılaştırması ve Maddenin Hâlleri’nin önceki üç çizimi aynı tarayıcı çalışmasında yeniden sınandı. Üç hâl çizimi standart figür kaydında kendi bölüm ve çözüm başlıklarına bağlıdır.

## Su ve BH₃’te bağ yönlerinin toplamı

0.527.0 adayı MEBİ fiziksel 40, basılı 38. sayfadaki iki geometriyi yeniden çizer. H₂O’da yaklaşık 104,5° bağ açısı ve iki yalnız çift, ideal tek BH₃’te ise 120° arayla üç bağ gösterilir. Açısal suda net yön kalır. Düzlem üçgende üç eş katkı sıfırlanır. Çözümlü örnekte CH₃Cl, merkezde yalnız çift olmasa bile uçların eşdeğer olmayabileceğini gösterir. [OpenStax](https://openstax.org/books/chemistry/pages/7-6-molecular-structure-and-polarity) · [NIST JANAF](https://janaf.nist.gov/pdf/JANAF-FourthEd-1998-Boron.pdf#page=55)

Bağ yönleri ve bileşke aynı trigonometrik modelden çizilir. Ders ve ayrı Kopya Kağıdı klavyeyle, çevrimdışı açıldı. Önceki HCl ve dört kovalent çizim tekrar sınandı.

## Suyun altı buhar basıncı ölçümü

0.528.0 adayı MEBİ fiziksel 50, basılı 48. sayfadaki 0–100 °C ölçümlerinin tamamını mevcut laboratuvarla aynı veri kaydına bağlar. Ders ve ayrı Kopya Kağıdı’nın semantik tablosunda altı satır okunur. Grafikte 0 ve 10 °C’deki 4,6 ve 9,2 mmHg dahil altı nokta işaretlenir. Kesikli çizgi okuma kılavuzudur.

Çözümlü örnek, 0–25 °C aralığındaki 19,2 mmHg artışı 25–50 °C aralığındaki 68,7 mmHg artışla karşılaştırır. Eş sıcaklık aralıkları, basıncın doğrusal artmadığını veriden gösterir. Önceki doygunluk örneklerinin sırası ve bölüm başlıkları korundu.

## Dış basınç ve kaynama eşiği

0.529.0 adayı MEBİ fiziksel 50, basılı 48. sayfadaki alt tablonun basınç örneklerini bağımsız olarak kontrol eder. 720, 700 ve 660 mmHg için kaynakta görünen 95, 85 ve 75 °C değerleri suyun doygunluk eğrisiyle uyuşmaz. NIST WebBook’ta yayımlanan Bridgeman–Aldrich verilerinin 344–373 K Antoine katsayılarıyla yaklaşık 98,5, 97,7 ve 96,1 °C hesaplandı. 760 mmHg için normal kaynama noktası yaklaşık 100 °C olarak ayrı gösterilir. Rakımdan tek başına kesin sıcaklık çıkarılmaz. [NIST WebBook](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=4#ANTOINE)

Çözümlü örnek 98 °C hedefiyle ısıtılan su için 700 ve 720 mmHg eşiklerini kıyaslar. Tablo ve adımlı grafik aynı değerleri kullanır. Saydam su ısıtıcısındaki gerçek fotoğraf, sıvının içinde oluşan kabarcıkları gösterir. Basınç ve sıcaklık fotoğraftan ölçülmez. Jakub T. Jankiewicz’in görseli kadraj korunarak 534 × 640 WebP biçiminde paketlendi. [Kaynak sürümü](https://commons.wikimedia.org/w/index.php?oldid=1300888545&title=File%3ABoiling_water_in_transparent_kettle.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

## Kapalı şişede iki yönlü geçiş

0.530.0 adayı MEBİ fiziksel 50, basılı 48. sayfadaki kapalı şişeleri üç eş süreli adımda yeniden çizer. Kapta toplam 14 temsili tanecik vardır. Buhar sayısı 0 → 4 → 6 → 6 ilerler. Son aralıkta iki yönde de dörder tanecik geçer. Buhar miktarı sabitken iki süreç sürer. Sayılar okların ve sıvı seviyesinin aynı modelden çizilmesi için seçildi.

Altı doygunluk ölçümü, kaynama tablosu, gerçek fotoğraf ve kapalı şişe çizimi uygulamanın ders görünümüne bağlandı. İlk arşiv rehberleri geçmiş sürümlerle bayt düzeyinde aynı kaldı.

## Termometre ölçümü ve sıcaklık indeksi

0.531.0 adayı MEBİ fiziksel 51, basılı 49. sayfadaki iki örneği MGM grafiğinin 35 °C satırıyla karşılaştırır. %5 nemde 32 °C, %50 nemde 41 °C indeks değeri görünür. Aynı dört veri hücresi, ölçümün 35 °C’de kaldığı yeni çizime ve semantik tabloya bağlandı. %40’ta 37 °C, %70’te 50 °C de okunabilir.

MGM’nin günlük tahmin yöntemi %40’ın altında indeksi hesaplamaz. Bu yüzden %5 örneği ders tablosundan bir okuma olarak açıklanır. Termometre değeri ve indeks adım adım örnekte ayrılır. [MGM yöntem açıklaması](https://mgm.gov.tr/genel/sss.aspx?s=hissedilensicaklik) · [MGM tablo kaynağı](https://mgm.gov.tr/FILES/genel/sss/199-sicaklik_nem.gif)

## Piston ve çift sıcaklık ölçeği

0.532.0 adayı MEBİ fiziksel 52, basılı 50. sayfadaki 2V → V karşılaştırmasını iki silindirle çizer. Her durumda aynı 12 temsili tanecik bulunur. Sürgü sağdaki gaz hacmini küçültür. Sıcaklık ve madde miktarı sabitken, yarı hacimde tanecik yoğunluğu ve ideal gaz basıncı ilk değerin iki katıdır.

Aynı sayfadaki Celsius ve Kelvin göstergeleri ortak yükseklikte hareket eder. 0 °C, 273,15 K’ye, 100 °C ise 373,15 K’ye karşılık gelir. Dört nicelik tablosu P, V, T ve n’yi aynı görsel bölümde birimleriyle açıklar. Molün tanımı ve basınç birimi dönüşümleri bağımsız kaynaklarla karşılaştırıldı. Ders ve ayrı Kopya Kağıdı 320 pikselde, klavyeyle çevrimdışı sınandı. [BIPM](https://www.bipm.org/en/si-base-units/mole) · [NIST SI](https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-5-units-outside-si)

## Isıtma ve soğutmada geçen süre

0.533.0 adayı MEBİ fiziksel 53–54, basılı 51–52. sayfalardaki iki sıcaklık–zaman grafiğini aynı 100 g saf su modeliyle üretir. İki yönde de zaman soldan sağa ilerler. Aynı enerji farklarından, sabit net güçle t = Q / P bağıntısı kullanılarak süre bulunur. Tablo beş bölgeyi olay adı ve süreyle gösterir. Kaynakta ikinci kez IV diye işaretlenen son ısıtma bölgesi grafikte V olarak okunur.

Net güç 100 W’den 200 W’ye çıktığında, soğutmadaki yoğuşma 2260 saniyeden 1130 saniyeye, donma 334 saniyeden 167 saniyeye iner. Yaklaşık 100 °C ve 0 °C eşikleri aynı kalır. Bu değerler sabit 1 atm ve kayıpsız, sabit net güç modeline aittir. Önceki enerji ekseni ayrı görselde erişilebilir. İki okuyucuda 320 pikselde, klavyeyle çevrimdışı sınandı.

## Gaz molekülü ve Brown hareketi

0.534.0 adayı MEBİ fiziksel 55, basılı 53. sayfadaki hareket terimini IUPAC tanımıyla karşılaştırır. Gaz molekülünün çarpışmalar arasındaki doğrusal kesitleri, akışkanda askıdaki daha büyük taneciğin eş süreli konumlarından ayrı okunur. Noktalar ve oklar şematik örnektir. İki durum aynı sürgüyle gezilir. [IUPAC Gold Book](https://goldbook.iupac.org/terms/view/B00748)

Çizim Plazma Sahnesinin Yük Sayacı bölümünde açılır. Kapalı şişe sayacı, Buhar Kabında İki Yön bölümünde. Düzeltilen basınç eğrisi, Zirvenin Kaynama Derecesi bölümünde. Üç bölüm aynı konu sırasından açıldı. Modelleri gezmek ilerleme veya puan üretmedi. Ders, ayrı Kopya Kağıdı, hikâye yolları ve önceki buhar dengesi akışı çevrimdışı sınandı.

## Tüm su ve tatlı su paydaları

0.535.0 adayı MEBİ fiziksel 56, basılı 54. sayfanın yaklaşık tuzlu ve tatlı su oranlarını USGS hacim dağılımıyla karşılaştırır. İlk çubuk, tüm suyun yaklaşık %97,5’inin tuzlu ve %2,5’inin tatlı olduğunu gösterir. İkinci çubuk yalnız tatlı suyu yüzde 100 alır ve %68,7 buz ve kalıcı kar, %30,1 tatlı yer altı suyu, %1,2 yüzey ve diğer tatlı su şeklinde böler. Su hacmi payı ile Dünya yüzey alanı payı ayrı niceliklerdir. [USGS dağılım şeması](https://www.usgs.gov/media/images/distribution-water-and-above-earth)

Çözümlü örnek 1000 birimlik temsili toplamı önce 25 birim tatlı suya, sonra yaklaşık 17,18 birim buz ve kara indirger. İki görsel ve tablo aynı veriden gelir. Ders, ayrı Kopya Kağıdı ve önceki gaz hareketi sahneleri çevrimdışı sınandı.

## Su kaynağını koruma ve kaçak hacmi

0.536.0 adayı MEBİ fiziksel 56, basılı 54. sayfadaki on önlemi suyun miktarı ve kalitesiyle ilişkilendirir. Kaçak onarımı veya daha kısa açık kalma süresi tüketimi azaltır. Kirletici önleme ve uygun arıtım kaliteyi etkiler. Yeniden kullanımda hedef kullanımın kalite koşulu aranır. Dünya Su Günü, BM Genel Kurulu’nun 1992 kararıyla 22 Mart olarak belirlenmiştir. İlk kutlama 1993’tür. [BM kararı A/RES/47/193](https://digitallibrary.un.org/record/159180)

Varsayımsal ve sabit 50 mL/dk kaçak debisi bir günde 72 L kayıp verir. Öğrenci debiyi sıfıra ve 100 mL/dk’ya alıp aynı hesaptan 0 ve 144 L/gün sonuçlarını görür. Grafik, çözümlü örnek ve on satırlı tablo ders, ayrı Kopya Kağıdı ve Musluğun Su Bütçesi bölümünde 320 pikselde çevrimdışı sınandı.

## Suyun sertlik aralıkları

0.537.0 adayı MEBİ fiziksel 57, basılı 55. sayfadaki Ca²⁺ ve Mg²⁺ etkisini USGS’nin CaCO₃ eşdeğeri sınıflandırmasına bağlar. Sabun tortusu, yüzeyde kireç ve çözünmüş iyon ölçümü ayrı gözlemlerdir. Sürgüde 60 mg/L yumuşak grubun son değeri, 61 mg/L orta sert grubun ilk tam sayı değeridir. Sınıf, suyun kullanım amacına uygunluğu için tek başına yeterli ölçüm değildir. [USGS su sertliği](https://www.usgs.gov/water-science-school/science/hardness-water)

Örnekte 80 ve 120 mg/L ölçümleri aynı sınıfta kalır. Sayısal karşılaştırmada 120 mg/L daha serttir. Dört satır, sınır geçişi ve önceki kaçak hesabı iki okuyucuda 320 pikselde, klavyeyle çevrimdışı sınandı.

## Asit birikiminin üç yolu

0.538.0 adayı MEBİ fiziksel 58, basılı 56. sayfadaki şemayı üç adımda açar. Kükürt dioksit ve azot oksitler atmosferde farklı tepkimelerle sülfürik asit ve nitrik asit içeren bileşiklere yol açabilir. Bulut ve yağışla taşınan ıslak birikim ile gaz veya parçacıkların yüzeye ulaştığı kuru birikim ayrı gösterilir. Normal yağmurun yaklaşık pH 5,6 değeri çözünmüş karbon dioksit ve karbonik asitle açıklanır. [EPA asit birikimi](https://www.epa.gov/acidrain/what-acid-rain)

Çözümlü örnekte bir tesisin kükürt dioksit salımı düşüyor ve azot oksit salımı sürüyor. Öğrenci şemadan açık kalan yolu ayırır. Üç adımlı çizim, tablo ve önceki su sertliği modeli 320 pikselde, klavyeyle ve çevrimdışı sınandı. Sıradaki fiziksel 59, basılı 57. sayfada su ve toprak kirleticilerinin taşınma yolları var.

## Su ve toprakta altı taşınma yolu

0.539.0 adayı MEBİ fiziksel 59, basılı 57. sayfanın altı kirletici grubunu taşınma yolu ve ulaştığı ortamla ilişkilendirir. Çizim ve HTML tablo ortak veri kullanır. Plastik parça, fosfat girdisi, atık yağ, metal iyonu, atık pil ve tesis atığı sırayla seçilir. Fosfat girdisi ve oksijen ilişkisi ayrı göl modeline bağlıdır. Pillerin içeriği ve toplama yolu türüne göre değerlendirilir. [EPA besin kirliliği kaynakları](https://www.epa.gov/nutrientpollution/sources-and-solutions) · [EPA atık piller](https://www.epa.gov/recycle/used-household-batteries)

Çözümlü örnek, ızgarada tutulan plastik parçayı aynı ızgaradan geçebilen çözünmüş fosfattan ayırır. Altı görsel adım ve tablo ders ile ayrı Kopya Kağıdı’nda 320 pikselde, klavyeyle ve çevrimdışı sınandı. Fiziksel 59’daki atmosferin işlevleri ve fiziksel 60, basılı 58. sayfadaki önleme seçenekleri sıradaki pakette ele alınır.

## Atık oluşmadan önce ve arıtmadan sonra

0.540.0 adayı MEBİ fiziksel 60, basılı 58. sayfanın yedi önlemini amaç ve uygulama yeriyle tabloya alır. Üretim girdisini veya süreci değiştirerek daha az atık oluşturmak, güvenli ayırma ve arıtmadan önce gelir. Örnekte gelen 20 ve 12 birimlik iki yük, aynı %50 arıtma sonucunda 10 ve 6 birim bırakır. İki çubuk aynı ölçek ve hesapla çizilir. Model ders, ayrı Kopya Kağıdı ve Gölün Oksijen Nöbeti bölümünde 320 pikselde, klavyeyle çevrimdışı sınandı. [EPA atık yönetimi sırası](https://www.epa.gov/smm/sustainable-materials-management-non-hazardous-materials-and-waste-management-hierarchy)

Fiziksel 59–60’ın atmosfer maddelerinde sesin havada iletimi, fotosentez, solunum, morötesi ve kızılötesi ışınım ayrılır. Yere yakın ozon örneğinde NOₓ ile uçucu organik bileşikler ve güneş ışığı birlikte ele alınır. Kükürt dioksit salımı ile ışığı saçan sülfat parçacığı farklı aşamalardır. Kaynaktaki bağlamsız CO₂ derişim eşikleri sağlık ölçütü olarak aktarılmadı. Sıradaki fiziksel 61–62, basılı 59–60. sayfalarda kap sınırı ve eşitlenen element değişir. [EPA yer seviyesi ozonu](https://www.epa.gov/ground-level-ozone-pollution/ground-level-ozone-basics) · [NASA aerosol](https://earthobservatory.nasa.gov/features/Aerosols)

## Kap sınırı ve sabitlenen element

0.541.0 adayı MEBİ fiziksel 61, basılı 59. sayfanın üç tartımını aynı madde hesabıyla gösterir. Kapalı düzende içerik 135 g kalır. Açık düzende kalayın katı kütlesi 119 g’dan 135 g’a çıkar. Karbon örneğinde, bütünüyle yanmanın ardından gaz kaptan ayrılır ve kalan katı sıfırdır. Oklar giren 32 g oksijen ve çıkan 44 g karbon dioksidi gösterir. Çözümlü örnek, 2,4 + 3 g başlangıçtan kapta kalan 1,2 g’ı çıkarıp 4,2 g gazı bulur.

Fiziksel 62, basılı 60. sayfada bölme sırası CO / CO₂ kalır. Karbon sabitken oksijen kütleleri 16 g ve 32 g, oksijen sabitken karbon kütleleri 24 g ve 12 g’dır. Şekil ve tablo bu değerlerden üretilir. Aynı basit formül örneğindeki C ve H sayımından bağ çizgileri çıkarıldı. İki model ders, ayrı Kopya Kağıdı ve ilgili Aion hikâyelerinde 320 pikselde, klavyeyle çevrimdışı sınandı. Sırada fiziksel 63–65’in mol tanımı, gümüş örneği ve gaz koşulları var.

## Mol sayımı ve gümüş ölçümü

0.542.0 adayı MEBİ fiziksel 63 ve 65, basılı 61 ve 63. sayfalardaki mol dönüşümlerini güncel SI ile ilişkilendirir. Bir mol tam olarak 6,02214076 × 10²³ varlıktır. 12 g karbon-12 bağı eski tanımın dayanağıdır. Fiziksel 63’te ilk kütle satırında basılan pozitif üs yerine bir karbon-12 atomunun gram kütlesi yaklaşık 1,99 × 10⁻²³ olarak gösterilir. 36 g su önce 2 mol suya çevrilir. Bu değerden bir kol 2 Nₐ molekülü, diğer kol 4 mol H atomunu verir. [BIPM mol tanımı](https://www.bipm.org/en/si-base-units/mole)

Sembol tablosu n, m, V, N, M, Vₘ ve Nₐ’yı nicelikleriyle verir. İdeal gazda 1 atm’de 0 °C için yaklaşık 22,4 L/mol, 25 °C için 24,5 L/mol kullanılır. İki sıcaklık aynı mol sürgüsüyle karşılaştırılır. Mol miktarı 3 olduğunda grafikte 67,2 L ve 73,5 L görünür.

Fiziksel 64, basılı 62. sayfadaki 106,90509 değeri CIAAW’ye göre ¹⁰⁷Ag’nin tek atom kütlesidir. Aynı doğruda ¹⁰⁹Ag için yaklaşık 108,904756 u, doğal örnek ortalaması için yaklaşık 107,8682 u gösterilir. Nötron örneği, tam sayılı 107 kütle numarasından 47’yi çıkarır. Model ders, ayrı Kopya Kağıdı ve İzotop Kefelerinin Oylaması bölümünde çevrimdışı sınandı. Sırada fiziksel 66–69’un denklem gösterimi ve tepkime türleri var. [CIAAW gümüş](https://ciaaw.org/silver.htm)

## Denklemde faz ve proton aktarımı

0.543.0 adayı MEBİ fiziksel 66–67, basılı 64–65. sayfalardaki denklem gösterimini altı satırda açıklar. Yön, koşul, katsayı ve formül birbirinden ayrılır. Her iki çizimde de C, H ve O sayıları aynıdır. Üründeki su (g) yerine (s) olduğunda gaz hesabına yalnız CO₂ girer. Çözümlü örnek ve Atom Deposunun Mühürleri etkinliği bu ayrımı kullanır.

Fiziksel 68–69, basılı 66–67. sayfalardaki genel tepkime sınıfları mevcut ölçüt tablosuyla karşılaştırıldı. Yeni proton aktarımı çiziminde sulu örnek H₃O⁺ + OH⁻ → 2 H₂O biçiminde açılır. İkinci örnekte HCl’den NH₃’e proton geçer ve NH₄Cl oluşur. İki model ders ve ayrı Kopya Kağıdı’nda 320 pikselde, klavyeyle çevrimdışı sınandı. Sıradaki fiziksel 70–72, basılı 68–70. sayfalarda basit, molekül ve yapı formülleri ile yüzde verim yer alır.

## Yapı formülü ve ayırt edilemeyen verim

0.544.0 adayı MEBİ fiziksel 70–71, basılı 68–69. sayfalardaki üç formül gösterimini AYT Basit ve Molekül Formül dersinde açar. Eten için CH₂ en sade oran, C₂H₄ atom sayımı, H₂C=CH₂ bağ düzenidir. Yapı adımında karbonlar arasında iki paralel çizgi, dört hidrojen için dört tek bağ görülür. Basit Formülün Küçük Fişi’nde aynı çizim açılır. Formül, sınırlayıcı giren, tepkimeli karışım ve verim konuları kendi ders bağlantılarını kullanır.

Fiziksel 72, basılı 70. sayfanın yedi etkeni verim dersinde kontrol noktalarına dönüşür. İki örnekte kuramsal ürün 100 g ve ayrılan ürün 70 g’dır. Oluşan ürünün 70 g veya 100 g olması aradaki mekanizmayı değiştirir. Son verim ikisinde de %70’tir. Ders, ayrı Kopya Kağıdı ve Fırının Verim Fişi’nde aynı model klavyeyle çevrimdışı sınandı. Sırada fiziksel 73–75, basılı 71–73. sayfalarda çözelti, kolloid ve hareketli iyonlar var.

## Karışımda faz, tanecik ve yük

0.545.0 adayı MEBİ fiziksel 73–74, basılı 71–72. sayfalardaki sınıflandırmayı iki tabloda verir. Element, bileşik ve karışım bileşime göre tanımlanır. Tuzlu su, seyreltik süt ve çamurlu su ise tanecik ölçeği ve gözlemle karşılaştırılır. Tyndall çizimi ışık saçılmasıyla, tablo geniş boyut aralıkları ve çökelme davranışıyla birlikte okunur.

Fiziksel 75, basılı 73. sayfadaki iletkenlik örnekleri altı çözünen birimi üzerinden gösterilir. Şeker moleküler dağılır ve ek iyon oluşturmaz. NaCl modelinde altı Na⁺ ve altı Cl⁻ bulunur. Zayıf asit örneğinde dört HF molekülü kalır, iki H₃O⁺ ve iki F⁻ oluşur. Zayıf örneğin oranı temsili çizim sayısıdır. Elektronla iletkenlik, sulu iyon taşıyıcılarından ayrı satırda açıklanır. Anlatım, ayrı Kopya Kağıdı ve Korsan Süspansiyon’un Lambası 320 pikselde klavyeyle çevrimdışı sınandı.

## Eşit kütlede derişim ve hâl eşikleri

0.546.0 adayı MEBİ fiziksel 76, basılı 74. sayfanın üç kap çizimini üç eşit çözelti kütlesiyle yeniden kurar. 120 g içinde 6, 12 ve 18 g çözünen sırasıyla %5, %10 ve %15 verir. İkinci kap ilkine göre derişik ve sonuncusuna göre seyreltiktir. Üç adımın hesabı, tablo ve Tuz Kulesinin Yüzde Defteri aynı veriyi kullanır.

Fiziksel 77, basılı 75. sayfadaki iletkenlik değerleri kaynak tablosunun örnekleri olarak verilir. Sıcaklığa bağlı ölçümden su türüne ait sabit bir sayı çıkarılmaz. Aynı sayfanın tuzlu ve saf su grafiği, 1 atm’de ilk kaynamayı ve ilk donmayı ayrı açar. Saf su için yaklaşık 100 °C ve 0 °C işaretlenir. Tuzlu su eğrileri nitel ve şematiktir. Damıtma Kulesinin Seçimi’nde iki yön de gösterilir. [EPA iletkenlik kaynağı](https://archive.epa.gov/water/archive/web/html/vms59.html)

Fiziksel 78, basılı 76. sayfadaki beş ısıtma bölgesi, sıcaklık ve bulunabilen fazlarla ayrı tabloda açılır. Çalışma, önceki gerçek zaman grafiğini ve altı kap örneğini de korur. Yeni tablolar ve şekiller ders, ayrı Kopya Kağıdı ve ilgili hikâyelerde klavyeyle çevrimdışı sınandı. Sıradaki fiziksel 79–81, basılı 77–79. sayfalarda ayırma ve saf metallerin erime sıcaklıkları var.

## Süzgeç, zar ve erime eşikleri

0.547.0 adayı MEBİ fiziksel 79–80, basılı 77–78. sayfalardaki ayırma yöntemlerini özellik ve başlangıç koşuluyla eşler. Süzme ve seçici zar çizimleri, küçük taneciklerin iki taraftaki sayısını gösterir. Örnek, kum ayrıldıktan sonra çözünmüş tuzun süzüntüde kaldığını, suyu ayrıca toplamak için basit damıtma gerektiğini açıklar. Flotasyonda yoğunluğun yanında taneciklerin kabarcıklara tutunması ele alınır.

Fiziksel 81, basılı 79. sayfadaki beş saf metalin erime değerleri RSC verileriyle aynı °C ekseninde karşılaştırılır. Kaynak tablodaki eski ve yuvarlanmış sayılar ayrı sütunda kalır. Süzme ve zar modeli ile beş erime eşiği, ders ve ayrı Kopya Kağıdı’nda 320 pikselde, klavyeyle ve çevrimdışı sınandı. Sırada fiziksel 82–83, basılı 80–81. sayfalarda göstergeler, nötralleşme ve metal sınıfları var. [RSC cıva](https://periodic-table.rsc.org/element/80/mercury) · [Galyum](https://periodic-table.rsc.org/element/31/gallium) · [Çinko](https://periodic-table.rsc.org/element/30/zinc) · [Altın](https://periodic-table.rsc.org/element/79/gold) · [Tungsten](https://periodic-table.rsc.org/element/74/tungsten)

## Gösterge rengi ve metal sınıfı

0.548.0 adayı MEBİ fiziksel 82, basılı 80. sayfadaki iki gösterge tablosunu ve dokuz günlük pH örneğini derse ve Kopya Kağıdı’na bağlar. Kimyasal göstergede pH değiştikçe temsili renk ve renk adı birlikte güncellenir. Bitkisel örneklerde siyah üzüm, kuşburnu ve çayın iki rengi karşılaştırılır. Yaklaşık geçiş aralıkları ve numuneye bağlı değişimler ayrıca yazılır. Çok bazik bölgede fenolftalein renginin zamanla solabileceği belirtilir. [OpenStax, asit-baz titrasyonları](https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations) · [Renk solması üzerine deneysel çalışma](https://www.jstage.jst.go.jp/article/analsci1985/12/6/12_6_927/_article)

Fiziksel 83, basılı 81. sayfadaki dört metal sınıfı, seçilebilir metal tablosuyla birlikte okunur. Nötralleşme karşılığı mevcut derste hidronyum ve hidroksit denklemi, seyirci iyonlar ve eşdeğerlik koşulu üzerinden korunur. 320 piksel ve çevrimdışı klavye testlerinde iki gösterge çizimi, üç bitkisel renk çifti, pH uçları ve Cu/Al seçimi doğrulandı. İlk çizim testinde uç değer etiketi komşu metne değiyordu. Üst boşluk artırıldı ve aynı test iki okuyucuda geçti. Sırada fiziksel 84–86, basılı 82–84 var.

## Asit birikimi ve yaygın tuzlar

0.549.0 adayı MEBİ fiziksel 84, basılı 82. sayfadaki günlük örnekleri bir tabloda karşılaştırır. Yağışla ve kuru birikim modeli yeniden kullanılır. Taş eser, toprak, orman, göl ve akarsuda değişen temas yolu etkileşimli olarak gösterilir. İki havzanın tamponlama farkı ders örneğinde, dört temas yolu Kireç Arşivinin Üç Kimliği hikâyesinde çalışılır. [EPA, asit yağmurunun etkileri](https://www.epa.gov/acidrain/effects-acid-rain) · [MedlinePlus, folat ve folik asit](https://medlineplus.gov/ency/article/002408.htm)

Fiziksel 85–86, basılı 83–84. sayfalardaki ürün güvenliği, saklama, kullanım, ayrı tutma ve atık adımlarıyla işlenir. Tuz çiziminde üç pozitif ve üç negatif iyon korunur. Kristal, eriyik ve çözelti seçildiğinde yük taşıyıcılarının hareketi değişir. NaCl, CaCO₃, NaHCO₃, Na₂CO₃ ve NH₄Cl için formül, ad, çözeltideki davranış ve kullanım aynı tabloda gösterilir. Çizimler 320 pikselde, klavyeyle, çevrimdışı ve kayıt değişimi denetimiyle sınandı. [CDC, çamaşır suyu ve temizlik ürünleri güvenliği](https://www.cdc.gov/hygiene/about/cleaning-and-disinfecting-with-bleach.html)

## Sabun, deterjan ve yağ damlası

0.550.0 adayı MEBİ fiziksel 87, basılı 85. sayfadaki üç fotoğrafın gözlem işlevini lisansı doğrulanmış gerçek örneklerle karşılar. Elle yıkamadaki köpük ve su, deterjanın görünen parçacıkları ve iki katı sabun kalıbı ayrı bölümde açılır. Fotoğraflar kadraj korunarak en çok 620 piksel WebP’ye dönüştürüldü. Yazar ve lisans bilgisi fotoğrafın yanında gösterilir. [Amanda Mills, CDC PHIL](https://wwwn.cdc.gov/phil/details.aspx?pid=13532) · [Lebacno, CC BY-SA 3.0](https://commons.wikimedia.org/w/index.php?title=File:Plastic_spoon_n_Laundry_detergent_n_Washing_powder_in_white.jpg&oldid=1177894210) · [DimiTalen, CC0 1.0](https://commons.wikimedia.org/w/index.php?title=File:Bars_of_pure_Marseille_and_Aleppo_soap%2C_2024.jpg&oldid=1132872874)

Yağ damlası çizimi yüzeydeki kirden durulamaya üç adımı ve baş-kuyruk yönlerini gösterir. Karşılaştırma tablosu baş grubu, hammadde, sert su, bileşim ve çevre koşullarını ayırır. Üç fotoğrafın açılması, klavyeyle büyütme ve kapatma, lisans etiketleri ve tanecik çizimi 320 pikselde her iki okuyucuda çevrimdışı doğrulandı. Önceki kristal ve Dewar fotoğraf akışları aynı sürümde tekrar sınandı.

## Kişisel bakımda ambalaj ve etiket

0.551.0 adayı MEBİ fiziksel 88, basılı 86. sayfadaki beş ürün örneğinin tanıma işlevi için özgün çizimler kullanır. Pompalı sıvı sabun, şampuan, diş macunu ve fırça, etiketli çamaşır suyu ve katı hipoklorit örneği ayrı açılır. Ambalaj biçimi çizimde, bileşen ve işlev örnekleri etiket bölümünde okunur. Çözümlü örnekte aynı görünümlü iki diş macununun içerik kanıtı karşılaştırılır. [ADA, diş macunu ve florür](https://www.ada.org/resources/ada-library/oral-health-topics/toothpastes) · [CDC, el temizliği](https://www.cdc.gov/clean-hands/about/index.html) · [CDC, temizlik ürünlerinin ayrı tutulması](https://www.cdc.gov/hygiene/about/cleaning-and-disinfecting-with-bleach.html)

Beş çizim, etiket bilgileri ve ürün tablosu ders ve Kopya Kağıdı’nda doğrulandı. Aynı etkinlik Yağlı Tabağın Kaçış Tüneli hikâyesine bağlıdır. Klavyeyle bütün ürünlere geçiş, dar ekran yerleşimi, çevrimdışı açılış ve öğrenme kaydının korunması sınandı.

## Polimer dizileri ve malzemelerin yolu

0.552.0 adayı MEBİ fiziksel 89, basılı 87. sayfadaki tek tür ve dönüşümlü zincirleri, aynı sayımla farklı diziliş gösteren bir blok örneğiyle karşılaştırır. Sekiz harfli üç çizim ile tablo aynı veriden üretilir. Dönüşümlü ve bloklu çizimlerin ikisinde de dört A ve dört B vardır. Çözümlü örnek ve Polimer Ustasının Tekrar Kalıbı aynı modeli açar. Etenin çift bağından polietilene geçiş çizimi kendi yerinde durur.

Fiziksel 89–90, basılı 87–88. sayfalardaki yedi ürün örneğinin tanıma işlevi özgün çizimle karşılanır. Eldiven, film, koruyucu giysi, şişe, tava, tabak ve pencere profili seçilir. Her çizim bir malzeme ve kullanım örneğiyle açılır. Fiziksel 91, basılı 89. sayfadaki geri dönüşüm işareti, toplama, ayırma ve yeniden işleme basamaklarıyla açıklanır. Tarihi ve yöntemi verilmeyen miktar güncel istatistik olarak aktarılmaz. Ders, Kopya Kağıdı ve hikâye klavyeyle, 320 pikselde ve çevrimdışı sınandı. [EPA, geri dönüşüm basamakları](https://www.epa.gov/recycle/recycling-basics-and-benefits)

## Kozmetik etiketi ve ilaç biçimi

0.553.0 adayı MEBİ fiziksel 92, basılı 90. sayfadaki kozmetik ve ilaç görsellerinin tanıma işlevini özgün çizimlerle karşılar. Kozmetik örneğinde koruyucu, renk verici, koku bileşeni ve formül yardımcısının görevleri ayrı gösterilir. Bir risk değerlendirmesinde bileşen kimliği, maruziyet ve kullanım koşulu gerekir. [FDA, kozmetikte ftalatlar](https://www.fda.gov/cosmetics/cosmetic-ingredients/phthalates-cosmetics)

Tablet ve kapsül, şurup, merhem ve enjektabl ürünlerin biçim örnekleri dört adımda açılır. Ürün biçimi, etkin madde ve salım bilgisini okumak için bir başlangıçtır. Saklama ve kullanım bilgisi talimat tablosunda, görünüş ile içerik ayrımı çözümlü örnekte bulunur. Şekiller, etiketler ve tablolar her iki okuyucuda 320 pikselde, klavyeyle ve çevrimdışı doğrulandı. [FDA, tablet bölme koşulları](https://www.fda.gov/drugs/ensuring-safe-use-medicine/tablet-splitting)

## Gıda etiketi ve yağların bozunması

0.554.0 adayı MEBİ fiziksel 93, basılı 91. sayfadaki taze gıda ve hazır gıda görsellerini özgün çizimlerle yeniden kurar. Öğrenci görünüşü ve etiketten öğrenilen veriyi karşılaştırır. Dört katkı görevi ile pastörizasyon ve UHT, altı seçilebilir adımda ve tabloda ayrı okunur. Katı tereyağı ve sıvı zeytinyağı örneği hâl ve işleme yöntemini ayırır. Etiket modeli Kantin Etiketinin Gizli Paydası hikâyesine bağlıdır. [EFSA, gıda katkıları](https://www.efsa.europa.eu/en/topics/topic/food-additives)

Fiziksel 94, basılı 92. sayfadaki ısı etkisi örneği, saklama, aşırı ısıtma ve tekrar ısıtma koşullarına ayrılır. Çözümlü örnekte aynı yağ farklı ışık, hava ve sıcaklık koşullarında karşılaştırılır. Şekil ve metin, koşulları ve beklenen nitel etkiyi gösterir. Dört görsel ve çözüm, 320 pikselde, klavyeyle, çevrimdışı açılış ve değişmeyen ilerleme kaydıyla sınandı. Fiziksel 95 boş sayfa, 96 arka kapaktır. [Yenilebilir yağların oksidasyonu](https://doi.org/10.1016/j.fochx.2025.102541)

## Zanaat, ölçüm ve kimyanın dönemleri

0.555.0 adayı MEBİ fiziksel 11–12, basılı 9–10. sayfalardaki eski madde işleme örneklerini yedi bağlamda karşılaştırır. Şemada bir malzeme veya ürün örneğiyle ona uygulanan işlem ayrı gösterilir. Tablo amaç, araç, işlem, ürün ve sınanabilir açıklama için ayrı sorular verir. Kopp’un dört döneminin yaklaşık sınırları ayrı tabloda okunur. Lavoisier’nin 1789 tarihli çalışması sınırların kesin olmadığını örnekler. [Smithsonian Kimya Koleksiyonu](https://library.si.edu/digital-library/collection/heralds-of-science/chemistry)

Gözlem, ölçüm ve sınama şeması Simyacının Kapalı Terazisi hikâyesine de bağlıdır. Çözümlü örnekte iki tartımın kapsadığı maddelerden hangilerinin toplam kütle hesabına girdiği bulunur. Ders, Kopya Kağıdı ve hikâye 320 pikselde klavye ve çevrimdışı akışla sınandı. Üç tabloda satır sayıları, şekillerde etiketler ve ilerleme kaydının korunması doğrulandı. Bir sonraki aktarım fiziksel 12–13. sayfalardaki tarihsel portreleri, düşünür ve kanıt ilişkilerini ele alır.

## Kimya tarihinde yedi portre

0.556.0 adayı MEBİ fiziksel 12–13, basılı 10–11. sayfalardaki yedi portreyi açık lisanslı veya kamu malı koleksiyon eserleriyle karşılar. Her kişiye ait çizim, büst veya tablo yanında eserin türü ve dönemi yazılır. Sonradan üretilen tasvir, betimlediği kişiye ilişkin doğrudan bir dönem kaydı olarak kullanılmaz. [Aristo büstü, Palazzo Altemps](https://commons.wikimedia.org/w/index.php?title=File:Aristotle_Altemps_Inv8575.jpg&oldid=1264967394) · [Câbir, Wellcome Collection](https://wellcomecollection.org/works/tvpb4688) · [Râzî, Wellcome Collection](https://wellcomecollection.org/works/vv9w9wg4) · [Boyle, Science History Institute](https://digital.sciencehistory.org/works/3r074v879)

Ders ve Kopya Kağıdı’nda her portre düşünce, yöntem veya deney açıklamasıyla birlikte yer alır. Yedi dosyanın çevrimdışı özeti, kaynak ve lisans bağlantıları, büyütme ve klavye odağının geri dönmesi iki okuyucuda 320 pikselde doğrulandı. Yeni bölümlerle birlikte önceki tarih tablosu, örnekleri ve kütle ölçümü etkinliği tekrar sınandı. Sırada fiziksel 14–15. sayfalardaki disiplin, analiz, sektör ve meslek ilişkileri var.

## Aynı örnekte nitel ve nicel analiz

0.557.0 adayı MEBİ fiziksel 14, basılı 12. sayfadaki yedi disiplin için mevcut seçilebilir haritayı ve karşılaştırma tablosunu kullanır. Analitik kimyanın iki kolu ayrı şemada aynı örneği ele alır. Nitel sonuç kalsiyum iyonunun varlığını, nicel sonuç örnek derişimini 25 mg/L olarak gösterir. Şema Bileşim Dedektifinin İki Sorusu hikâyesine bağlıdır.

Önceki alev çizimi sodyum, bakır ve lityum için temadan bağımsız renk ve yazılı etiket gösterir. Renk tonu temsili verilir, sodyumun başka renkleri örtmesi açıklanır. İlk tarayıcı denetimi, alev çiziminin Kopya Kağıdı’nda bağlı olmadığını gösterdi. Bağ eklendikten sonra aynı üç renk, tablo ve klavye testi ders ve Kopya Kağıdı’nda geçti. Yeni şema hikâyede de çevrimdışı açıldı. [Royal Society of Chemistry, alev renkleri](https://edu.rsc.org/resources/flame-colours-a-demonstration/760.article)

## Altı sektör ve beş meslek

0.558.0 adayı MEBİ fiziksel 15, basılı 13. sayfadaki ilaç, petrokimya, boya, gübre, arıtım ve tekstil örneklerini altı özgün çizimle tanıtır. Her çizimin altında sektörde yapılan bir iş ve araştırılabilecek bir soru bulunur. Arıtım çizimi, giriş ve çıkış suyunu ve askıdaki parçacıkların bir kısmının tutulmasını gösterir. Çözümlü örnek aynı tesisteki nicel analiz ve süreç tasarımı görevlerini ayırır.

Beş meslek şemasında eczacı, kimyager, kimya öğretmeni, kimya mühendisi ve metalurji ve malzeme mühendisi ayrı seçilir. Örnek katkılar iki semantik tabloda da okunur. Ders ve Kopya Kağıdı, klavyeyle 320 pikselde ve çevrimdışı sınandı. Analiz ve alev çizimleri aynı sürümde tekrar denendi.

## Madde ağacı ve altının işaretleri

0.559.0 adayı MEBİ fiziksel 16, basılı 14. sayfadaki saf madde ve karışım ağacını dört seçilebilir örneğe bağlar. O₂, NaCl, tuzlu su ve su-yağ örneklerinin her biri için izlenen dal ile sınıflandırmanın nedeni birlikte görünür. Saf su örneğinde atom sayısı oranı 2:1, yaklaşık hidrojen ve oksijen kütlelerinin oranı 1:8 olarak adım adım hesaplanır. Moleküler bileşik ve iyonik örgü ayrımı tabloda korunur.

Fiziksel 17, basılı 15. sayfadaki altın işaretleri Güneş, noktalı çember ve çember içindeki G olarak sırayla çizilir. Güncel Au ayrı adımda gösterilir. Dalton’un 1808 tarihli dördüncü levhasındaki G işareti görüldü. Harf Etiketinin Kapısı hikâyesi güncel sembole bağlanır. İki şema, tablolar, klavye ve çevrimdışı akış 320 pikselde sınandı. [Dalton’un dördüncü levhası, Science History Institute](https://digital.sciencehistory.org/works/0c483k09s/viewer/zw12z592q) · [Berzelius’un gösterim önerisi](https://webserver.lemoyne.edu/~giunta/berzelius.html)

## Laboratuvarda güvenli çalışma sırası

0.560.0 adayı MEBİ fiziksel 18, basılı 16. sayfadaki güvenli çalışma tablosunu hazırlık, çalışma, beklenmedik durum ve deney sonrası olarak dört adımda açar. Okulun yönergesi, koruyucu donanım, etiket, cam alet kontrolü ve atık davranışı ilgili adımda yer alır. Çözümlü örnek, çatlak cam ile kimliği doğrulanmamış maddenin iki ayrı riskini ele alır. [ACS, lise laboratuvar güvenliği](https://institute.acs.org/acs-center/lab-safety/education-training/high-school-labs.html) · [NIOSH, lens ve koruyucu gözlük](https://www.cdc.gov/niosh/publications/numbered/2005-139.html)

Dört adım ders, Kopya Kağıdı ve Etiket Bekçisinin Tehlike İşareti hikâyesinde 320 pikselde, klavyeyle ve çevrimdışı açıldı. Çalışma kaydı değişmedi. Fiziksel 19–20. sayfalardaki işaret biçimleri ve tehlike sınıfları sonraki aktarımda ele alınır.

## Dokuz GHS işareti

0.561.0 adayı MEBİ fiziksel 19–20, basılı 17–18. sayfalardaki kimyasal uyarı görsellerini OSHA’nın kamu malı piktogramlarıyla karşılar. Öğrenci alev ve çember üzerindeki alevi ayrı açar, diğer işaretlerin içindeki biçimi ve temsil ettiği tehlikeyi okur. Ürünle ilgili belirli etki için etiket ve güvenlik bilgi formuna bakılır. Sucul çevre işareti bütün kimyasallara uygulanmaz. [OSHA piktogram dosyaları](https://www.osha.gov/hazcom/pictograms)

Dokuz yerel dosyada siyah işaret, kırmızı çerçeve ve beyaz zemin korundu. İki okuyucuda çevrimdışı dosya özeti, renkler, klavye adımları, kaynak bağlantısı ve semantik tablo doğrulandı. Fiziksel 19. sayfanın koruyucu donanım ve çalışma alanı uyarıları sonraki aktarımda ele alınır.

## Koruyucu donanım ve çalışma alanı işaretleri

0.562.0 adayı MEBİ fiziksel 19, basılı 17. sayfadaki okul güvenliği örneklerini dokuz özgün çizimle tanıtır. Eldiven, gözlük ve önlük alınacak önlemi gösterir. Toksik madde, kesici araç, sıcak yüzey, cam, yangın ve elektrik uyarıları çalışma alanındaki riski belirtir. Üç kanatlı iyonlaştırıcı radyasyon işareti ayrı örnek olarak okunur. Okuldaki gerçek levha ve yönergeye uyulur.

On çizim, başlıkları ve ilk davranışlarıyla birlikte ders ve Kopya Kağıdı’nda 320 pikselde klavyeyle, çevrimdışı sınandı. Dokuz resmî GHS görselinin dosyaları ve kaynak bağlantısı yeniden doğrulandı. Sırada fiziksel 21–22. sayfalardaki kimyasal tür, maruziyet ve çevre ilişkileri var.

## Kimyasal biçim ve maruziyet

0.563.0 adayı MEBİ fiziksel 21–22, basılı 19–20. sayfalardaki sağlık ve çevre ilişkilerini on üç kimyasal tür için iki tabloda karşılaştırır. Sodyum metali ile sodyum iyonu, klor gazı ile klorür ve karbon monoksit ile karbon dioksit ayrı ele alınır. Asit birikimi ve yer seviyesi ozonu, farklı koşullarla oluşan süreçlerdir. [EPA, asit birikimi](https://www.epa.gov/acidrain/what-acid-rain) · [Dünya Sağlık Örgütü, cıva türleri ve maruziyet](https://www.who.int/news-room/fact-sheets/detail/mercury-and-health)

Şemada besinden gelen sodyum iyonu, bitkinin magnezyum alımı, su ortamında metilcıvanın besin ağına girmesi ve karbon monoksitin hemoglobinle etkileşimi ayrı ayrı açılır. Çözümlü örnek 5 g saf tuzun yaklaşık 2 g sodyum içerdiğini formül kütlesinden bulur. Tablolar, şekil adımları ve çözüm 320 pikselde klavye ve çevrimdışı açılışla sınandı. [Dünya Sağlık Örgütü, tuz ve sodyum kütlesi](https://www.who.int/news-room/fact-sheets/detail/sodium-reduction)

## Laboratuvar araçlarını biçiminden tanı

0.564.0 adayı MEBİ fiziksel 23, basılı 21. sayfadaki araçları tanıma işini genişletir. Daha önce çizilmiş altı aracın yanında cam balon, kroze, spatül, ayırma hunisi, huni, sacayak, baget, ispirto ocağı, saat camı, termometre, deney tüpü ve havan ayrı seçilir. Şemalar görevi ve tanıma özelliğini gösterir. Malzeme ve ısıya dayanım ürünün türüne göre değerlendirilir.

Fiziksel 24, basılı 22. sayfadaki üç karşılaştırma yan yana çizilir. Cam balon ve joje boyun çizgisiyle, pipet ve mezür hacimle ilgili işlevleriyle, ayırma hunisi ve büret muslukları benzer olsa da amaçlarıyla ayırt edilir. On iki tekli şekil, üç çift ve iki tablo, ders ve Kopya Kağıdı’nda 320 pikselde klavye ve çevrimdışı açılışla sınandı.

## Rutherford deneyindeki izler

0.565.0 adayı MEBİ fiziksel 25–26, basılı 23–24. sayfalardaki atom modellerini mevcut karşılaştırma çizimleriyle ilişkilendirir. Rutherford çiziminde alfa taneciği He²⁺ olarak etiketlenir. Sekiz temsili izden beşi düz geçer, ikisi büyük açıyla sapar, biri geri döner. Sayaç çizilen izlerden hesaplanır ve gerçek deneydeki oranı belirtmez. Rutherford’un saçılma makalesi 1911 tarihlidir. [Rutherford, 1911](https://www.tandfonline.com/doi/full/10.1080/14786440508637080)

Ders ve ayrı Kopya Kağıdı’nda çizim, alternatif açıklama, klavye ile ilk ve son adım, sayaç ve kayıtların korunması 320 pikselde çevrimdışı doğrulandı. Laboratuvar araçlarının önceki çalışma akışı da geçti.

## İzotop grafiklerinde eksenleri oku

0.566.0 adayı MEBİ fiziksel 27–29, basılı 25–27. sayfalardaki çekirdek ilişkilerini beş grafik üzerinde karşılaştırır. Klor izotoplarının yatay ekseni değişir, proton sayıları aynı kalır. Sodyum ve magnezyum örneğinde nötron sayıları eşittir. Karbon-14 ve azot-14 için aynı kütle numarası, yatay eksen değiştiğinde farklı doğrultularla görünür. Çizimler ve nokta değerleri aynı veriden üretilir. [NIST, klor izotopları](https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl?ele=Cl)

Yük tablosu iki klor izotopunu ve klor-37’nin nötr hâlini karşılaştırır. Nötrlüğü proton ve elektron sayısının eşitliği belirler. İzotopların benzer kimyasal davranışına rağmen ölçülebilen izotop etkileri olabilir. Beş grafik ders, Kopya Kağıdı ve İzotop İkizlerinin Kimliği hikâyesinde, tablo ise iki okuyucuda 320 pikselde klavye ve çevrimdışı açılışla sınandı.

## Periyodik tabloda 118 element

0.567.0 adayı MEBİ fiziksel 30–33, basılı 28–31. sayfalardaki periyodik tablo, aile adları ve element yerleşimini işler. 118 atom numarası ve sembol NIH PubChem verisiyle karşılaştırıldı. 6. ve 7. periyodun ayrı yerleştirilen bölümleri ve kitaptaki Lu/Lr düzeni korundu. Sekiz aile ayrı seçilir. H birinci sütunda alkali metal örneği olmadan, Og ise 18. sütunda yer alır. Og’nin sütun konumu fiziksel hâlini kanıtlamaz. [NIH PubChem, periyodik tablo verisi](https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV) · [IUPAC periyodik tablo](https://iupac.org/what-we-do/periodic-table-of-elements/)

Tellür ve iyot iki ayrı ölçüte göre sıralanır. Bağıl atom ağırlığında iyot önce gelir. Modern tabloda Z değerleri 52 ve 53 olduğu için tellür önce gelir. Ders, Kopya Kağıdı ve Periyodik Tablonun Adres Kartı hikâyesinde 118 hücre ve aile seçimi, dar ekran klavye kaydırması ve çevrimdışı açılış sınandı. Tarihsel sıralama çizimi iki okuyucuda doğrulandı. [Royal Society of Chemistry, tablonun gelişimi](https://periodic-table.rsc.org/history/about) · [NIST, Moseley](https://www.nist.gov/news-events/news/2024/02/henry-moseley-and-periodic-table-elements)

## Periyodik eğilimlerin yönü ve sınırı

0.568.0 adayı MEBİ fiziksel 34–36, basılı 32–34. sayfalardaki sekiz yön şemasını seçilebilir çizime bağlar. Atom yarıçapı için Li–Na–K grubunda katman sayısı değişir. Mevcut Be–Mg–Ca karşılaştırması aynı çizimde açılır. Kaynaktaki üç ardışık iyonlaşma dizisi ortak kJ/mol ölçeğinde gösterilir. X, Y ve Z için belirgin sıçrama sırasıyla birinci, ikinci ve üçüncü elektrondan sonra görülür. Ölçülmemiş basamaklar boş kalır.

Üçüncü periyot örnekleri bazik Na₂O ve MgO, amfoter Al₂O₃, asidik SiO₂ ve P₄O₁₀ olarak karşılaştırılır. Oksitlerin suyla tepkime verme durumu ile asit–baz karakteri ayrı okunur. Eğilim, formül ve yükseltgenme basamağı dikkate alınarak kullanılır. [Royal Society of Chemistry, üçüncü periyot oksitleri](https://edu.rsc.org/download?ac=531990)

Yönler, formüller, iyonlaşma çubukları ve katman seçimi 320 pikselde klavye ve çevrimdışı akışla sınandı. Yeni iyonlaşma örneği, ayrı Kopya Kağıdı ve Aion’un İyonlaşmanın Büyük Basamağı hikâyesiyle birlikte açılır.

## Dar ekranda iki şeklin okunması

0.551.0 tarayıcı denetiminde asit birikimi şemasındaki temas ve etki etiketleri, hidrür grafiğinde ise iki grup etiketi birbirine değiyordu. 0.551.1 adayında asit birikimi adımları dikey dizildi. Grafikte grup etiketleri, ilgili son noktaya bağlanan kısa çizgilerle ayrıldı. Aynı yerleşim denetimi 320 ve 375 pikselde geçti. [GitHub tarayıcı raporu](https://github.com/kaansavukduran/yksmania/actions/runs/47045428728)

Lewis yapısı testinde çizimin görünürlük kontrolü ve ekran görüntüsü korundu. Yakalama, sayfa üzerindeki geçici koordinat yerine doğrudan çizim öğesini kullanır. Kaldırma kuvveti testi, on eski soru ile üç yeni sorudan oluşan bankayı 13 kart üzerinden doğrular. Dört ilgili öğrenci akışı ikişer kez çevrimdışı sınandı.
