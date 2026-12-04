# 2026 TTKB ile AYT Biyoloji eşlemesi

1 Aralık 2026. İnceleme başlangıcı forge/ttkb-enzyme-temperature-333, HEAD a30d663d0406db803a0a85f1b4cbb4ddfb5cfb6e. Kapsam docs/KONU_KAPSAMI.csv içindeki 75 AYT Biyoloji başlığı ve uygulamanın kayıtlı ders/kağıt verisidir.

Dayanak 581 fiziksel sayfalı 2026 TTKB YKS konu ve kazanımları. SHA-256 f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536. 215–226 arasındaki 12 fiziksel sayfa metin ve görüntü olarak açıldı. 215–220 11. sınıf, 221–225 12. sınıf, 226 bölüm ayırıcı. Basılı ve fiziksel numara eşleşiyor. TTKB konu/kazanım tablosu ile uygulamanın AYT etiketinin eşlemesi aşağıdadır. Bir resmî kazanım bağının bulunması, bütün alt maddelerin kapandığını veya konunun sınavda kesin sorulacağını göstermez. 2027 resmî listesi, özel Drive dosya revizyonları ve kanonik kapanışlar doğrulanmadı. [TTKB duyurusu](https://ttkb.meb.gov.tr/www/icerik_goruntule.php?DIL=tr&KNO=831) · [Resmî PDF](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=215)

## Gerçek uygulama bağları

75/75 ders ve Kopya Kağıdı kimliği Vite SSR ile studyGuide ve studyCheatSheet modüllerinden çözümlendi. 981 anlatım bölümü, 342 rehber örneği, 981 kağıt bölümü ve 340 kağıt örneği var. Rehber ve kağıt örneklerinin büyük bölümü ortak, iki sayı farklı içerik toplamı olarak toplanmaz. 327 rehber bölümüne kayıtlı bölüm figürü bağlı. Ayrı kağıt okuyucusunun bölüm gövdelerinde 3 açık figür bağı var ve bunlar iki konuya ait. Genel görsel laboratuvar, örnek adımı figürleri ve semantik tablolar bu sayılardan ayrı. Yerel yönlendirici ve veri bağları doğrulandı. Canlı host, tarayıcı akışı, çevrimdışı kayıt, kaynak PDF aktarımı ve yayın kabulü bundan çıkmaz.

Sayılarda sıra anlatım bölümü / rehberde çözümlü örnek / kağıt bölümü / kağıtta çözümlü örnek / anlatım bölüm figürü / kağıt bölüm figürüdür. Bağlantı normal ders ve kağıt rotasını açar. Düşük/bitmemiş bir görsel sayısı tek başına kaynak görselinin eksik olduğunu göstermez.

| Ders ve anlatım rotası | Kopya Kağıdı | TTKB fiziksel sayfa ve kazanım | Sayılar | İlk anlatım bölümü | İlk çözümlü örnek |
|---|---|---|---:|---|---|
| [ATP ve Metabolizma](https://kaansavukduran.github.io/yksmania/#/lesson?id=atp-metabolizma) | [detail-283](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-283) | s. 222 · 12.2.1.1(a–b) · ATP yapısı ve enerji dönüşümü | 8 / 4 / 8 / 2 / 3 / 2 | ATP’nin parçalarını say, besinle rolünü karıştırma | Fosfatı ve suyu say |
| [Genetik Çeşitlilik](https://kaansavukduran.github.io/yksmania/#/lesson?id=genetik-cesitlilik) | [detail-284](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-284) | s. 225 · 12.4.1.1(a) · Varyasyon bağı. Genetik çeşitliliğin tüm alt örnekleri bu tek maddeyle kapanmaz | 9 / 4 / 9 / 4 / 5 / 1 | Farklı görünmek aynı şeyi kanıtlamaz | Kromozom sayısı ile olası tür sayısı |
| [Sinir Sistemi Nöron ve Glialar](https://kaansavukduran.github.io/yksmania/#/lesson?id=sinir-sistemi-noron-ve-glialar) | [detail-285](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-285) | s. 215 · 11.1.1.1(a–b) · Sinir doku, uyarının iletilmesi. Nöronun yapıya göre türleri kapsam dışı | 8 / 4 / 8 / 4 / 4 / 0 | Uyarıdan yanıt yoluna bir bütün olarak bak | İki yerde miyelini kim yapar? |
| [Sinir Sistemi Aksiyon Potansiyeli](https://kaansavukduran.github.io/yksmania/#/lesson?id=sinir-sistemi-aksiyon-potansiyeli) | [detail-286](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-286) | s. 215 · 11.1.1.1(b) · Elektriksel ve kimyasal iletim. Gerilim eğrisi öğretim modeli | 8 / 4 / 8 / 4 / 1 / 0 | Gerilim, içeride kaç iyon bulunduğunun başka adı değildir | Negatif sayıda eşik nerede? |
| [Sinir Sistemi Ön Beyin](https://kaansavukduran.github.io/yksmania/#/lesson?id=sinir-sistemi-on-beyin) | [detail-287](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-287) | s. 215 · 11.1.1.1(c) · Ön beyin ve iki ana bölümün görevleri | 8 / 4 / 8 / 4 / 4 / 0 | Ön beyin bir tek kutu değildir | Göz mü, görsel yorum mu? |
| [Sinir Sistemi Orta ve Arka Beyin](https://kaansavukduran.github.io/yksmania/#/lesson?id=sinir-sistemi-orta-arka-beyin) | [detail-288](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-288) | s. 215 · 11.1.1.1(c) · Orta/arka beyin ve görevleri | 8 / 4 / 8 / 4 / 4 / 0 | İki sınıflandırma aynı parçaları aynı biçimde gruplayamaz | Beyin sapı mı, arka beyin mi? |
| [Sinir Sistemi Omurilik](https://kaansavukduran.github.io/yksmania/#/lesson?id=sinir-sistemi-omurilik) | [detail-289](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-289) | s. 215 · 11.1.1.1(c) · Omurilik, refleks yayı | 8 / 4 / 8 / 4 / 4 / 0 | Omurilik içindeki doku dağılımını oku | İki nöron mu, üç mü? |
| [Sinir Sistemi ÇSS ve Hastalıklar](https://kaansavukduran.github.io/yksmania/#/lesson?id=sinir-sistemi-css-hastaliklar) | [detail-290](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-290) | s. 215 · 11.1.1.1(ç–d), 11.1.1.3–4 · Çevresel ağ, somatik/otonom sistem ve sağlık. Sempatik/parasempatik ayrımı ortak kapsam dışı | 8 / 4 / 8 / 4 / 4 / 0 | ÇSS bir haberleşme ağıdır | Çift siniri say, nöronu değil |
| [Endokrin Sistem Hipotalamus](https://kaansavukduran.github.io/yksmania/#/lesson?id=endokrin-hipotalamus) | [detail-291](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-291) | s. 215 · 11.1.1.2(a,c) · Hipotalamus ve düzenleme | 10 / 4 / 10 / 4 / 4 / 0 | Hormon nedir, neden her hücre aynı yanıtı vermez? | Üretilmiş ama salınmamış |
| [Endokrin Sistem Hipofiz](https://kaansavukduran.github.io/yksmania/#/lesson?id=endokrin-hipofiz) | [detail-292](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-292) | s. 215 · 11.1.1.2(a,c) · Hipofiz hormonları ve düzenleme | 9 / 4 / 9 / 4 / 4 / 0 | Küçük bez, farklı kökenli iki bölüm | Üretim mi, atım mı? |
| [Endokrin Sistem Tiroit](https://kaansavukduran.github.io/yksmania/#/lesson?id=endokrin-tiroit) | [detail-293](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-293) | s. 215 · 11.1.1.2(a,ç) · Tiroit hormonları ve örnek geri bildirim | 10 / 4 / 10 / 4 / 5 / 0 | Boyundaki bezin iki farklı hormon yolu | Kısıtlı üretimde artan uyarı |
| [Endokrin Sistem Paratiroit](https://kaansavukduran.github.io/yksmania/#/lesson?id=endokrin-paratiroit) | [detail-294](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-294) | s. 215 · 11.1.1.2(a,c) · Paratiroit ve kalsiyum dengesi | 9 / 4 / 9 / 4 / 4 / 0 | Küçük bezler, yaşamsal iyon dengesi | İki mineral iki farklı yön |
| [Endokrin Sistem Böbrek Üstü Bezi](https://kaansavukduran.github.io/yksmania/#/lesson?id=endokrin-bobrek-ustu) | [detail-295](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-295) | s. 215 · 11.1.1.2(a,ç) · Böbrek üstü bezi ve görev örnekleri | 10 / 4 / 10 / 4 / 5 / 0 | Böbreğin üstünde ama böbrekle aynı organ değil | Üç denetim hattı |
| [Endokrin Sistem Pankreas](https://kaansavukduran.github.io/yksmania/#/lesson?id=endokrin-pankreas) | [detail-296](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-296) | s. 215 · 11.1.1.2(a,c) · Pankreas hormonları ve glikoz dengesi | 9 / 4 / 9 / 4 / 4 / 0 | Aynı organın iki farklı çıkışı | Kanal ve kan |
| [Endokrin Sistem Epifiz](https://kaansavukduran.github.io/yksmania/#/lesson?id=endokrin-epifiz) | [detail-297](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-297) | s. 215 · 11.1.1.2(a) · Endokrin bezler genel kazanımı altında epifiz | 9 / 4 / 9 / 4 / 5 / 0 | Epifiz bir ritim düğümüdür | Gece yarısını geç |
| [Duyu Organları Deri](https://kaansavukduran.github.io/yksmania/#/lesson?id=duyu-organlari-deri) | [detail-298](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-298) | s. 216 · 11.1.1.5(a–c), 11.1.1.7 · Dokunma duyusu, kısa epitel/bağ doku ve sağlık | 10 / 4 / 10 / 4 / 2 / 0 | Duyunun ilk adımı: uygun uyaran | Damarsız ama canlı |
| [Duyu Organları Dil Burun](https://kaansavukduran.github.io/yksmania/#/lesson?id=duyu-organlari-dil-burun) | [detail-299](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-299) | s. 216 · 11.1.1.5(b–c), 11.1.1.7 · Dil, burun, duyu akışı | 9 / 4 / 9 / 4 / 4 / 0 | Kimyasal duyu bir temas zinciridir | Burun erişimi değişince |
| [Duyu Organları Göz](https://kaansavukduran.github.io/yksmania/#/lesson?id=duyu-organlari-goz) | [detail-300](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-300) | s. 216 · 11.1.1.5(b–d), 11.1.1.6–7 · Göz, şema ve görme. Ayrıntılı tabaka yapıları kapsam dışı | 12 / 4 / 12 / 4 / 2 / 0 | Göz küresi tek başına çalışmaz | Yakın uyumun dört halkası |
| [Duyu Organları Kulak](https://kaansavukduran.github.io/yksmania/#/lesson?id=duyu-organlari-kulak) | [detail-301](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-301) | s. 216 · 11.1.1.5(b–ç), 11.1.1.6–7 · Dış, orta ve iç kulak; işitme ve denge. Ayrıntılı yapılar kapsam dışı | 10 / 4 / 10 / 4 / 2 / 0 | Dış, orta ve iç kulak sınırlarını kur | Hangi biçimde taşınıyor? |
| [Destek Hareket Sistemi Kemik](https://kaansavukduran.github.io/yksmania/#/lesson?id=destek-hareket-kemik) | [detail-302](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-302) | s. 216 · 11.1.2.1(a–c), 11.1.2.2–3 · Kemik, görev/çeşit, sağlık | 12 / 4 / 12 / 4 / 5 / 0 | Kemik cansız bir iskele değildir | 206 nasıl toplanır? |
| [Destek Hareket Sistemi Kıkırdak ve Eklem](https://kaansavukduran.github.io/yksmania/#/lesson?id=destek-hareket-kikirdak-eklem) | [detail-303](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-303) | s. 216 · 11.1.2.1(a,b,ç), 11.1.2.2–3 · Kıkırdak/eklem çeşitleri ve yerleri. Ayrıntılı yapı sınırı var | 10 / 4 / 10 / 4 / 5 / 0 | Kıkırdak: hücre kadar matriks de önemli | Aynı dizde iki kıkırdak |
| [Destek Hareket Sistemi Kas Doku](https://kaansavukduran.github.io/yksmania/#/lesson?id=kas-doku) | [detail-304](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-304) | s. 216 · 11.1.2.1(a–c) · Kas doku, çeşit ve çalışma | 15 / 4 / 15 / 4 / 5 / 0 | Hareketin yanında duruş, dolaşım ve ısı | A sabitken I ve H değişir |
| [Sindirim Sistemi Ağız Yutak Yemek Borusu](https://kaansavukduran.github.io/yksmania/#/lesson?id=sindirim-agiz-yutak-yemek-borusu) | [detail-305](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-305) | s. 217 · 11.1.3.1(a–b) · Sindirim yolu ve tükürük bezinin görevi | 12 / 4 / 12 / 4 / 4 / 0 | Dört iş, dört farklı soru | Aynı hacim, daha büyük yüzey |
| [Sindirim Sistemi Mide](https://kaansavukduran.github.io/yksmania/#/lesson?id=sindirim-mide) | [detail-306](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-306) | s. 217 · 11.1.3.1(a), 11.1.3.2 · Midenin görevi ve kaynakta sayılan rahatsızlıklar | 12 / 4 / 12 / 4 / 5 / 0 | İki geçit arasında değişen bir depo | İki kesim, üç zincir parçası |
| [Sindirim Sistemi Bağırsaklar](https://kaansavukduran.github.io/yksmania/#/lesson?id=sindirim-bagirsaklar) | [detail-307](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-307) | s. 217 · 11.1.3.1(a), 11.1.3.2–3 · Sindirim/emilim ve bağırsak sağlığı | 10 / 4 / 10 / 4 / 5 / 0 | Bir tüpün farklı görevli bölgeleri | Tek hücre mi, yüzey örgüsü mü? |
| [Sindirim Sistemi Enzimler ve Hormonal Düzenleme](https://kaansavukduran.github.io/yksmania/#/lesson?id=sindirim-enzimler-hormonlar) | [detail-308](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-308) | s. 217 · 11.1.3.1(a–b) · Sindirim işleyişi içinde enzim ve hormon rolü | 10 / 4 / 10 / 4 / 6 / 0 | Aynı organda bulunmak aynı görev değildir | On bir birimlik zincirde dört kesim |
| [Sindirim Sistemi Karaciğer ve Safra Kesesi](https://kaansavukduran.github.io/yksmania/#/lesson?id=sindirim-karaciger-safra) | [detail-309](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-309) | s. 217 · 11.1.3.1(b) · Karaciğer yardımı ve safra yolu. Yardımcı organların ayrıntılı yapısı kapsam dışı | 11 / 4 / 11 / 4 / 5 / 0 | Sağ üst karında iki ayrı taşıma ağı | Kese kanalı mı, ortak kanal mı? |
| [Sindirim Sistemi Pankreas](https://kaansavukduran.github.io/yksmania/#/lesson?id=sindirim-pankreas) | [detail-310](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-310) | s. 217 · 11.1.3.1(b), 11.1.1.2(c) s.215 · Pankreas sindirime yardım eder; endokrin görevi çapraz bağ | 10 / 4 / 10 / 4 / 5 / 0 | Midenin arkasında bir karma bez | Sekiz ile altı eşdeğer |
| [Dolaşım Sistemi Kalp](https://kaansavukduran.github.io/yksmania/#/lesson?id=dolasim-kalp) | [detail-311](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-311) | s. 217–218 · 11.1.4.1(a–c,e–g) · Kalp, büyük/küçük dolaşım, etkileyen etkenler | 10 / 4 / 10 / 4 / 4 / 0 | İki dolaşım, tek seri akış | İlk damardan dönüşe tam yol |
| [Dolaşım Sistemi Damarlar ve Starling](https://kaansavukduran.github.io/yksmania/#/lesson?id=dolasim-damarlar-starling) | [detail-312](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-312) | s. 217–218 · 11.1.4.1, 11.1.4.2(c) · Damarlar ve doku sıvısı. Starling adı ayrı kazanım olarak geçmiyor | 10 / 4 / 10 / 4 / 4 / 0 | Damarın adı yönü anlatır | Aynı akış, on kat alan |
| [Dolaşım Sistemi Kan Doku](https://kaansavukduran.github.io/yksmania/#/lesson?id=dolasim-kan-doku) | [detail-313](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-313) | s. 217–218 · 11.1.4.1(a,ç–e) · Kan doku, hücre grupları, kan grupları ve bağış farkındalığı | 11 / 4 / 11 / 4 / 4 / 0 | Bağ dokunun sıvı ortamı | Hematokrit hacim oranıdır |
| [Lenf Sistemi](https://kaansavukduran.github.io/yksmania/#/lesson?id=lenf-sistemi) | [detail-314](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-314) | s. 218 · 11.1.4.2(a–ç) · Lenf, kanla ilişki, ödem ve bağışıklık | 10 / 4 / 10 / 4 / 4 / 0 | Doku aralığında kalan sıvının dönüş yolu | Sağ kol ile sağ bacağın farkı |
| [Bağışıklık Sistemi](https://kaansavukduran.github.io/yksmania/#/lesson?id=bagisiklik-sistemi) | [detail-315](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-315) | s. 218 · 11.1.4.5(a–d) · Doğal savunma, bağışıklık ve aşı farkındalığı. İmmünoglobulin ayrıntısı kapsam dışı | 13 / 4 / 13 / 4 / 6 / 0 | Savunma katmanları işbirliği yapar | Bellek hangi hedef içindir? |
| [Solunum Sistemi Organlar](https://kaansavukduran.github.io/yksmania/#/lesson?id=solunum-organlar) | [detail-316](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-316) | s. 218–219 · 11.1.5.1(a), 11.1.5.3–4 · Solunum organı, yapı ve sağlık | 13 / 4 / 13 / 4 / 5 / 0 | Üç ayrı olayın ortak adı solunum olmasın | Aynı bariyerde alan iki katına çıkarsa |
| [Solunum Sistemi Soluk Alışverişi](https://kaansavukduran.github.io/yksmania/#/lesson?id=soluk-alisverisi) | [detail-317](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-317) | s. 218 · 11.1.5.1(b) · Soluk alış/veriş mekanizması şeması | 12 / 4 / 12 / 4 / 6 / 0 | Kas hareketinden hava akışına nedensel sıra | İki dakika hacmi |
| [Solunum Sistemi Gazların Taşınması](https://kaansavukduran.github.io/yksmania/#/lesson?id=solunum-gaz-tasinmasi) | [detail-318](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-318) | s. 218 · 11.1.5.2 · Alveol ile doku arasında gaz taşınması | 12 / 4 / 12 / 4 / 4 / 0 | Gazı taşımak, kanı havayla doldurmak değildir | Tam kapasite ile ortalama doluluk |
| [Üriner Sistem Organlar](https://kaansavukduran.github.io/yksmania/#/lesson?id=uriner-organlar) | [detail-319](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-319) | s. 219 · 11.1.6.1(a–b), 11.1.6.3–4 · Üriner organ ve sağlık | 13 / 4 / 13 / 4 / 4 / 0 | Boşaltımın anlamı ve üriner sistem | İki açık yoldan dolum |
| [Üriner Sistem Nefronun İşleyişi](https://kaansavukduran.github.io/yksmania/#/lesson?id=nefron-isleyisi) | [detail-320](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-320) | s. 219 · 11.1.6.1–2 · Nefron ve iç denge. Bilanço figüründe madde tutarlılığı açığı | 15 / 4 / 15 / 4 / 1 / 0 | Nefron iki komşu yolun çalışma birimidir | Üç işlemle atılan yük |
| [Üreme Sistemi Erkek Üreme Organları](https://kaansavukduran.github.io/yksmania/#/lesson?id=erkek-ureme-organlari) | [detail-321](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-321) | s. 219 · 11.1.7.1(a) · Erkek üreme organları ve işleyişi | 14 / 4 / 14 / 4 / 7 / 0 | Üreme sistemi türün devamında nasıl çalışır? | Üç başlangıçtan dört kat hücre |
| [Üreme Sistemi Kadın Üreme Organları](https://kaansavukduran.github.io/yksmania/#/lesson?id=ureme-kadin-organlar) | [detail-322](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-322) | s. 219 · 11.1.7.1(a), 11.1.7.2 · Kadın üreme organları ve işleyişi | 11 / 4 / 11 / 4 / 5 / 0 | Önce görevleri yerlerine yerleştir | İki olayın yerini bul |
| [Üreme Sistemi Gametogenez](https://kaansavukduran.github.io/yksmania/#/lesson?id=ureme-gametogenez) | [detail-323](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-323) | s. 219 · 11.1.7.1 · Üreme işleyişi, gamet oluşumu. Alt ayrıntılar ortak listede sayılmıyor | 12 / 4 / 12 / 4 / 4 / 0 | Gamet yapmak yalnız hücreyi ikiye bölmek değildir | İnsan birincil hücresinde üç sayaç |
| [Üreme Sistemi Menstrual Döngü](https://kaansavukduran.github.io/yksmania/#/lesson?id=ureme-menstrual-dongu) | [detail-324](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-324) | s. 219 · 11.1.7.1(b) · Menstrual hormon grafikleri | 12 / 4 / 12 / 4 / 1 / 0 | Aynı zaman çizgisinde iki farklı organ değişir | Aynı gün iki evre |
| [Üreme Sistemi Embriyonik Gelişim](https://kaansavukduran.github.io/yksmania/#/lesson?id=ureme-embriyonik-gelisim) | [detail-325](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-325) | s. 219 · 11.1.7.3(a–c) · Embriyonik gelişim. Tabakalardan oluşan organlar kapsam dışı | 16 / 4 / 16 / 4 / 5 / 0 | İki gametten tek başlangıç hücresine | Dört erken bölünmenin hücre ve hacim hesabı |
| [Komünite Ekolojisi](https://kaansavukduran.github.io/yksmania/#/lesson?id=ekoloji-komunite) | [detail-326](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-326) | s. 220 · 11.2.1.1–4 · Komünite, rekabet, simbiyoz, süksesyon. Evre ayrıntıları kapsam dışı | 19 / 4 / 19 / 4 / 4 / 0 | Komünite bir arada yaşayan farklı popülasyonlardır | Aynı zenginlik, farklı eşitlik |
| [Popülasyon Ekolojisi](https://kaansavukduran.github.io/yksmania/#/lesson?id=ekoloji-populasyon) | [detail-327](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-327) | s. 220 · 11.2.2.1(a–c) · Yaş piramidi, J/S ve tarihli insan nüfusu. Sonuncusu görsel açık | 14 / 4 / 14 / 4 / 5 / 0 | Bir sayının nüfus verisi olması için kapsamı gerekir | Doğal artışa rağmen toplam düşüş |
| [Nükleik Asitler](https://kaansavukduran.github.io/yksmania/#/lesson?id=nukleik-asitler-yapi) | [detail-328](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-328) | s. 221 · 12.1.1.2–3 · Nükleik asit türleri ve parça–bütün ilişkisi | 16 / 4 / 16 / 4 / 4 / 0 | Kalıtsal bilginin kimyasal taşıyıcısı | Karşı zinciri iki yönde yaz |
| [Kalıtım Molekülünün Keşfi](https://kaansavukduran.github.io/yksmania/#/lesson?id=kalitim-molekulu-kesfi) | [detail-329](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-329) | s. 221 · 12.1.1.1 · Kalıtım molekülüne ilişkin tarihsel kanıtların okul düzeyinde yorumu | 11 / 4 / 11 / 4 / 4 / 0 | Bir maddenin bulunması işlevinin kanıtı değildir | Dört fare grubu ve eksik kimyasal kimlik |
| [DNA Replikasyonu](https://kaansavukduran.github.io/yksmania/#/lesson?id=dna-eslenmesi) | [detail-330](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-330) | s. 221 · 12.1.1.4(a–b) · DNA eşlenmesinin genel modeli ve bilim tarihi | 17 / 8 / 17 / 8 / 2 / 0 | Kopyalanan bilgi: molekül artar, hücre hemen bölünmez | Hizadaki tamamlayıcıyı ve yönünü yaz |
| [Kodon Antikodon İlişkisi](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-kodon-antikodon) | [detail-331](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-331) | s. 221 · 12.1.2.1(a–b) · Genetik şifre ve protein sentezi bağı | 12 / 4 / 12 / 4 / 1 / 0 | Bir dizi nasıl amino asit bilgisi taşır? | Antikodonu iki yönde yaz |
| [Protein Sentezi](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-protein-sentezi) | [detail-332](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-332) | s. 221 · 12.1.2.1(a–b) · Protein sentezinin görsel genel kavramları | 12 / 4 / 12 / 4 / 5 / 0 | Bilgi akışı ile madde akışını ayır | İlk duruşa kadar oku |
| [Biyoteknoloji](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-biyoteknoloji) | [detail-333](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-333) | s. 221–222 · 12.1.2.2–4 · Biyoteknolojinin tanımı, etkisi, biyogüvenlik ve etik, okul düzeyi kavramlar | 18 / 4 / 18 / 4 / 5 / 0 | Canlı sistemden yararlanmak | İdeal PCR sayımı |
| [Fotosentez: Genel Kurallar](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-fotosentez-genel) | [detail-334](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-334) | s. 222 · 12.2.2.1–2 · Fotosentezin önemi ve şema, sayısal sürece kapsam ayrımı | 14 / 6 / 14 / 6 / 6 / 1 | Işıktan kimyasal enerjiye | İki heksoz eşdeğerini ölçekle |
| [Fotosentez: Tepkimeler](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-fotosentez-tepkimeler) | [detail-335](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-335) | s. 222 · 12.2.2.2(b–d) · Fotoliz ve ışığa bağlı/bağımsız ürün kıyası. Basamaklar ve matematiksel hesap kapsam dışı | 16 / 6 / 16 / 6 / 6 / 1 | İki evre birbiriyle bağlantılıdır | Bir net triozun bütçesi |
| [Fotosentez: Çevresel ve Genetik Faktörler](https://kaansavukduran.github.io/yksmania/#/lesson?id=fotosentez-hiz-faktorleri) | [detail-336](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-336) | s. 223 · 12.2.2.3(a–c) · Hız etkenleri ve tek değişkenli karşılaştırma. Sınırlayıcı etiketi grafiği aşıyor | 15 / 6 / 15 / 6 / 1 / 0 | Bir bitkinin üretimini nasıl ölçeriz? | Dışarıdaki altı, içerideki toplam değildir |
| [Kemosentez](https://kaansavukduran.github.io/yksmania/#/lesson?id=kemosentez-enerji-karbon) | [detail-337](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-337) | s. 223 · 12.2.3.1(a–b) · Kemosentez ve madde döngüsü, okul düzeyi | 14 / 6 / 14 / 6 / 5 / 0 | Işık yokken yeni organik madde nasıl oluşur? | İlk basamağın O₂ gereksinimi |
| [Oksijenli Solunum](https://kaansavukduran.github.io/yksmania/#/lesson?id=solunum-oksijenli-bilanco) | [detail-338](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-338) | s. 223 · 12.2.4.1(a–c,e–f), 12.2.4.2 · Oksijenli solunum girdileri/ürünleri ve verim. ATP ve taşıyıcı hesabı kapsam dışı | 18 / 6 / 18 / 6 / 5 / 0 | Nefes almak ile hücresel dönüşümü ayır | Üç glikozun glikoliz defteri |
| [Oksijensiz Solunum](https://kaansavukduran.github.io/yksmania/#/lesson?id=solunum-oksijensiz-alicilar) | [detail-339](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-339) | s. 223 · 12.2.4.1(d,f) · Oksijensiz solunumun oksijenli yoldan kavramsal ayrımı | 14 / 6 / 14 / 6 / 5 / 0 | Oksijen yokluğu tek bir yolun adı değildir | Nitrat stokundan N₂ ürününe |
| [Fermentasyon](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-fermantasyon) | [detail-340](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-340) | s. 223 · 12.2.4.1(ç,e–f) · Fermantasyon ve günlük hayat örnekleri | 12 / 4 / 12 / 4 / 6 / 0 | Enerjiyi kullanılabilir hâle getirmek | Brüt ile net ATP |
| [Fotosentez - solunum ilişkisi](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-fotosentez-solunum) | [detail-341](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-341) | s. 224 · 12.2.4.3(a–c) · Fotosentez–solunum ilişkisi ve kemiosmozun kısa şeması | 15 / 5 / 15 / 5 / 6 / 1 | Birbirini tamamlayan iki dönüşüm | Bir günün karbon bilançosu |
| [Bitkisel Dokular - Meristem Doku](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-meristem-doku) | [detail-342](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-342) | s. 224 · 12.3.1.1(a–c) · Uç/yanal meristem; erken doku türleri ayrıntısı kapsam dışı | 13 / 4 / 13 / 4 / 5 / 0 | Bitkide büyümenin kaynağı | Üç tur sonunda |
| [Bitkisel Dokular - Temel Doku](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-temel-doku) | [detail-343](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-343) | s. 224 · 12.3.1.1(a) · Ana doku ve organ kesiti | 13 / 4 / 13 / 4 / 4 / 0 | Doldurmak aynı zamanda iş yapmaktır | İç içe iki yüzde |
| [Bitkisel Dokular - İletim Doku](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-iletim-doku) | [detail-344](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-344) | s. 224–225 · 12.3.1.1(a), 12.3.2.2–3 · İletim dokuları ve taşıma bağlantısı | 13 / 4 / 13 / 4 / 4 / 0 | Uzak organlar nasıl bağlanır? | Basınçtan şeker akısına |
| [Bitkisel Dokular - Örtü Doku](https://kaansavukduran.github.io/yksmania/#/lesson?id=bitki-ortu-doku) | [detail-345](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-345) | s. 224–225 · 12.3.1.1(a), 12.3.2.2(b) · Örtü doku, organ kesiti ve stoma | 18 / 6 / 18 / 6 / 5 / 0 | Bitkinin yüzeyi bir duvar kadar bir alışveriş alanıdır | Negatif değerleri karşılaştırarak suyun yönünü bul |
| [Bitkisel Organlar - Kök](https://kaansavukduran.github.io/yksmania/#/lesson?id=bitki-kok-anatomisi) | [detail-346](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-346) | s. 224 · 12.3.1.1(a,ç), 12.3.2.1 · Kök kesiti ve emilim | 20 / 6 / 20 / 6 / 4 / 0 | Gerçek kökü organ olarak tanı | Hücre sayısı sabitken kök nasıl uzar? |
| [Bitkisel Organlar - Gövde](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-govde-yapisi) | [detail-347](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-347) | s. 224 · 12.3.1.1(a,b,ç) · Gövde kesiti ve büyüme | 18 / 6 / 18 / 6 / 6 / 0 | Önce organı, sonra dokuyu tanı | Toprak altındaki sürgünü tanı |
| [Bitkisel Organlar - Yaprak](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-yaprak-yapisi) | [detail-348](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-348) | s. 224 · 12.3.1.1(a,ç) · Yaprak kesiti, doku ve görev | 19 / 6 / 19 / 6 / 5 / 0 | Yaprağı görevlerin buluştuğu bir organ olarak kur | Yeşil parçaları değil bağlantıyı say |
| [Bitkilerde Madde Taşınması](https://kaansavukduran.github.io/yksmania/#/lesson?id=bitki-madde-tasinmasi) | [detail-349](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-349) | s. 224–225 · 12.3.2.1–4 · Su, mineral ve fotosentez ürünü taşınması | 22 / 6 / 22 / 6 / 4 / 0 | Üç ölçeği ayrı tut | Toplam potansiyeli iki terimle hesapla |
| [Bitkilerde Stoma, Nodül ve Mikoriza](https://kaansavukduran.github.io/yksmania/#/lesson?id=stoma-nodul-mikoriza) | [detail-350](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-350) | s. 224–225 · 12.3.2.1(b), 12.3.2.2(b) · Stoma, nodül ve mikoriza rolleri | 18 / 6 / 18 / 6 / 6 / 0 | Üç yapıyı yer ve görevden ayır | Sinyalden şekle hemen sıçrama |
| [Bitkisel Hormonlar](https://kaansavukduran.github.io/yksmania/#/lesson?id=bitki-hormonlari) | [detail-351](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-351) | s. 224 · 12.3.1.2, 12.3.1.3(b) · Bitki gelişimi, hormonlar ve oksin | 18 / 6 / 18 / 6 / 5 / 0 | Büyüme ile gelişmeyi aynı ölçüme sıkıştırma | Kontrol göreli eksi değer |
| [Bitkilerde Hareket](https://kaansavukduran.github.io/yksmania/#/lesson?id=bitkilerde-hareket) | [detail-352](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-352) | s. 224 · 12.3.1.3(a–b) · Nasti/tropizma gözlemi, kontrollü karşılaştırma | 18 / 6 / 18 / 6 / 5 / 0 | Hareket, bitkinin yer değiştirmesi olmak zorunda değildir | İşaretlerden uzama bölgesini bul |
| [Fotoperiyodizm](https://kaansavukduran.github.io/yksmania/#/lesson?id=bitki-fotoperiyodizm) | [detail-353](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-353) | s. 224 · 12.3.1 anahtar kavramları, 12.3.1.2 dolaylı · Fotoperiyodizm anahtar kavramda var. Bağımsız kazanım kodu bulunmadı | 16 / 6 / 16 / 6 / 6 / 0 | Takvim adı yerine çevresel süreyi düşün | Yanıttan kritik aralığı tersine çıkar |
| [Bitkilerde Üreme Çiçek Yapısı](https://kaansavukduran.github.io/yksmania/#/lesson?id=cicek-yapisi-ureme) | [detail-354](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-354) | s. 225 · 12.3.3.1 · Çiçeğin kısımları ve görevleri | 20 / 6 / 20 / 6 / 6 / 0 | Çiçeği kapalı tohumlu sürgünün üreme yapısı olarak tanı | İki sınıfın oranını ters yönde karşılaştır |
| [Bitkilerde Üreme Tozlaşma](https://kaansavukduran.github.io/yksmania/#/lesson?id=bitki-tozlasma) | [detail-355](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-355) | s. 225 · 12.3.3 anahtar kavramları, 12.3.3.2(a) · Tozlaşma anahtar kavram ve kapalı tohumlu bitki üreme akışının parçası | 18 / 6 / 18 / 6 / 5 / 0 | Önce taşınma olayının sınırını çiz | Polen ağırlıklarını birey haritasına yerleştir |
| [Bitkilerde Döllenme ve Çimlenme](https://kaansavukduran.github.io/yksmania/#/lesson?id=bitkilerde-dollenme-cimlenme) | [detail-356](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-356) | s. 225 · 12.3.3.2–4 · Döllenme, tohum/meyve, çimlenme ve dormansi | 24 / 8 / 24 / 8 / 5 / 0 | Başlamadan: yapı, hücre ve çekirdek | Ürünlerden ebeveyn kromozomlarına |
| [Canlılar ve Çevre](https://kaansavukduran.github.io/yksmania/#/lesson?id=canlilar-ve-cevre) | [detail-357](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-357) | s. 225 · 12.4.1.1–2 · Çevre, varyasyon ve doğal/yapay seçilim, okul düzeyi | 24 / 8 / 24 / 8 / 6 / 0 | Başlamadan: birey, soy ve popülasyon | Çaprazlaşan tepki normları |

## Denetim tabanında bulunan dört açık

1. **Nefron figüründe madde adı ve akış ayrılıyor, detail-320.** biologyFiguresAyt.ts içindeki nephronBalance öğretim halinde 100 süzülen ve +10 salgılanan sabit miktar kullanıyor. Sürgüyü 100’e götürünce formül 100 − 100 + 10 = 10 birim atılım gösterirken takip eden cümle “glikoz gibi” diyor. Bu sabit +10 salgıyı glikoza da bağlayabiliyor. Aynı dersin Forge019BiologyLab glikoz paneli fizyolojik okul örneğinde salgılamayı doğru biçimde 0 kabul ediyor. Ayrı olarak 5 ve 10 birim pozitif geri emilimde yuvarlama nedeniyle tübülden kana geçiş oku yok. Bu iki davranış modelin draw çıktısından bağımsız tekrarlandı. Genel maddenin üç yönü ile glikoz örneğini ayrı tut. Şekil ve okuma aynı modelden beslensin, her pozitif akış görünür kalsın. Nefron hikâyesi aynı figürü bağladığından düzeltme dersi ve hikâyeyi birlikte etkiler. [TTKB s.219, 11.1.6.1–2](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=219)
2. **Fotosentez grafiğinin kesin sınırlayıcı etiketi kendi noktalarıyla uyuşmuyor, detail-336.** biologyFiguresAyt.ts light figüründe “ışık artık sınırlamıyor” etiketi ışık 4’te başlıyor. Aynı düşük CO₂ eğrisinin model çıktısı ışık 4’ten 8’e giderken 2,513’ten 2,921 göreli birime yükseliyor. Okuma satırında yuvarlanmış 2,5 → 2,9 da görülebiliyor. Uygulamanın aynı hikâyesi tek platodan hangi etkenin sınırladığının kesinleşmeyeceğini doğru söylüyor. Görselin dilini “bu aralıkta ışık artışına yanıt küçülür” ve “bu iki senaryoda CO₂ farklıdır” diye veriye bağla. Eski noktalar ve bağımsız hikâye görevi korunarak karşılaştırma ekranında değiştirilen koşul ve sabit koşullar gösterilebilir. [TTKB s.223, 12.2.2.3](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=223)
3. **1990–2024 nüfus tahminleri, detail-327.** Dünya Bankası `SP.POP.TOTL` göstergesi, 11 Kasım 2026 güncellemesi. Her seride 35 yıl ortası nüfus tahmini var. Türkiye ve dünya toplamı ayrı kişi eksenlerinde açılır. Üçüncü adımda her seri kendi 1990 değerine bölünerek ortak 100 başlangıcına taşınır. Toplam, endeks ve nedenler ayrı ele alınır. J ve S büyüme modelleri kendi bölümünde. Yeni model ve örnek klasik derste, ayrı Kopya Kağıdı’nda ve Popülasyon Gişesi hikâyesinin İnceleme bölümünde açılır. [Türkiye verisi](https://api.worldbank.org/v2/country/TUR/indicator/SP.POP.TOTL?date=1990:2024&format=json&per_page=50) · [Dünya verisi](https://api.worldbank.org/v2/country/WLD/indicator/SP.POP.TOTL?date=1990:2024&format=json&per_page=50) · [TTKB fiziksel 220 · 11.2.2.1(c)](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=220)
4. **Enerji dönüşümünde kapsam içindeki örnekler öne alındı, detail-334/335/338/340.** Fiziksel s.222, 12.2.2.2(c), fotosentez tepkimelerinin ayrıntılarını ve matematiksel hesapları dışarıda bırakır. Fiziksel s.223, 12.2.4.1(b–c), NADH/FADH₂/ATP üretim ve tüketim hesaplarını ve pirüvata kadarki ara adımları dışarıda bırakır. 0.372.0 sürümünde ışığa bağlı evre, Calvin döngüsü, glikoliz ve fermantasyon için dört görselli örnek klasik derste ve ilgili Kopya Kağıdı’nda önce görünür. Önceki 16 örnek “Ek pratik” etiketiyle açılır. Dört Kopya Kağıdı ve dört ders, 320 px genişlikte yüksek ölçek ve çevrimdışıyken doğrulandı. [TTKB s.222](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=222) · [TTKB s.223](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=223) · [Tarayıcı kabulü](../tests/e2e/energy-curriculum.spec.ts)

## 0.335.0 değişikliği ve açık işler

İlk iki bulgu düzeltildi. Nefron çizimi pozitif geri emilimde tübülden kana dönüşü her durumda gösteriyor. Fotosentez modeli iki eğrinin yatay sınıra yaklaştığını anlatıyor. Her iki görsel aynı başlıkla normal anlatımdan ve ayrı Kopya Kağıdı’ndan açılıyor. Yerel tarayıcı kabulünde 320 px, %200 arayüz ve %200 yazı, azaltılmış hareket ve çevrimdışı kullanımda çizimler ve Kağıt listesindeki dönüş çalıştı. Öğrencinin oturum, tekrar ve ilerleme kayıtları aynı kaldı. Üçüncü ve dördüncü maddeler açık. [Yerel kabul testi](../tests/e2e/ayt-biology-figures335.spec.ts)

0.371.0 üçüncü madde kapsamında 70 yıllık veri değerinin kaynak karşılığı ve seçim noktaları denetlendi. 2024 son değerleri Türkiye 85.518.661, dünya 8.140.897.523 kişi. Yanıtların SHA-256 değerleri Türkiye `344df1081075dcfd4c144a2f6d398d9fe990360ec1cd3bf1e8de37cdfd08bde0`, dünya `2d16fd861b8ccac4f9e95d5da87a2f20f14f9c2f24dc413c753480b7a9066f91`. [Model verisi](../src/learning/populationSeries.ts) · [Tarayıcı kabulü](../tests/e2e/population-series.spec.ts)

## Fotosentez tepkimeleri ve solunum · MEBİ kaynak görselleri

0.581.0 adayı MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’deki dört fiziksel sayfayı inceler. Basılı sayfa numarası PDF’nin açılış numarasından ayrıdır. TTKB 12.2.2.2 ve 12.2.4.3 için yer, girdi, ürün ve madde aktarımı korunur. Fotosentezin ayrıntılı ara tepkime ve miktar hesapları mevcut ek pratik açıklamasıyla gösterilir.

| Bölümün fiziksel sayfası | Basılı sayfa | Kaynak öğesi | Uygulama karşılığı |
| --- | --- | --- | --- |
| 59 | 179 | Kloroplast içinde tilakoit, stroma ve iki evrenin yönü | [Fotosentez Tepkimeleri](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-fotosentez-tepkimeler) ve [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-335). Mevcut evre çizimi ve yeni karşılaştırma tablosu. |
| 60 | 180 | Suyun fotolizi, ATP/NADPH ve taşıyıcıların dönüşü | Aynı dersteki mevcut evre çizimi, ATP sentaz anlatımı ve iki evre tablosunun fotoliz ile ATP satırları. |
| 61 | 181 | PGAL’dan organik ürünlere geçiş ve evrelerin karşılaştırma tablosu | Üç adımlı özgün karbon yolu, altı satırlı semantik tablo ve çözümlü örnek. |
| 72 | 192 | Kloroplast ile mitokondri arasındaki madde okları ve iki sürecin karşılaştırılması | [Fotosentez ve Solunum](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-fotosentez-solunum) ve [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-341). Oklarla ilerlenen iki organel şeması, altı satırlı tablo ve karanlıkta kök hücresi örneği. |

Gündüz ölçülen net CO₂ hareketi iki sürecin hızına bağlıdır. Bitki su ve CO₂’yi çevresinden alabilir, kök hücresine şeker başka dokulardan ulaşabilir ve taze kütle suya da bağlıdır. Bu koşullar kaynak karşılaştırmasının uygulamadaki yorumuna dahildir.

Adayda içerik kontrolü ve derleme geçti. 29 dosyada 3.587 birim kontrolü ve 22 Chromium akışı geçti. 320 pikselde her iki ders ve Kopya Kağıdı çevrimdışı açıldı. Tablo başlıkları, klavye odağı, ileri/geri şema adımları, eski evre görselleri ve öğrenci kaydına yazmama denendi. Bu incelemenin kapsamı tabloda belirtilen dört sayfadır.

### Piruvatın girişi ve NADH’ın elektron aktarımı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin 66–70. fiziksel sayfaları (basılı 186–190) metin ve görsel olarak incelendi. Fiziksel 68’deki piruvat oku ile 69’daki mekik açıklaması iki ayrı yol olarak çizildi. Piruvat matrikse taşınır. Sitozolik NADH’ın indirgeme eşdeğeri malat-aspartat mekiğinde malat üzerinden aktarılır ve matrikste ayrı bir NADH oluşur. Fiziksel 68’de piruvat ile NADH’ı birlikte içeri geçiriyor gibi okunan cümle, bu mekanizmaya uygun biçimde açıklandı. Çizim ayrıntılı ATP ve taşıyıcı hesabı gerektirmez. [Piruvat oksidasyonu](https://openstax.org/books/biology-2e/pages/7-3-oxidation-of-pyruvate-and-the-citric-acid-cycle) · [Mitokondri ve elektron aktarımı](https://www.ncbi.nlm.nih.gov/books/NBK9896/) · [Malat-aspartat mekiği](https://pmc.ncbi.nlm.nih.gov/articles/PMC7247050/)

Üç çizim adımı, çözümlü örnek ve Aion’un inceleme etkinliği aynı yolları kullanır. Yerel derleme, 17 odaklı birim kontrolü ve üç ekranı açan bir Chromium akışı geçti. 320 pikselde klavyeyle ilerleme, azaltılmış hareket, SVG etiketleri, çevrimdışı yeniden açılış ve öğrenme kaydının korunması sınandı. [Oksijenli Solunum](https://kaansavukduran.github.io/yksmania/#/lesson?id=solunum-oksijenli-bilanco) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-338) · [Tarayıcı kabulü](../tests/e2e/respiration-transfer648.spec.ts)

### Besinlerin giriş yolları ve bezelye ölçümü

Fiziksel 70 (basılı 190) iki çizimle işlendi. İlkinde glikoz, gliserol, yağ asitleri ve amino asit iskeletlerinin farklı girişleri açılır. Ortak sonuç adımı CO₂ çıkışını, elektron zincirindeki su oluşumunu ve proton farkıyla ATP sentezini ayrı gösterir. Amino asidin giriş noktası molekül yapısı ile izlediği enzim yoluna bağlıdır. İkincisinde çimlenen tohumun CO₂ tutulan ve tutulmayan durumları, canlı olmayan kontrolle karşılaştırılır. Ölçüm çiziminde kullanılan altı birim özgün öğretim değeridir. Eşit O₂ tüketimi ve CO₂ üretimi varsayımında tutucu yokken gaz hacmi sabit kalabilir. [Besin ve solunum yolları](https://openstax.org/books/biology-2e/pages/7-6-connections-of-carbohydrate-protein-and-lipid-metabolic-pathways)

Ders ve ayrı Kopya Kağıdı iki çizimi ve iki örneği paylaşır. Yerel derleme, 20 odaklı birim kontrolü ve iki Chromium akışı geçti. 320 pikselde her iki çizimin adımları, SVG etiketleri, klavyeyle geri dönüş, çevrimdışı yeniden açılış ve öğrenme kaydının korunması doğrulandı. [Tarayıcı kabulü](../tests/e2e/respiration-path649.spec.ts)

### Oksijensiz solunumda iki ATP üretim yolu

Fiziksel 71 (basılı 191) metin ve görüntü olarak incelendi. Kaynaktaki doğrudan fosfat aktarımı ve elektron taşıma zincirine bağlı ATP üretimi üç adımda gösterildi. Modelde nitrat elektron alır ve zincir proton farkının kurulmasına yardım eder. Protonların ATP sentazdan dönüşü ATP sentezini sağlar. Kaynak figüründeki glikoliz ve Krebs sıralaması bütün oksijensiz solunum yollarına genellenmedi. İlk adımın doğrudan fosfat aktarımı, örnek organizmanın solunum zincirindeki elektron akışından ayrı gösterilir. [Oksijensiz metabolizma](https://openstax.org/books/biology-2e/pages/7-5-metabolism-without-oxygen)

Klasik ders, ayrı Kopya Kağıdı ve Aion hikâyesi aynı üç adımı açar. Yerel derleme, 22 odaklı birim kontrolü ve bu paketteki üç solunum akışının Chromium kabulü geçti. 320 pikselde büyük yazı, klavye, çevrimdışı yeniden açılış ve öğrenme kaydının korunması sınandı. [Oksijensiz Solunum](https://kaansavukduran.github.io/yksmania/#/lesson?id=solunum-oksijensiz-alicilar) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-339) · [Tarayıcı kabulü](../tests/e2e/anaerobic-energy650.spec.ts)

### Mitokondri ve kloroplastta ATP sentaz

MEBİ Bölüm 2 fiziksel 73 (basılı 193) metin ve görüntü olarak incelendi. Yan yana karşılaştırma, iki mevcut organel çiziminin adımları ve seçilebilir bir HTML tablosuyla açılır. Mitokondride protonlar zarlar arası boşluktan matrikse, kloroplastta tilakoit lümeninden stromaya döner. Tablo, birikme bölmesini ve ATP’nin üretildiği tarafı ayrı satırlarda verir. Işığa bağlı elektron akışının vericisi ve alıcısı ayrı ders çiziminde yer alır. [Fotosentez ve Solunum](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-fotosentez-solunum) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-341)

Yerel derleme, sekiz odaklı birim kontrolü ve 320 pikselde üç öğrenci yüzeyini açan çevrimdışı Chromium akışı geçti. Tablo sütunları, iki SVG, klavye, Aion hikâyesinde inceleme aşamasının yeniden açılması ve çalışma kaydına etkisi sınandı. [Tarayıcı kabulü](../tests/e2e/chemiosmosis-comparison651.spec.ts)

### Fermantasyon, karbon çıkışı ve laktatın sonraki yolları

MEBİ Bölüm 2 fiziksel 74–76 (basılı 194–196) metin ve görüntü olarak incelendi. Etanol ve laktat yolları, NAD⁺ döngüsü ve ATP’nin glikolizde oluşması ayrı çizimlerde açılır. Kaynak karşılaştırması gövdede seçilebilir HTML tablosu olarak yer alır. Asetaldehit ve piruvatın elektron alıcısı rolleri, CO₂ çıkışı ve organik ürünler ayrı satırlardadır. pH değişimi için ürün ve tampon koşulu açıklandı. [Fermantasyon](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-fermantasyon) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-340)

Kas–kan–karaciğer çizimi, laktatın uygun dokularda oksitlenmesiyle karaciğerde glikoz sentezine karbon sağlamasını ayırır. Çözümlü örnek iki laktatın altı karbonunu izler ve glikoz sentezinin enerji gerektirdiğini gösterir. Yerel derleme, 10 odaklı birim kontrolü ve iki Chromium akışı geçti. 320 pikselde ders, ayrı Kopya Kağıdı ve Aion hikâyesinde çevrimdışı erişim, klavye, SVG etiketleri ve öğrenme kaydının korunması sınandı. [Glikoz sentezi](https://www.ncbi.nlm.nih.gov/books/NBK541119/) · [Tarayıcı kabulü](../tests/e2e/fermentation-fates652.spec.ts)

### Kök ve sürgün meristemi mikroskopta

MEBİ Bölüm 2 fiziksel 77–78 (basılı 197–198) metin ve görüntü olarak incelendi. Fiziksel 78’deki iki mikroskop incelemesi için ayrı, lisanslı örnek kesitler kullanıldı. Soğan kökü boyuna kesitinde koruyucu kaliptra ve arkasındaki küçük hücreler incelenir. Süs ısırganı kesitinde fotoğrafın kendi E, F, G ve H işaretleri uç meristemi, yaprak taslaklarını ve koltuk tomurcuğunu gösterir. İki görüntü yalnız boyut ve WebP biçimi açısından uyarlandı. [Soğan kesiti ve CC0 kaydı](https://commons.wikimedia.org/wiki/File:Apical_Meristem_in_Allium_Root_Tip_(23581053848).jpg) · [Sürgün kesiti ve CC BY-SA 4.0 kaydı](https://commons.wikimedia.org/wiki/File:Coleus_stemtip_L.jpg)

İki fotoğraf ders ve ayrı Kopya Kağıdı’nda, kök kesiti ayrıca Aion hikâyesinde açılır. Yerel derleme, sekiz odaklı birim kontrolü ve çevrimdışı Chromium akışı geçti. 320 pikselde görselin gerçek yüklenmesi, klavyeyle büyütme ve kapatma, odağın geri gelmesi, kaynak ve lisans bağlantıları sınandı. [Meristem](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-meristem-doku) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-342) · [Tarayıcı kabulü](../tests/e2e/meristem-photographs653.spec.ts)

Fiziksel 77’deki bitki şeması kök ve sürgün sistemlerini, uç meristemlerin yerini ve yanal kalınlaşma yönünü üç adımda gösterir. Fiziksel 78’deki doku çiziminde bölünme ile hücre büyümesi ve farklılaşma ayrılır. Son adım protoderma, temel meristem ve prokambiyumu kendi birincil doku karşılıklarına bağlar. Derleme, 10 odaklı birim kontrolü ve iki çevrimdışı Chromium akışı geçti. Ders ve Kopya Kağıdı’nda kök ucunun eski bölge çizimi, yeni şekillerin etiketleri ve klavye adımları ile öğrenme kaydı doğrulandı. [Tarayıcı kabulü](../tests/e2e/meristem-growth654.spec.ts)

### Fotosentez sorularında kök, ipucu ve çözüm

0.583.0 adayı, iki mevcut özgün alıştırmayı kendi görselleriyle açar. İlk soru tilakoit ve stroma arasındaki taşıyıcıları, ikinci soru amino asit için karbon iskeletine eklenen azot kaynağını sorgular. Kök ve ipucu verilenleri ve düşünme yolunu gösterir. ATP, NADPH ve kullanılabilir azotun görevleri ilgili çözüm adımlarında açılır. Soruların kimlikleri, seçenekleri ve doğru cevapları aynı kaldı.

320 pikselde %200 arayüz ölçeği ve %150 yazıyla başlayan etiket denetimi, yeniden düzenlemeden sonra geçti. Her iki sorunun üç çözüm adımı, çevrimdışı yeniden açılış ve yardımlı oturum kaydı doğrulandı. Eski soru veya açıklama sürümüne uygun görünmeyen yardım çizimlerini bağlamama kontrolü geçti. [Soru görseli sayıları](KONU_KAPSAMI.md#soru-ekranındaki-görseller)

### Kloroplast yapısı ve pigmentler arasındaki aktarım

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2 fiziksel 57. sayfa, basılı 177, kloroplast kesitinde tilakoit, granum, lamel ve stromayı ayırır. 0.585.0 adayı aynı terimleri mevcut kesit çiziminin yanında erişilebilir bir tabloyla toplar.

Fiziksel 58. sayfa, basılı 178, ışık bantlarını ve uyarılma enerjisinin pigmentlerden tepkime merkezine ulaşmasını gösterir. Var olan dalga boyu görseline eklenen üç adımlı özgün şema fotonu, uyarılma enerjisini ve ilk alıcıya geçen elektronu ayrı adımlarda gösterir. İki görünüm [Fotosentez Genel Kurallar](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-fotosentez-genel) dersinden ve [ilgili Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-334) üzerinden açılır.

32 dosyada 3.599 birim kontrolü ve 12 tarayıcı akışı geçti. 320 pikselde çevrimdışı tablo başlıkları, ileri/geri erişimi ve şekil yazıları denendi. Görseli incelemek öğrenci ilerlemesine puan yazmadı.

## Işığın dalga boyu · Engelmann gözlemi

0.587.0 adayı MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 63. sayfasındaki, basılı 183, alg ve bakteri dağılımını özgün bir şemada gösterir. Mavi-mor, yeşil ve kırmızı bantlar klavyeyle sırayla açılır. Noktalar nitel dağılımı temsil eder. Tablo ve çözümlü örnek, gözlenen bakteri dağılımı ile oksijen üretimi hakkında yapılan dolaylı çıkarımı ayırır. [Konu anlatımı](https://kaansavukduran.github.io/yksmania/#/lesson?id=fotosentez-hiz-faktorleri) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-336)

Her iki ekranda 320 piksel, %200 arayüz ve %150 yazıyla klavye, ekran okuyucu adı, etiket yerleşimi ve çevrimdışı açılış doğrulandı. Şema öğrenci ilerlemesine yazmadı. Aynı sayfadaki CO₂ grafiği ve yapay ışıklandırma örneği ile fiziksel 62. sayfadaki sıcaklık eğrilerinin kaynak eşlemesi açık. [Tarayıcı denetimi](../tests/e2e/engelmann-observation587.spec.ts)

## Sıcaklık ve iki ışık koşulu

0.588.0 adayı MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 62. sayfasındaki, basılı 182, iki eğriyi ayrı çizgi biçimleriyle gösterir. Aynı sıcaklıkta iki ışık koşulu okunur. Özgün örnekte 20–30 °C aralığında temsilî hız zayıf ışıkta 3, güçlü ışıkta 32 göreli birim artar. Eğriler kaynakta gösterilen nitel farkı izler. Tepe sıcaklığı ve örnek hızlar bitkiler için genel sabitler olarak kullanılmaz. [Konu anlatımı](https://kaansavukduran.github.io/yksmania/#/lesson?id=fotosentez-hiz-faktorleri) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-336)

Grafik Aion’un Işığın Durmayan Platosu bölümünde de inceleme sırasında açılır. Ders, Kopya Kağıdı ve hikâye 320 pikselde, büyük arayüz ve yazıyla çevrimdışı klavyeden doğrulandı. Grafiğin kullanımı ilerleme kaydı üretmedi. [Hikâye](https://kaansavukduran.github.io/yksmania/#/academy?id=isigin-durmayan-platosu) · [Tarayıcı denetimi](../tests/e2e/photosynthesis-temperature588.spec.ts)

## CO₂ artışı ve yatay aralık

0.591.0 adayı MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 63. sayfasındaki, basılı 183, CO₂ grafiğini iki aralıkla öğretir. Temsilî ölçekte CO₂ 2/10’dan 4/10’a çıktığında fotosentez hızı 40’tan 80 birime yükselir. Aynı büyüklükteki artış 6/10 ile 8/10 arasında hızı değiştirmez. Model, kaynakta tanımlanmayan ölçüm birimini göreli ölçekle ifade eder. Etiketler, tablo ve örnek aynı değerleri kullanır.

Ders ve Kopya Kağıdı’ndaki iki aralık 320 piksel, %200 arayüz, %150 yazı, klavye ve çevrimdışı yeniden açılışta denendi. Yardımcı grafik öğrenci ilerlemesine yazmadı. Etiketlerin sığması için grafik çerçevesi genişletildikten sonra 5 dosyada 3.432 birim kontrolü ve 7 tarayıcı akışı geçti. Aynı sayfadaki kış aydınlatması bir sonraki bölümde ele alınır. [Konu anlatımı](https://kaansavukduran.github.io/yksmania/#/lesson?id=fotosentez-hiz-faktorleri) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-336) · [Tarayıcı denetimi](../tests/e2e/photosynthesis-carbon-supply591.spec.ts)

## MEBİ fotosentez ve kemosentez karşılaştırması

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 64 ve 65. sayfaları, basılı 184 ve 185. İlk sayfadaki inorganik oksidasyon, ATP ve CO₂ özümlemesi ilişkisi mevcut enerji akışı çiziminde. Nitrifikasyonun iki basamağı mevcut azot çiziminde amonyum, nitrit ve nitrat üzerinden izleniyor. İkinci sayfadaki endüstriyel örnekler mevcut arıtma ve biyomadencilik anlatımına bağlı.

0.599.0 adayı ikinci sayfadaki karşılaştırmayı semantik tablo ve iki akış çizimiyle çalıştırır. Oksijenli fotosentez ve kemosentez örneklerinde girdi, aktarma ve ürün ayrı tutulur. İlk duruma göre her koşulda tek girdi kesilir. Işıksız durumda kimyasal koşullar sürüyorsa kemosentez devam edebilir. Model sürekli karbon bağlama koşullarını karşılaştırır. [Kemosentez](https://kaansavukduran.github.io/yksmania/#/lesson?id=kemosentez-enerji-karbon) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-337) · [Aion ile inceleme](https://kaansavukduran.github.io/yksmania/#/academy?id=kemosentezin-iki-ayri-girdisi)

Ders, Kopya Kağıdı ve hikâye akışları 320 pikselde çevrimdışı çalıştı. Yardımcı modelin öğrenci puanına ve çalışma kayıtlarına yazmadığı doğrulandı. Aday pakette 22 dosyada 134 birim kontrolü ve 22 tarayıcı akışı geçti. [Tarayıcı denetimi](../tests/e2e/carbon-energy599.spec.ts)


## Serada ışığın bitkiye ulaşması

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2, fiziksel 63 ve basılı 183. Sayfanın alt bölümü bir ek aydınlatma fotoğrafı ve sera içindeki ışığı etkileyen sekiz koşul veriyor. Kış ve ek aydınlatma bağlamı dersin tablosunda ve yaprağa ulaşan iki ışık yolunu gösteren özgün vektör kesitte işlenir. Kaynaktaki 4,5 saat ifadesi kısa güneşlenme süresine ilişkin uygulama bağlamıdır. Modeldeki 8, 4 ve 2 örnek göreli ışık birimleridir. Bu değerlerle gerçek sera ölçümü veya verim hesabı yapılamaz.

0.600.0 adayında aynı seçilebilir kesit, ders ve Kopya Kağıdı’nın çözümlü örneğinde açılır. Sonuç önce örtünün geçirdiği ışığı hesaplar, sonra lambanın katkısını ekler. [Konu anlatımı](https://kaansavukduran.github.io/yksmania/#/lesson?id=fotosentez-hiz-faktorleri) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-336)

Gölge, ek aydınlatma ve sıfır gün ışığı durumu 320 piksel, %200 arayüz ve %150 yazıyla klavyeden açıldı. SVG yerleşimi ve çevrimdışı yeniden açılış sınandı. Modeli çalıştırmak öğrenci kaydına yazmadı. Paket 135 birim kontrolünü ve 22 tarayıcı regresyonunu geçti. Sera denetimi gerçek İleri düğmesine bağlanıp aynı derlemede yeniden çalıştırıldı ve geçti. [Tarayıcı denetimi](../tests/e2e/greenhouse-light600.spec.ts)


## Refleks yayı ve öğrenilmiş tepki

2018 AYT Fen Bilimleri 34, fiziksel 46 ve basılı 44. Kaynaktaki çizimler dört gözlemde ses, besin ve tepkinin sırasını verir. Aynı ses ikinci gözlemde tepki oluşturmaz. Son gözlemde yine besin yokken tepki oluşur. Kaynak bu karşılaştırmayla II ve III’e ulaşır. Fiziksel 50’de cevap D. 2026 TTKB fiziksel 215’teki omurilik ve refleks yayı, ayrı bir temel kazanım olarak dersin önceki bölümünde yer alır.

0.602.0 adayında özgün dört durumlu çizim ders, Kopya Kağıdı ve Refleks Otobüsünün Kısa Durağı hikâyesinde aynı koşulları gösterir. 320 piksel, büyük yazı, klavye ve çevrimdışı akışta 32 birim kontrolü ve 6 tarayıcı testi geçti. [Konu anlatımı](https://kaansavukduran.github.io/yksmania/#/lesson?id=sinir-sistemi-omurilik) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-289) · [Resmî soru sayfası](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=46) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=50)

## Omurilik sorusunda duyu girişi ve motor çıkış

0.607.0’da Omurilik dersinin mevcut üçüncü sorusuna arka kökte duyu girişi ve ön kökte kesintili motor çıkış çizimi eklendi. MEBİ AYT Biyoloji Konu Özetleri Bölüm 1’in fiziksel 20, basılı 18. sayfasındaki omurilik kesiti ve efektör bağlantısı karşılaştırıldı. Ön kök kesintisi özgün öğretim sorusunun verdiği koşuldur.

İpucu, iki okun başlangıcını tablodan buldurur. Çözüm sırasıyla arka kökü, ön kökteki kesintiyi ve iki yolun sonucunu gösterir. Yardım kaydı görünümden önce kaydedilir, çevrimdışı yenilemeden sonra aynı kademe geri gelir. Eski soru ve yardım sürümlerine uyumsuz figür bağlanmaz. İlk 320 px denetiminde çakışan etiketler yeniden yerleştirildi. Son çalışmada 4 birim ve 2 gerçek tarayıcı akışı geçti. [Omurilik dersi](https://kaansavukduran.github.io/yksmania/#/lesson?id=sinir-sistemi-omurilik) · [Tarayıcı kabulü](../tests/e2e/spinal-root-figures607.spec.ts)

## Sarkomerde kısalan aralık ve sabit A bandı

2026 AYT Fen Bilimleri 28’in fiziksel 46. ve basılı 44. sayfasındaki şekil üç aralık gösterir. I işareti iki Z çizgisi arasını, II yalnız kalın filamentli iç alanı, III kalın filamentin tamamını kapsar. Kasılmada yalnız III değişmez. Fiziksel 50’deki anahtar B. TTKB fiziksel 216’daki 11.1.2.1(b) görsel öğretimle ilişkilidir. [Resmî kitapçık](https://dokuman.osym.gov.tr/pdfdokuman/2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf#page=46)

0.622.0’da Kas Doku’nun mevcut özgün sorusu iki Z sınırı ve filamentleri kökte çizer. İpucundan sonra iki adım, kısalan Z aralığı ile değişmeyen A bandını ortak ölçekte gösterir. Kartın metni, seçenek sırası ve cevabı korundu. 320 pikselde klavye, büyük yazı ve çevrimdışı yenileme denendi. Yardım açıldıktan sonra cevap yardımlı kaydedildi. İçerik kontrolü, 29 birim kontrolü ve iki tarayıcı akışı geçti.

## RNA polimeraz ve açılan DNA bölgesi

2026 AYT Fen Bilimleri 36’nın fiziksel 47. ve basılı 45. sayfasında DNA’nın yerel olarak açıldığı ve RNA’nın uzadığı görülür. Fiziksel 50’deki anahtar C. TTKB fiziksel 221’deki 12.1.2.1(b) protein sentezini görsel öğelerle açıklar. [Resmî kitapçık](https://dokuman.osym.gov.tr/pdfdokuman/2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf#page=47)

0.623.0’da özgün çizimin üç adımı açılan bölgeyi ilerletir. Enzim geçince DNA iplikleri yeniden eşleşir. RNA’nın 5′ ucu sabit kalır ve 3′ ucu uzar. Ders, ayrı Kopya Kağıdı ve Ribozomun Kopya Masası hikâyesi aynı modeli kullanır. Yeni çözümlü örnek, kalıbın okunma yönünü RNA’nın uzama yönüyle karşılaştırır. 320 piksel ve büyük yazıda üç akış çevrimdışı denendi, figür yerleşimi ve kayıt bütünlüğü kontrol edildi. İçerik kontrolü, 25 birim kontrolü ve tarayıcı akışı geçti.

## Kodon ile antikodonun okuma yönü

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 41 ve 43. sayfaları, basılı 161 ve 163, metin ve görsel olarak incelendi. 43. sayfadaki başlama çiziminde mRNA 5′→3′ yönünde, karşısındaki antikodon 3′→5′ yönündedir. Uygulama aynı üçlüyü iki farklı okuma yönünde üç adımla gösterir. Çizim bazların sırasını ayırır. Ribozomun yapısını modellemez. UGA karşılaştırması standart genetik kod içindir.

Mevcut örnekte 5′AUG3′ ile 3′UAC5′ hizalanır. İkinci adım aynı antikodonu 5′CAU3′ biçiminde yazar. Ders, ayrı Kopya Kağıdı ve Aion hikâyesinde 320 px, klavye, çevrimdışı açılış ve öğrenme kaydı kontrol edildi. [TTKB 12.1.2.1](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=221)

## Polizom · paylaşılan mRNA ve ayrı polipeptitler

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 44. sayfası, basılı 164, sonlanma çizimini ve aynı mRNA üzerindeki dört ribozomu gösteren polizom çizimini içerir. Mevcut özgün alıştırma üç ribozom kullanır. Soru kökünde tek mRNA ve üç ribozom görünür. İpucu şablonun ve ribozomların yerini okutur. Aynı eski üç çözüm adımı şablonu sayar, ribozomlara ayrı bağlanan zincirleri gösterir ve biten ürünlerin aynı diziyi taşımasını açıklar.

Soru kimliği, metni, seçenek sırası ve eski yardım kaydı korundu. Değişen yardım sırasına eski çizim bağlanmaz. 320 px, %200 arayüz ve %150 yazı boyutunda kök, ipucu, üç çözüm adımı ve yardım kaydının çevrimdışı yeniden açılışı denendi. Polizomun mevcut çözümlü örneği Kopya Kağıdı’ndaki çizime de bağlı. [TTKB 12.1.2.1](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=221)

## İnsan Fizyolojisi Kopya Kağıtlarında bölüm çizimleri

0.634 çalışmasında 2026 TTKB’nin fiziksel 215–220. sayfalarına bağlı 39 konunun Kopya Kağıdı bölümünde, konu anlatımıyla aynı seçilebilir çizim açılır. Sinir sisteminin dalları, göz katmanları, sindirim bilançosu, dolaşım ve üremedeki sıra gibi ilişkiler ilgili bölümün sayıları ve terimleriyle gösterilir. Çizimlere ait bilimsel koşullar ve açıklamalar konu anlatımındaki modelden gelir.

39 eşleşme birim düzeyinde sınandı. Dört tarayıcı testinde 39 çizim çevrimdışı, 320 pikselde, klavyeyle, %200 arayüz ve %150 yazı boyutuyla açıldı. Etkileşim öğrenci ilerlemesini değiştirmedi. [Fizyoloji denetimi](../tests/e2e/physiology-sheet-figures634.spec.ts) · [Resmî konu listesi](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=215)

## Kalıtım, enerji ve bitki biyolojisi Kopya Kağıtları

0.635 çalışmasıyla rekabet ve ekoloji, nükleotit ile DNA eşlenmesi, enerji dönüşümleri ve bitki dokuları dahil 24 Kopya Kağıdı bölümü aynı başlığı anlatan ders çizimine bağlandı. Örneğin kök boyuna kesitinde bölünme, uzama ve olgunlaşma bölgeleri, su taşınmasında ise MPa cinsinden iki su potansiyeli karşılaştırılır. [Resmî konu listesi](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=220) · [Kopya Kağıdı denetimi](../tests/e2e/ayt-biology-sheet-figures635.spec.ts)

İdeal DNA kopya sayımı grafiğinde bir başlangıç kopyasının log₂ değeri sıfırdır. İlk durum yatay eksende bir nokta, sonraki durumlar döngü sayısına göre yükselen çubuklar olarak gösterilir. Grafikte 0–10 arasındaki iki uç klavyeyle açıldı. 24 figür 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı çalıştı. Öğrenci ilerleme kayıtları figür etkileşiminden önce ve sonra aynıydı. [Biyoteknoloji Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-333)

## Gövdede ikincil büyüme ve periderm

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 79. sayfası, basılı 199, gövdenin kalınlaşma basamaklarını ve mantar kambiyumunun iki yönlü üretimini gösterir. Ders ve Kopya Kağıdı aynı etkileşimli kesiti kullanır. Kesitte önce genç gövde, sonra etkin damar kambiyumu, son olarak genişleyen odun ve dış periderm görülür.

Çözümlü örnek, damar kambiyumundan içe doğru gelişen ikincil ksilemi ve dışa doğru gelişen ikincil floemi, daha dıştaki mantar kambiyumunun ürünlerinden ayırır. Şema odunsu gövdede tipik oluşumu gösterir. Bazı gövdelerde yeni mantar kambiyumları daha içte oluşabilir. Her bitki aynı dokuları aynı sırayla oluşturmaz.

0.655.0 adayında iki yüzey 320 pikselde, %200 arayüz ve %150 yazıyla klavyeden ve çevrimdışı yeniden açılışta sınandı. Üç gövde evresi ve peridermin iki yönü açıldı. Figürle etkileşim öğrenci kaydını değiştirmedi. 11 birim kontrolü ve bir tarayıcı akışı geçti. [Tarayıcı denetimi](../tests/e2e/wood-growth655.spec.ts)

## Yıllık halkaların hücre ve gövde ölçeği

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 80. sayfası, basılı 200, mikroskop kesitindeki hücre farkını odunsu gövdedeki halkalarla ilişkilendirir. Uygulamada lisansları doğrulanmış iki ayrı gözlem örneği kullanılır. Sarıçam mikroskop fotoğrafı erken ve geç odun hücrelerini, bütün gövde fotoğrafı ise merkezden dışa doğru görülen bantları inceletir. [Taxelson, kamu malı](https://commons.wikimedia.org/wiki/File:Earlywood-latewood_PISY.jpg) · [Arnold Paul, CC BY-SA 2.5](https://commons.wikimedia.org/wiki/File:Tree_rings.jpg)

Ders ve Kopya Kağıdı mevcut çizimde bir ile beş büyüme dönemini seçtirir. Gerçek fotoğraflarda genişlik ve görünüm değişir. Yaş hesabı için örneğin yıllık düzeni, eksik veya yalancı halkalar ve kesitin yüksekliği bilinmelidir.

0.657.0 adayında altı birim kontrolü ve üç çevrimdışı tarayıcı akışı geçti. Her iki fotoğrafın yakınlaştırma ve klavye odağı öğrenci kayıtlarını değiştirmedi. Ekran görüntüsü denetimi, 320 pikselde büyük yazıyla yakınlaştırma değerinin son rakamının örtüldüğünü gösterdi. [Tarayıcı denetimi](../tests/e2e/annual-ring-photos657.spec.ts)

0.658.0 çalışmasında dar diyaloglarda yakınlaştırma yüzdesi kendi satırına alındı. Aynı tarayıcı denetimi, yazı büyüklüğünü koruyarak tüm rakamların ayrılan alana sığdığını doğruladı. Meristem ve yaş halkası görüntüleyicilerinin iki çevrimdışı tarayıcı akışı geçti.

## Yaprak kesitinde mezofil ve stoma

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 81. sayfası, basılı 201, palizat ve sünger parankimasını aynı yaprak kesitinde üst ve alt epidermis arasında gösterir. 0.659.0 çalışmasında özgün çizim önce iki epidermis arasındaki mezofili, sonra iki parankima tipindeki örnek kloroplastları, son olarak alt epidermisteki stomadan hücreler arasına uzanan hava yolunu gösterir. Kloroplast noktaları ölçüm veya hücre başına sayım verisi taşımaz.

Ders, Kopya Kağıdı ve Aion’un Yaprak Desteğinin Esnek Direği bölümünde aynı çizim açılır. 320 pikselde %200 arayüz, %150 yazı ve hareket azaltma açıkken üç aşama klavyeden, çevrimdışı olarak denendi. Yerleşim kontrolü ve ekran görüntüsü incelemesi geçti. Öğrenme kaydı figür açılışından etkilenmedi. Yedi birim kontrolü ve iki tarayıcı akışı geçti. [Tarayıcı denetimi](../tests/e2e/mesophyll659.spec.ts)

## Depo parankiması ve kollenkimada iki çeper biçimi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 82. sayfası, basılı 202, patatesin depo parankimasını ve iki kollenkima biçimini mikroskop görüntüleriyle gösterir. Ders ve Kopya Kağıdı dört depo örneğini karşılaştırır. Yerel fotoğraflarda patatesteki nişasta taneleri ve nane gövdesindeki köşe kollenkiması büyütülebilir. Üç adımlı şema köşe kalınlaşmasını, organ yüzeyine paralel levha kalınlaşmasından ayırır. [Patates, Aleromjar1403](https://commons.wikimedia.org/wiki/File:Potato_amyloplasts_stained_with_Lugol%E2%80%99s_solution.jpg) · [Nane, Spencer Llerandi](https://commons.wikimedia.org/wiki/File:Mentha_angular_collenchyma.jpg)

Levha kollenkimasının gerçek mürver kesiti için Vigo Üniversitesinin atlas sayfası incelendi. Bu gözlem referansı çevrimiçi kaynaktadır. Uygulama içindeki çevrimdışı levha karşılığı özgün öğretim şemasıdır. [Üniversite atlası](https://mmegias.webs.uvigo.es/02-english/1-vegetal/v-imagenes-grandes/colenquima_laminar.php)

0.660.0 çalışmasında üç birim kontrolü ve iki tarayıcı akışı geçti. Tablo, iki fotoğraf, şema, fotoğraf kapatınca klavye odağı ve çevrimdışı yeniden açılış 320 pikselde, %200 arayüz ve %150 yazıyla sınandı. [Tarayıcı denetimi](../tests/e2e/ground-tissue660.spec.ts)

## Destek lifleri ve taş hücreleri

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 83. sayfası, basılı 203, floem çevresindeki destek liflerini ve ayvada taş hücrelerini ayrı mikroskop kesitlerinde gösterir. Uygulamada aynı iki gözlem rolü, ayçiçeğinde floem lifleri ve armutta taş hücreleriyle işlenir. Ayçiçeği enine kesiti liflerin demetin dışındaki yerini, armut kesiti ise kalın çeperli hücre kümelerini gösterir. Lif uzunluğu için boyuna görünüm, hücre çeperi ve doku farkı için seçilebilir karşılaştırma tablosu kullanılır. [Ayçiçeği gözlemi](https://commons.wikimedia.org/wiki/File:Herbaceous_Dicot_Stem_Vascular_Bundle_in_Older_Helianthus_(35053073093).jpg) · [Armut gözlemi](https://commons.wikimedia.org/wiki/File:Sclereids_in_Pyrus_pear_(36452689110).jpg)

0.661.0 çalışmasında dört birim kontrolü ve iki tarayıcı akışı geçti. Hem ders hem Kopya Kağıdı 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı sınandı. İki fotoğrafın klavye odağı ve tablonun hücreleri doğrulandı. [Tarayıcı denetimi](../tests/e2e/support-cells661.spec.ts)

## Açık ksilem damarı nasıl oluşur?

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 84. sayfası, basılı 204, iletim demetinin mikroskop görünümünü ve trake elemanlarının oluşumunu gösterir. Aynı ayçiçeği kesiti, iletim dokusunda ksilem ile floemi bulmak için yeniden kullanılır. Yeni üç adımlı çizim canlı öncülleri, ligninli yan çeperi ve uç açıklıklarını ayrı gösterir. [Ayçiçeği kesiti](https://commons.wikimedia.org/wiki/File:Herbaceous_Dicot_Stem_Vascular_Bundle_in_Older_Helianthus_(35053073093).jpg)

Trake elemanlarının yan çeperleri destek için kalır. Uç açıklıkları damar lümenlerini birleştirir. Trakeitlerde su, hücreler arasındaki geçitlerden aktarılır. Yukarı akış oku yalnız kökten sürgüne su taşınan örneği gösterir. [OpenStax · Stems](https://openstax.org/books/biology-2e/pages/30-2-stems) · [Ksilem farklılaşması](https://pmc.ncbi.nlm.nih.gov/articles/PMC4622721/)

0.662.0 çalışmasında üç birim kontrolü ve iki çevrimdışı tarayıcı akışı geçti. Ders, Kopya Kağıdı ve Aion hikâyesindeki üç adım, 320 pikselde %200 arayüz ve %150 yazıyla klavyeden açıldı. Üç çizim okunaklı ve öğrenci kaydı etkileşimden etkilenmedi. [Tarayıcı denetimi](../tests/e2e/xylem-formation662.spec.ts)

## Kalburlu plaka ve arkadaş hücresi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 85. sayfası, basılı 205, kalburlu borunun olgunlaşmasını ve iletim elemanlarının karşılaştırmasını gösterir. Üç adımlı çizimde önce çekirdekli öncüller, sonra uç plakadaki gözenekler, son olarak arkadaş hücresine uzanan yan plazmodezmalar görülür. Olgun boru elemanı canlı kalır ve çekirdeğini yitirir. Arkadaş hücresi metabolik destek sağlar. Ayrı tablo, ksilem ile floemi çeper, canlılık, bağlantı ve taşınan madde üzerinden karşılaştırır. [OpenStax · Transport of Water and Solutes in Plants](https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants)

0.663.0 çalışmasında dört birim kontrolü ve iki tarayıcı akışı geçti. Ders ve Kopya Kağıdı 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı sınandı. Klavyeyle açılan üç çizimde etiketler okunaklı kaldı ve öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/phloem-evidence663.spec.ts)

## Yaprak yüzeyini mikroskopta okumak

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 86. sayfası, basılı 206, bir yaprak kesitinde kütikulayı ve iki epidermis tabakasını işaretler. İki ayrı 400× gözlem uygulamada üst yüzeydeki kütikulayı ve alt yüzeydeki stoma açıklıklarıyla hava boşluklarını gösterir. Öğrenci boyalı kesitteki konumu doku çizimiyle karşılaştırabilir. Yaprak yüzeylerinde stoma dağılımının türe ve yaşam ortamına göre değiştiği anlatılır. [Üst epidermis](https://commons.wikimedia.org/wiki/File:Cuticle_overlying_upper_epidermis_in_mesophyte_leaf_(35103215772).jpg) · [Alt epidermis](https://commons.wikimedia.org/wiki/File:Stomata_in_lower_epidermis_of_mesophyte_leaf_(34634953011).jpg)

0.665.0 çalışmasında ders ve Kopya Kağıdı 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı sınandı. İki CC0 fotoğraf klavyeden büyütüldü. Stoma modeli mevcut Kopya Kağıdı bölümüne de bağlandı ve öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/leaf-epidermis665.spec.ts)

## Stomalar ve bitki tüylerinin görevleri

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 87. sayfası, basılı 207, stomayı yüzeyden gösterir ve bitki tüylerini üç gözlemle karşılaştırır. Uygulamadaki ayrı gözlemler telgraf çiçeğinde bekçi hücresi çiftini, gövde tüyünde enine çeperleri, biberde salgı tüylerinin yerini ve Arabidopsis kökünde emici tüylerin uçtan geride başladığını gösterir. Kök görüntüsünün 200 µm ölçek çubuğu korunur. Telgraf çiçeği görüntüsünde ölçülmemiş bir boyut verilmez. Beş işlevi karşılaştıran tablo derste ve Kopya Kağıdı’nda seçilebilir. [Stoma](https://commons.wikimedia.org/wiki/File:Stomata_of_Tradescantia_spathacea_leaves.jpg) · [Gövde tüyü](https://commons.wikimedia.org/wiki/File:Impatiens_glandulifera_trichome_from_a_stem_peel.jpg) · [Salgı tüyü](https://commons.wikimedia.org/wiki/File:Capsicum_eshbaughii_glandular_trichomes.jpg) · [Emici tüyler](https://commons.wikimedia.org/wiki/File:Arabidopsis_root_hairs.jpg)

0.666.0 çalışmasında iki birim ve iki tarayıcı kontrolü geçti. Dört görsel iki öğrenci ekranında, 320 pikselde %200 arayüz ve %150 yazıyla çevrimdışı açıldı. Görsel yakınlaştırma klavyeden çalıştı ve öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/leaf-surface666.spec.ts)

## Yaprak ve gövde yüzeyindeki geçitler

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 88. sayfası, basılı 208, yaprak kenarındaki gutasyon damlalarını, güldeki emergensi ve odunsu gövdedeki lentiselleri fotoğraflarla gösterir. Üç gözlem uygulamada ilgili bölümün içinde açılır. Damlanın kaynağı ve çıkıntının doku kökeni fotoğrafın yanında açıklanır. [Çilek](https://commons.wikimedia.org/wiki/File:Guttation_on_strawberry_leaves_02.jpg) · [Gül](https://commons.wikimedia.org/wiki/File:Rose_prickle.jpg) · [Üvez](https://commons.wikimedia.org/wiki/File:Lenticels_on_Rowan_bark,_Chapeltoun,_North_Ayrshire.jpg)

Stoma, hidatot ve lentisel karşılaştırması seçilebilir tabloda kalır. Ayrı üç adımlı çizim bekçi hücrelerinin arasını, yaprak ucuna sıvı taşıyan ksilemi ve peridermdeki gaz yolunu gösterir. Lentiselde gaz alışverişi ile bir miktar su buharı çıkışı ayrı anlatılır. 0.667.0 çalışmasında iki birim ve iki tarayıcı kontrolü geçti. Üç yeni fotoğraf, tablo ve çizimler 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı açıldı. [Tarayıcı denetimi](../tests/e2e/surface-passages667.spec.ts)

## Kazık ve saçak kökü bütünüyle karşılaştırmak

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 89. sayfası, basılı 209, iki kök düzenini ve kök ucunun korunmasını gösterir. Derste ve Kopya Kağıdı’nda hasat edilmiş havuçta kalın ana eksen, soğanda gövde tabanından çıkan ince kökler incelenir. Kök ucu için mevcut kaliptra çizimi de Kopya Kağıdı’nda erişilebilir. [Havuç gözlemi](https://commons.wikimedia.org/wiki/File:Harvested_carrot.jpg) · [Soğan gözlemi](https://commons.wikimedia.org/wiki/File:OnionBulbRoots.jpg)

Özgün alıştırmada A ve B kökleri aynı şemada gösterilir. İpucu, ince köklerin nereden çıktığına baktırır. Adım adım çözüm önce her örneğin bağlantısını, sonra kök tipini açıklar. 0.668.0 çalışmasında iki birim ve bir gerçek tarayıcı akışı geçti. Soru çizimi, ipucu, çözüm ve iki fotoğraf 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı açıldı. İlk tarayıcı denetiminde çizimin üstüne taşan etiketler düzeltildi. Yardımlı cevap kaydı yeniden açılışta korundu. [Tarayıcı denetimi](../tests/e2e/root-types668.spec.ts)

## Kökün merkezinde yıldız mı, öz mü?

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 90. sayfası, basılı 210, kökün katmanlarını ve iki kök tipinin iletim dokularını mikroskop kesitleriyle karşılaştırır. Derste ve Kopya Kağıdı’nda mısırın öz çevresindeki damarları ile genç düğün çiçeğinin merkezî ksilem kolları ayrı gözlemler olarak incelenir. İki fotoğrafın büyütmesi farklıdır. Yandaki şemalar epidermis, korteks, endodermis, periskl, ksilem ve floemi ayırır. Genç bir kesitte damar kambiyumunun her zaman belirgin olması beklenmez. [Mısır, 100×](https://commons.wikimedia.org/wiki/File:Monocot_Root_Zea_(34745602191).jpg) · [Düğün çiçeği, 40×](https://commons.wikimedia.org/wiki/File:Young_Herbaceous_Dicot_Root_Ranunculus_(34745654101).jpg) · [OpenStax, Roots](https://openstax.org/books/biology-2e/pages/30-3-roots)

0.669.0 çalışmasında fotoğraflar ve iki şema 320 pikselde, %200 arayüz ve %150 yazıyla, iki öğrenci ekranında çevrimdışı doğrulandı. Görüntüleyiciler klavyeden açıldı ve kapanınca odak geri geldi. Biyolojide ilgili üç birim kontrolü ve iki uygulama yüzeyini kapsayan tarayıcı akışı geçti. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/root-cross-section669.spec.ts)

## Otsu, odunsu ve depo gövdeyi gözlemlemek

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 91. sayfası, basılı 211, iki otsu örnek, elma ağacı ve patates yumrusunu gösterir. Uygulamada buğday ve kır papatyası, otsu gövdenin farklı çenek gruplarında görüldüğünü gösterir. Elma fotoğrafında kabuklu eksen ve dallanma, patates fotoğrafında yumru ile ince yer altı gövdesinin bağlantısı seçilebilir. [Buğday](https://commons.wikimedia.org/wiki/File:Structure_of_a_winter_wheat_plant_-_geograph.org.uk_-_2944892.jpg) · [Papatya](https://commons.wikimedia.org/wiki/File:Bellis_perennis_full_plant.jpg) · [Elma](https://commons.wikimedia.org/wiki/File:Apple_tree_trunk_and_boughs_Gibberd_Garden_Harlow_Essex_England_01.jpg) · [Patates](https://commons.wikimedia.org/wiki/File:Solanum_tuberosum_15-p.bot-solana.tuber-26.jpg)

0.671.0 çalışması mevcut düğüm modelini Kopya Kağıdı’na da bağladı. Bir birim kontrolü ve bir tarayıcı akışı geçti. Dört fotoğraf ve ayarlanabilir düğüm sayısı, iki öğrenci ekranında 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı açıldı. Sekiz düğüm arasında yedi aralık gösterildi. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/stem-habit671.spec.ts)

## Sürgün izleri ve iki gövde kesiti

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 92. sayfası, basılı 212, bir sürgünde tomurcuk, yaprak izi ve büyüme dönemlerini gösterir. Üç adımlı çizim önce tepe ve yaprak koltuğunu, sonra pul izleri arasındaki büyüme bölümünü, son olarak bir düğümde kalan yaprak izini açar. Searsia fotoğrafında kapalı yanal tomurcuk ve gelişmiş yan sürgün aynı örnekte görülebilir. [Yaprak koltuğu gözlemi](https://commons.wikimedia.org/wiki/File:Searsia_angustifolia_(Rhus_angustifolia)_axillary_bud,_also_shoot_in_axil_of_trifoliate_leaf_5584.jpg)

Ayrı 40× kesitlerde mısırın dağınık demetleri ve genç ayçiçeğinin öz çevresindeki demet halkası incelenir. Eşlik eden çizimler ksilem ile floemin merkez ve dış taraf ilişkisini açıklar. [Mısır gövdesi](https://commons.wikimedia.org/wiki/File:Monocot_Stem_Zea_(35754019861).jpg) · [Ayçiçeği gövdesi](https://commons.wikimedia.org/wiki/File:Herbaceous_Dicot_Stem_Young_Helianthus_(34731656652).jpg) · [OpenStax, Stems](https://openstax.org/books/biology-2e/pages/30-2-stems)

0.672.0 çalışmasında gövde birim denetimi ve bir tarayıcı akışı geçti. Üç gerçek fotoğraf ve üç çizim, iki öğrenci ekranında 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı sınandı. Çizim adımları ve fotoğraf görüntüleyicileri klavyeyle açıldı. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/stem-bud672.spec.ts)

## Yaprağın ayası, damarları ve gövdeye bağlantısı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 93. sayfası, basılı 213, basit ve bileşik yaprağı, iki damar düzenini ve iki gövde bağlantısını gösterir. Rondo üzüm yaprağında loplar aynı ayaya bağlıdır ve ince damarlar dallanır. Yalancı akasyada ayrı yaprakçıklar bir eksene bağlanır. İki mısır fotoğrafı, paralel damarları ve gövdenin çevresine sarılan kını ayrı gösterir. [Asma](https://commons.wikimedia.org/wiki/File:Vitis_vinifera_Rondo_leaf.jpg) · [Yalancı akasya](https://commons.wikimedia.org/wiki/File:Robinia_pseudoacacia_leaf.JPG) · [Mısır damarları](https://commons.wikimedia.org/wiki/File:Starr-110731-8141-Zea_mays-habit_cv_JB_White_backlit_leaf-Hawea_Pl_Olinda-Maui_(22735175163).jpg) · [Mısır kını](https://commons.wikimedia.org/wiki/File:Zea_mays_convar._saccharata_leaf_sheet,_bladschede_suikermais.jpg)

İki adımlı çizim sap, kın, düğüm, aya ve yaprak koltuğundaki tomurcuğu karşılaştırır. 0.673.0 çalışmasında bir birim ve bir tarayıcı kontrolü geçti. Dört fotoğraf ve iki çizim ders ve Kopya Kağıdı’nda, 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı sınandı. Altı ekran görüntüsü incelendi. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/leaf-outer673.spec.ts)

## Yaprak kesitinde doku ve su koşulları

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 94. sayfası, basılı 214, yaprak dokularını kesitte ve büyütmede gösterir. Dört adımlı perspektif çizim önce kütikula ile üst ve alt epidermisi, sonra mezofil hücrelerini, ardından ksilem ve floemi, son olarak stomadan hava boşluklarına uzanan yolu açar. İki gerçek leylak kesiti bütün yaprağın damara göre konumunu ve damar içindeki hücreleri gösterir. 400× fotoğraf anatomik üst yüz üste gelecek şekilde çevrildi. [Leylak kesiti](https://commons.wikimedia.org/wiki/File:Mesophyte_leaf_Syringia_(34850169936).jpg) · [Leylak damarı](https://commons.wikimedia.org/wiki/File:Vascular_bundle_in_mesophyte_leaf_Syringia_(34850170846).jpg) · [OpenStax, Leaves](https://openstax.org/books/biology-2e/pages/30-4-leaves)

Kaynak tablosundaki 11 özellik seçilebilir tabloda yetişme koşullarıyla birlikte açıklanır. Küçük aya, kalın kütikula veya stomaların farklı saatlerde açılması bazı türlerde gözlenen uyumlardır. Bölümde kök tipinin ve stoma konumunun yalnız ortamdan çıkarılamayacağı da örneklenir.

0.674.0 çalışmasında yedi birim kontrolü geçti. İlk tarayıcı denetimi tablonun satır başlıklarını erişilebilir olarak bildirmediğini gösterdi. Özellik hücreleri satır başlığına bağlandı. Yeniden yapılan denetimde hem ders hem Kopya Kağıdı’nda dört adım, iki fotoğraf ve on bir satırlı tablo 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı geçti. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/leaf-section674.spec.ts)

## Hormon yanıtını bir deneyle ayırmak

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 95. sayfası, basılı 215, bitki hormonlarını ve oksin uygulanan örnekleri gösterir. Uygulamada beş adımlı model, her hormon için bir hedef dokuya ve ölçülen olaya odaklanır. Oksin, giberellin, sitokinin, absisik asit ve etilenin etkileri örnek organ ve koşulla birlikte okunur.

An ve arkadaşlarının Biloxi yaban mersini deneyinde aynı çeşidin su verilen kontrolü ve IBA uygulanan çelikleri karşılaştırılır. Şekil 1a ve 1b ayrı büyütülür. Fotoğraflardaki 2 cm ve 5 mm ölçek çubukları korunur. Köklenen çeliklerin oranı ve çelik başına kök sayısı artmıştır. Ortalama kök uzunluğu için anlamlı fark gösterilememiştir. Bu üç sonuç ayrı ve ekran okuyucuyla ilişkilendirilmiş tablo satırlarında yer alır. [An ve ark., 2020, Şekil 1, CC BY 4.0](https://doi.org/10.1186/s12870-020-02398-0)

0.675.0 çalışmasında iki ilgili birim kontrolü ve bir gerçek tarayıcı akışı geçti. İki fotoğraf, beş model adımı ve üç sonuç satırı, ders ve Kopya Kağıdı’nda 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı açıldı. Kullanıcı kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/auxin-experiment675.spec.ts)

## Giberellin, yanal tomurcuk ve su kısıtı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 96. sayfası, basılı 216, giberellin uygulanan bitkilerde uzamayı ve sitokininle ilişkili yan sürgün gelişimini görselleştirir. Leng ve arkadaşlarının tatlı mısır deneyinden, aynı mısır hattının dört grubunu ve 5 cm ölçeğini gösteren Şekil 4A kullanılır. Şekil 4B’de mesokotil uzunluğu ve çıkış oranı ayrı okunur. İki GA₃ grubunun mesokotili kontrolden daha uzun. Çıkış oranında kontrolle anlamlı fark yalnız 20 mg/L grubunda gösterildi. [Leng ve ark., 2023, Şekil 4, CC BY 4.0](https://doi.org/10.3390/cimb45010015)

Gerçek Searsia fotoğrafında kapalı tomurcuk ve gelişen yan sürgün gözlenir. Fotoğraf üzerindeki bitkide sitokinin ölçümü yapılmış sayılmaz. ABA şeması su stresinde iyon ve su çıkışından stoma açıklığının daralmasına uzanan ilişkiyi gösterir. [JonRichfield, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Searsia_angustifolia_(Rhus_angustifolia)_axillary_bud,_also_shoot_in_axil_of_trifoliate_leaf_5584.jpg)

0.676.0 çalışmasında iki birim kontrolü ve bir gerçek tarayıcı akışı geçti. İki fotoğraf, sonuç tablosu ve ABA şeması hem derste hem Kopya Kağıdı’nda 320 pikselde, %200 arayüz ve %150 yazıyla, klavyeyle ve çevrimdışı denendi. Üç ekran görüntüsü incelendi. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/plant-hormone676.spec.ts)

## Sonbahar gözlemi ve etilenle taç yaprak dökülmesi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 97. sayfası, basılı 217, sonbahar görünümü ve çiçek dökülmesi karşılaştırması içerir. Park fotoğrafında renk değiştiren ve düşen yapraklar gözlenir. Han ve arkadaşlarının Tineke gülü deneyinden Şekil 1A, dört grubu aynı zaman ekseninde ve özgün 10 cm ölçeğiyle gösterir. Etilen grubunda taç yapraklar yaklaşık dördüncü gün, su kontrolünde yedinci gün, iki uygulamanın birlikte olduğu grupta dokuzuncu gün tamamen dökülür. Etilen yanıtının baskılandığı grupta solma ve kuruma görülürken tam dökülme gözlenmez. [Sonbahar fotoğrafı, Nenad Stojkovic, CC BY 2.0](https://commons.wikimedia.org/wiki/File:Autumn_park_road_with_fallen_leaves._(50688150541).jpg) · [Han ve ark., 2024, Şekil 1A, CC BY 4.0](https://doi.org/10.3390/plants13131718)

İki adımlı çizim kapalı ortamı ve hava değişimini aynı etilen üretimi üzerinden karşılaştırır. 0.677.0 çalışmasında üç birim kontrolü ve bir gerçek tarayıcı akışı geçti. İki fotoğraf, semantik sonuç tablosu ve model iki okuyucuda çevrimdışı çalıştı. 320 pikselde %200 arayüz, %150 yazı, fotoğrafta %300 yakınlaştırma ve klavyeyle kaydırma denendi. Öğrenci kaydı değişmedi. İlk çalışma eski önizlemenin portunu kullandığı için geçersizdi. Sonraki denetim güncel HTML ve servis çalışanını bayt düzeyinde karşılaştırdı. [Tarayıcı denetimi](../tests/e2e/ethylene677.spec.ts)

## Koleoptilde ışık, sinyal ve büyüme yönü

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 98–99. sayfaları, basılı 218–219, önce yedi ışık düzeneğini, sonra karanlıkta altı Went adımını gösterir. İki karşılaştırma tablosu, çizimlerle aynı düzenek bilgilerini kullanır. Saydam ve opak uç başlıkları ışık algısını sınar. Ucu açık alt kılıf, ışığın algılandığı uç ile daha aşağıda kıvrılan bölgenin rolünü gösterir. Jelatinle mikanın karşılaştırılması bu düzeneklerde sinyalin geçişini sınar. [Darwin ve Darwin, 1880](https://darwin-online.org.uk/converted/published/1880_Movement_F1325/1880_Movement_F1324.html) · [Boysen-Jensen, 1913](https://doi.org/10.1111/j.1438-8677.1913.tb06990.x)

Went modelinde uç ve oksinsiz agar kontrolleri, uçtan agara sinyalin aktarılması ve agarın üç yerleşimi ayrı adımlardır. Ortadaki oksinli agar düz uzama, yandaki agar karşı tarafa kıvrılma oluşturur. Uçtan tabana yönlü taşıma, yerçekimi yönünde pasif akışla açıklanmaz. Gravitropizma çiziminde bitki yatay konumdan büyümeye geçerken yerçekiminin oku aşağı yönlü kalır. [Went, 1928](https://natuurtijdschriften.nl/pub/552385/)

0.679.0 çalışmasında birim kontrolü ve gerçek tarayıcı akışı geçti. Yedi ışık, altı karanlık ve iki gravitropizma adımı ders ile Kopya Kağıdı’nda 320 pikselde, %200 arayüz ve %150 yazıyla klavyeden çevrimdışı açıldı. İki karşılaştırma tablosunun satır ilişkileri doğrulandı. Yedi ekran görüntüsü incelendi ve opak başlığın görünümü güçlendirildikten sonra akış yeniden geçti. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/coleoptile679.spec.ts)

## Kök yönelimi, destek ve çiçeğin açılması

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 100. sayfası, basılı 220, köklerde üç yönelme, yara dokusu, asmanın desteğe sarılması ve akşamsefasının açılması için ayrı görseller içerir. Üç adımlı kök çizimi ile karşılaştırma tablosu nem farkını, uygun mineral bölgesini ve aşırı tuz bölgesini örnekler. Tuz karşılaştırmasında su potansiyeli de denetlenir.

Meşe fotoğrafında yara kenarındaki yeni doku, asma fotoğrafında tel çevresindeki sülük sarmalları görülür. Akşamsefası görselleri aynı zaman atlamalı çekimin 0,2. ve 31. saniyesinden alınan karelerdir. Gözlenen olay çiçeğin açıklığının artmasıdır. Çekim anlarının gerçek saati ve geçen doğal süre ölçülmemiştir. [Rosser1954, meşe yarası](https://commons.wikimedia.org/wiki/File:Oak_bark_%26_callus.jpg) · [Jules Verne Times Two, asma sülükleri](https://commons.wikimedia.org/wiki/File:Dried_grapevine_(Vitis_vinifera)_tendrils_on_trellis,_Ponte_de_Sor,_Portugal_(approx._GPS_location)_julesvernex2.jpg) · [Athulvis, akşamsefası](https://commons.wikimedia.org/wiki/File:4%27o_clock_plant_or_mirabilis_jalapa_flower_blossoming_time_lapse.webm)

0.680.0 çalışmasında iki birim kontrolü ve bir gerçek tarayıcı akışı geçti. İlk derlemede işlem bulut kaynak sınırında sonlandı. Yeniden derleme geçtikten sonra görsel ve tablo denetimi 320 pikselde, %200 arayüz ve %150 yazıyla ders ile Kopya Kağıdı’nda çevrimdışı yinelendi. Yedi ekran görüntüsü incelendi. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/plant-movement680.spec.ts)

## Termonasti, sismonasti ve yön ölçütü

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 101. sayfası, basılı 221, lalenin açıklığını, küstüm otu ve böcekkapanın kapanmasını, ayrıca tropizma ve nastinin karşılaştırmasını gösterir. Üç adımlı lale çizimi Azad ve arkadaşlarının karanlıkta ölçtüğü 5 °C → 20 °C → 5 °C sıcaklık sırasını ve gözlenen açılma ile kapanmayı kullanır. İki lale fotoğrafı açık ve dar çiçek örtüsü örnekleridir. Fotoğraflar farklı çiçeklere aittir ve çekim sıcaklıkları bilinmiyor. [Azad ve ark., 2004](https://doi.org/10.1093/pcp/pch069) · [Mari Helin-Tuominen, CC0](https://commons.wikimedia.org/wiki/File:Yellow_tulips_in_close-up_(Unsplash).jpg) · [Arz, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Tulip-inside-yellow.jpg)

Küstüm otu ve böcekkapanın önce ve sonra kareleri gerçek çekimlerden alındı. Küstüm otunda motor dokulardaki turgor değişimi, böcekkapanda ise uyarıdan sonra yaprak eğriliğinin hızla değişmesi açıklanır. Seçilebilir dört satırlı tablo, yön bağımlılığını, ilgili dokuyu, mekanizmayı ve hızın sınıflamadaki rolünü karşılaştırır. [Brandizzi, CC BY 2.5](https://commons.wikimedia.org/wiki/File:Mimosa_pudica_leaves_folding_when_touched_2.ogv) · [Mnolf, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Dionaea_muscipula_closing_trap_animation.gif) · [Forterre ve ark., 2005](https://doi.org/10.1038/nature03185)

0.681.0 çalışmasında üç birim kontrolü ve bir gerçek tarayıcı akışı geçti. Ders ve Kopya Kağıdı’nda üç sıcaklık adımı, dört fotoğraf ve tablo, 320 pikselde %200 arayüz ve %150 yazıyla klavye ve çevrimdışı sınandı. Yedi ekran görüntüsü incelendi. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/nasti-observation681.spec.ts)

## Fotoperiyodizm ve kesintisiz gece

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 102. sayfası, basılı 222, kısa ve uzun gün bitkilerini, çilek ve hardalın gelişim evrelerini ve karanlıkta ışık kesintisini karşılaştırır. Model, aynı 24 saat üzerinde 8 saat, 14 saat ve 7 saatlik en uzun kesintisiz karanlığı gösterir. Üçüncü senaryoda yarım saatlik ışık karanlığı 7 ve 6,5 saatlik parçalara böler. 10 saat eşiği öğretim örneğine aittir. Çilekte çeşit ve sıcaklık, gece kesintisinde de ışığın özellikleri yanıtı değiştirebilir. [Çilek çiçeklenmesi incelemesi, 2025](https://doi.org/10.1093/hr/uhae309) · [Beyaz hardal araştırması](https://pubmed.ncbi.nlm.nih.gov/19473326/)

Dört lisanslı fotoğraf, çilek ve beyaz hardalda yapraklı evre ile çiçeklenmeyi gösterir. Fotoğrafların çekimindeki ışık süreleri ölçülmemiştir. Üç satırlı semantik tablo kısa gün, uzun gün ve gün nötr gruplarını örneklerle karşılaştırır. [Alpsdake, çilek yaprakları](https://commons.wikimedia.org/wiki/File:Leaves_of_Fragaria_%C3%97_ananassa.JPG) · [Alpsdake, çilek çiçekleri](https://commons.wikimedia.org/wiki/File:Flowers_of_Fragaria_%C3%97_ananassa.JPG) · [Salicyna, hardal fidesi](https://commons.wikimedia.org/wiki/File:Sinapis_alba_2018-07-22_6920.jpg) · [LR0725, hardal çiçekleri](https://commons.wikimedia.org/wiki/File:Sinapis_alba_of_Farm_Tomita_04.jpg)

0.682.0 içerik çalışmasında iki birim kontrolü ve bir gerçek tarayıcı akışı geçti. Üç senaryo, dört fotoğraf ve tablo ders ile Kopya Kağıdı’nda 320 pikselde %200 arayüz ve %150 yazıyla klavyeden ve çevrimdışı kullanıldı. Yedi ekran görüntüsü incelendi. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/photoperiod-observation682.spec.ts)

## Kökten ksileme iki yol

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 103. sayfası, basılı 223, emici tüy, epidermis, korteks, endodermis, Kaspari şeridi ve iki radyal yolu aynı kesitte gösterir. Ders ve Kopya Kağıdı dört adımda dokuları, simplastı, apoplastı ve ksileme çıkışı gösterir. Düz ve kesikli çizgiler, duvar yolunun endodermis zarına dönmesini renk dışında da ayırır. Su, uygun su potansiyeli farkında osmozla geçebilir. İyon geçişi, elektrokimyasal farkın ve zar taşıyıcılarının etkisindedir. Seçilebilir tablo suyu ve iki mineral gereksinimi grubunu karşılaştırır. [Naseer ve ark., 2012](https://doi.org/10.1073/pnas.1205726109) · [Barberon ve Geldner, 2014](https://doi.org/10.1104/pp.114.246124)

İki birim kontrolü ve normal tarayıcı akışı geçti. Giriş oku emici tüyü izler hâle getirildikten sonra derleme ve 320 pikselde %200 arayüz, %150 yazı, çevrimdışı klavye akışı yeniden geçti. Son şeklin iki yolu ve etiketleri incelendi. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/radial-root-transport683.spec.ts)

## Kökün aldığı elementler ve kök ortaklıkları

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 104. sayfası, basılı 224, dokuz makroelementi, sekiz mikroelementi ve mikoriza ile nodülün gözlem fotoğraflarını içerir. İki erişilebilir tablo, alınan biçimleri element adlarıyla eşleştirir. Magnezyumun klorofildeki yeri ile demirin klorofil oluşumuna katkısı ayrıldı. Bor için nötre yakın koşullarda yaygın olan borik asit biçimi gösterildi. [Borda kök taşıması çalışması](https://pmc.ncbi.nlm.nih.gov/articles/PMC8136889/)

İki gerçek gözlem fotoğrafı beyaz ladinin kökleriyle ilişkili mantar ağını ve yonca kök nodüllerini gösterir. Görüntüler, su ve mineral geçişi veya azot bağlama hızı için ölçüm verisi vermez. İki birim kontrolü ve normal tarayıcı akışı geçti. Tablolar 320 piksel, %200 arayüz ve %150 yazıda ders ile Kopya Kağıdı’nda okundu. İki fotoğraf klavyeyle çevrimdışı büyütüldü, odak dönüşü ve öğrenci kaydı sınandı. [Silk666, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Mycorhizes-02.jpg) · [Sebas11tian, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Nitrogen_fixing_nodules_in_clover_roots.jpg) · [Tarayıcı denetimi](../tests/e2e/root-mineral-evidence684.spec.ts)

## Kök basıncı, yaprak damlaları ve kılcal yükselme

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 105. sayfası, basılı 225, kök basıncını, aslanpençesi yaprağındaki damlaları ve üç boruda kılcal yükselmeyi gösterir. Model, kökteki zar geçişini ksilem borusundaki toplu akıştan ayırır. Aslanpençesi fotoğrafında kenar dişlerinde sıralanan damlalar görülür. Damlaların başlangıç koşulları ve içeriği bilinmiyor. [Danny Steaven, CC BY 1.0](https://commons.wikimedia.org/wiki/File:Alchemilla234.jpg)

Sürgü üç borunun aynı temas açısını değiştirir. Örnek, 20 °C suyu, 0,25, 0,50 ve 1,00 mm iç yarıçapları ve ortak yükseklik ölçeğini kullanır. İdeal 0° koşulunda yaklaşık 5,9, 3,0 ve 1,5 cm, 90°’de aynı kap seviyesi gösterilir. Bu değerler denge yüksekliğidir. [IAPWS yüzey gerilimi](https://iapws.org/technical-guidance/release/Surf-H2O) · [Jurin bağıntısıyla kılcal yükselme](https://doi.org/10.1016/j.ijmultiphaseflow.2020.103210)

İki birim kontrolü ve bir gerçek tarayıcı akışı geçti. Ders ile Kopya Kağıdı’nda 0°, 60° ve 90° klavyeden seçildi. Üç kök basıncı adımı ve fotoğraf 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı açıldı. İki uç durumun şekli ve fotoğraf incelendi. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/xylem-capillary685.spec.ts)

## Yaprak terlemesinden kökte su girişine

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 106. sayfası, basılı 226, bir ağacın su yolunu yaprak, ksilem ve kök ayrıntılarıyla gösterir. Çizimde sıvı suyun yönü kökten yaprağa doğru kalır. Yaprak ayrıntısında mezofil su filmi ve dışarı yayılan buhar, ksilemde kohezyon ve çepere adhezyon, kökte de toprağın suyu ve emici tüy açılır. Buharlaşma sırasında su yüzeyinin eğriliğinin değişmesi, yüzey gerilimi katsayısının artmasından ayrılır. [Wheeler ve Stroock, 2008](https://doi.org/10.1038/nature07226)

Bir birim kontrolü ve gerçek tarayıcı akışı geçti. Üç ayrıntı ve geri adımı ders ile Kopya Kağıdı’nda 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı sınandı. Yaprak etiketinin konumu iyileştirildikten sonra aynı akış yeniden geçti. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/xylem-transpiration686.spec.ts)

## Stoma açıklığı ve bekçi hücresinin yapısı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 107. sayfası, basılı 227, açık ve kapalı stomayı mikroskopta karşılaştırır ve açık durumdaki hücre yapılarını gösterir. Lisanslı fare kulağı teresi görüntülerinde açıklık genişliğinin ölçüm yönü ve özgün 3 µm ölçek korunur. Uygulama, iki ayrı gözlemi aynı gözenekte kaydedilmiş bir zaman dizisi olarak sunmaz. [Beguerisse-Díaz ve ark., Şekil 1, CC BY 2.0](https://bmcsystbiol.biomedcentral.com/articles/10.1186/1752-0509-6-146/figures/1)

Üç adımlı çizim gözenek ve epidermis, iç ve dış çeper ile koful, çekirdek ve kloroplastları ayrı ayrı işaretler. Mevcut iyon, su ve turgor modeliyle birlikte okunabilir. Bir birim kontrolü ve bir gerçek tarayıcı akışı geçti. Görsel 320 pikselde, %200 arayüz ve %150 yazıyla, klavyeden %300 yakınlaştırma ve yatay kaydırma dahil çevrimdışı sınandı. Dört ekran görüntüsü incelendi. Öğrenci kaydı değişmedi. [Çeper mekaniği çalışması](https://doi.org/10.3389/fpls.2018.01566) · [Tarayıcı denetimi](../tests/e2e/stoma-form687.spec.ts)

## Stomanın kapanması ve gömülü stoma kesiti

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 108. sayfası, basılı 228, gözenek açıklığını, kapanmayı etkileyen koşulları ve gömülü stoma örneğini ele alır. Dört adımlı model, gözenek açıkken başlayan iyon çıkışını, ardından su kaybı ve turgor düşüşünü, en sonda da kapalı gözenek durumunu gösterir. Özet tablo, yaprağın yapısı ile ölçüm anındaki çevreyi ayırır. [Bekçi hücresi ve iyon taşınımı](https://doi.org/10.1038/nature06608)

Zakkumun 400× gerçek enine kesitinde alt yüzeydeki çöküntü ve tüyler görülür. Özgün açıklamadaki 400× büyütme bilgisi korunur. Ders ve Kopya Kağıdı’nda dört adım, tablo, görseli klavyeyle açma ve odağı geri alma 320 pikselde çevrimdışı denendi. Yeni akış ve önceki stoma yapısı akışı geçti. Öğrenci kaydı değişmedi. [Berkshire Community College Bioscience Image Library, CC0](https://commons.wikimedia.org/wiki/File:Angiosperm_Leaf_Stomatal_Pits_in_Nerium_(24010130808).jpg) · [Tarayıcı denetimi](../tests/e2e/stoma-closure688.spec.ts)

## Çevre koşullarının terlemeye etkisi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 109. sayfası, basılı 229, sıcaklık, rüzgâr, nem, ışık, dış CO₂, yaprak içi CO₂ ve toprak suyunu ayrı eğrilerle ele alır. Öğrenci her etkenin beş göreli basamağını seçip aynı eğri üzerinde izler. Eğriler birer nitel senaryodur. Her grafiğin yorumu, su durumu ve diğer koşullarla birlikte verilir.

Dış CO₂ artarken açıklığın azalabildiği koşullar gösterilir. Dış hava, yaprağın hava boşlukları ve bekçi hücresi içi ayrı belirtilir. Nem artışı kendi başına gutasyon kanıtı sayılmaz. İki birim kontrolü ve mevcut altı bölüm şekli denetimi geçti. Yedi eğri, klavye sürgüsü ve tablonun 320 pikselde iki çevrimdışı öğrenci yüzeyi çalıştı. Öğrenci kaydı değişmedi. [Ainsworth ve Rogers, 2007](https://doi.org/10.1111/j.1365-3040.2007.01641.x) · [Tarayıcı denetimi](../tests/e2e/transpiration-conditions689.spec.ts)

## Floemde kaynak ve havuz arasındaki basınç farkı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 110. sayfası, basılı 230, kaynaktan şeker yükleme, ksilemden su girişi, kalburlu boruda toplu akış, havuzda boşaltma ve suyun dönüşünü gösterir. Beş adımdaki oklar aynı ksilem, floem, arkadaş hücresi, kaynak ve havuz çiziminde izlenir. Su dönüşü çizimdeki örneğe aittir. Canlı bitkide yol ve akış yönü kaynak ile havuzun yerine göre değişir. [Knoblauch ve ark., 2016](https://doi.org/10.7554/eLife.15341)

İki birim kontrolü ve mevcut altı şekil testi geçti. Beş adım iki ders ve ilgili iki Kopya Kağıdı’nda 320 pikselde çevrimdışı açıldı. Basınç etiketleri floem uçlarına bağlandı. Yeni öğrenci kaydı oluşmadı. [Tarayıcı denetimi](../tests/e2e/phloem-pressure690.spec.ts)

## Halka çıkarma deneyi ve karbonun izi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 111. sayfası, basılı 231, halka çıkarılan gövdeyi sağlam bitkiyle karşılaştırır. Üç adımda ksilem sağlamken süren su iletimi, kesilen floem yolu ve kök depoları azalırsa görülebilen geç etkiler ayrı gösterilir. Kaynaktaki gözlem süresi, bitkilerin tümü için ortak bir süre olarak kullanılmaz. [Högberg ve ark., 2001](https://doi.org/10.1038/35081058)

Beş adımda işaretli karbon, yapraktaki CO₂’den organik maddeye, gövde floeminden kök nişastasına kadar izlenir. İki özgün çözümlü örneğin altı adımı, ilgili modelin o adımdaki görüntüsünü açar. Ders ve Kopya Kağıdı’nda iki akış 320 pikselde çevrimdışı doğrulandı. Öğrenci kaydı değişmedi. [Karbonun doku ve bileşikler arasında bölüşülmesi](https://doi.org/10.1071/PP97079) · [Tarayıcı denetimi](../tests/e2e/phloem-observations691.spec.ts)

## Çiçek organları ve başçığın enine kesiti

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 112. sayfası, basılı 232, çiçek sapını ve tablayı, örtü yapraklarını ve erkek organı gösterir. Üç adımlı modelde destek ve örtü, erkek organ ile dişi organ etiketleri ayrı açılır. Zambak fotoğrafında çevredeki başçıklar ve ortadaki tepecik karşılaştırılır. Mikroskop kesitinde iki yanda ikişer polen kesesi ile içlerindeki taneler ayırt edilir. [Subhrajyoti07, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Closeup_of_Stamen_and_stigma_of_Lilium_%27Stargazer%27_(the_%27Stargazer_lily%27).jpg) · [Curtis Clark, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Lilium_mature_anther_XS.jpg)

İki birim kontrolü, önceki altı bölüm şekli denetimi ve gerçek tarayıcı akışı geçti. Ders ile Kopya Kağıdı’nda üç anatomi adımı ve iki büyütülebilir görsel 320 pikselde çevrimdışı açıldı. Klavye odağı her görselden doğru düğmeye döndü. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/flower-anther692.spec.ts)

## Çiçeğin eşeyliliği ve bitkideki dağılım

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 113. sayfası, basılı 233, yumurtalığın kesitini, kaplan zambağını ve erkek ile dişi kivi çiçeklerini gösterir. Zambak yumurtalığındaki üç bölme, tohum taslakları ve fotoğrafın özgün 0,2 mm ölçeği incelenir. Kivi fotoğrafları farklı kaynaklarda tanımlanan örneklerdir. Fotoğraftaki görünüm, polenin işlevi için tek başına ölçüm sayılmaz. [Jon Houseman, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Lilium_ovary.jpg) · [Bernard Spragg, CC0](https://commons.wikimedia.org/wiki/File:Lilium_lancifolium_(8065551681).jpg) · [Heiner Otterstedt, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Kiwi-maennliche-bluete.jpg) · [Apple2000, CC BY 3.0](https://commons.wikimedia.org/wiki/File:Kiwi_Female_flower01.jpg)

Modelde erkek ve dişi çiçeğin bir veya iki bireye bağlanışı değişir. Erişilebilir tablo tamlığı, eşeyliliği ve evcikliliği ayrı ölçütlerle gösterir. İki birim kontrolü ve mevcut altı bölüm şekli testi geçti. 320 pikselde çevrimdışı ders ve Kopya Kağıdı, iki model durumunu ve dört büyütülebilir görüntüyü açtı. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/flower-distribution693.spec.ts)

## Polenin ve embriyo kesesinin gelişimi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 114. sayfası, basılı 234, başçıkta polen gelişimi ile tohum taslağında embriyo kesesinin oluşumunu iki çizimle verir. İlk model, bir diploit ana hücrenin dört haploit mikrospora ayrılmasını ve polen tanesi sayısının mitozla değişmemesini gösterir. İkinci model, mayoz ürünlerinden birinin gelişmesini, çekirdeklerin aynı hücrede çoğalmasını ve tipik yedi hücreli, sekiz çekirdekli embriyo kesesini izler. İki polar çekirdek bir merkez hücre içinde sayılır. [Yadegari ve Drews, 2004](https://doi.org/10.1105/tpc.018192)

İki birim kontrolü, önceki altı bölüm şekli denetimi ve gerçek tarayıcı akışı geçti. Dört polen ve yedi embriyo kesesi adımı ders ile Kopya Kağıdı’nda klavyeyle 320 pikselde çevrimdışı açıldı. Son çizimde mikropil açıklığı korunur. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/gametophyte-development694.spec.ts)

## Tozlaşma, çift döllenme ve tohumun başlangıcı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 115. sayfası, basılı 235, tepeciğe ulaşan polenden tohum taslağına uzanan yolu ve çift döllenmenin iki ürününü gösterir. Beş adımlı çizim tepecik, dişicik borusu, yumurtalık, mikropil ve tohum katmanlarını sırayla açar. Tipik senaryoda yumurta ve bir sperm 2n zigotu, iki polar çekirdek ve diğer sperm 3n endosperm öncülünü oluşturur. [Dresselhaus ve ark., 2016](https://doi.org/10.1016/j.cub.2015.12.032)

İki birim kontrolü ve önceki altı şekil testi geçti. Aynı beş adım iki ders ve ilgili iki Kopya Kağıdı’nda 320 pikselde çevrimdışı açıldı. Beş şeklin etiketleri ve mikropil yolu incelendi. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/pollination-to-seed695.spec.ts)

## Tohum kesitleri ve dört meyve örneği

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 116. sayfası, basılı 236, mısır ve fasulyenin tohum yapısını ve dört meyve örneğini görselleştirir. İki adımlı kesit, mısırda bir çenek ve belirgin endospermi, fasulyede iki büyük depo çeneğini gösterir. Basit, küme ve bileşik meyve sınıflaması çiçek ile yumurtalık sayısına dayanır. Elma örneği, yumurtalık dışı dokuların katkısını aynı tabloda ayrı bir ölçüt olarak gösterir. [OpenStax, tohum ve meyve gelişimi](https://openstax.org/books/biology-2e/pages/32-2-pollination-and-fertilization)

İki yeni birim kontrolü ve ilgili 3.563 kontrol geçti. Ders ve Kopya Kağıdı’nda iki kesit, seçilebilir dört satırlı tablo ve gerçek dört fotoğraf 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı çalıştı. Fotoğraflar klavyeyle açılıp kapandı ve odak doğru düğmeye döndü. Önceki tozlaşma akışı tekrar geçti. Öğrenci kaydı değişmedi. [Kiraz, Netol, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Cireres_madures_del_priorat_(Prunus_avium).JPG) · [Böğürtlen, Ivar Leidus, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Blackberry_(Rubus_fruticosus).jpg) · [Ananas, Victorpeter001, CC BY 4.0](https://commons.wikimedia.org/wiki/File:A_Developing_pineapple_(Ananas_comosus).jpg) · [Elma, Nickispeaki, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Cross_section_of_Florina,_apple,_Chernihiv.jpg) · [Tarayıcı denetimi](../tests/e2e/seed-and-fruit696.spec.ts)

## Fasulye, mısır ve bezelyenin çimlenmesi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 117. sayfası, basılı 237, fasulye, mısır ve bezelyede çimlenmeyi görsellerle karşılaştırır. Özgün üç adımlı şema toprak çizgisini, ilk kökü, sürgünü ve çeneğin yerini gösterir. Bezelyenin depo çenekleri ile mısırın endospermi ayrı etiketlenir. Fasulyede hipokotil çenekleri yukarı taşır. Mısırda genç sürgün kınla korunarak yukarı çıkar. Fotoğraflar ayrı gözlemleri ve gelişim evrelerini gösterir. [OpenStax, çimlenme ve tohum gelişimi](https://openstax.org/books/biology-2e/pages/32-2-pollination-and-fertilization)

İki yeni birim kontrolü, iki ilgili birim kontrolü ve iki gerçek tarayıcı akışı geçti. Şekiller, semantik tablo ve beş lisanslı gözlem ders ile Kopya Kağıdı’nda 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı kullanıldı. Toprak etiketi gövdeden ayrıldıktan sonra üç görüntü incelendi ve tarayıcı akışları tekrar çalıştı. Öğrenci kaydı değişmedi. [Fasulye, B. Domangue, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Navy_Bean_Seed_to_Seedling_Germination.jpg) · [Mısır kını, ICE BURNS6, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Maize_seedling_within_the_coleoptile.jpg) · [Mısır yaprakları, Kembangraps, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Kecambah_jagung_Pj_IMG_20150525_172519.JPG) · [Bezelye 7. gün, Josef Schlaghecken, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Erbse_(Pisum_sativum)_im_Rhizotron-7_Tage_nach_der_Saat-Josef_Schlaghecken.jpg) · [Bezelye 14. gün, Josef Schlaghecken, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Erbsen_(Pisum_sativum)_im_Rhizotron-14-Tage_nach_der_Saat-Josef_Schlaghecken.jpg) · [Tarayıcı denetimi](../tests/e2e/germination-observation697.spec.ts)

## Çimlenme koşulları ve dormansi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 118. sayfası, basılı 238, sıcaklık, su, oksijen ve dormansiyi birlikte ele alır. Semantik tabloda her etkenin görevi ve gözlemde kontrol edilecek değişken gösterilir. Türler arasındaki farklar nedeniyle kaynakta örnek verilen sıcaklıklar, su yüzdesi ve hormon değişimi bütün tohumlar için eşik olarak kullanılmaz. Oksijenli solunum kabuk açılmadan başlayabilir. [Finch-Savage ve Leubner-Metzger, 2006](https://doi.org/10.1111/j.1469-8137.2006.01787.x)

Üç adımlı deney şemasında iki canlı tohum aynı sıcaklıkta ve oksijen koşulundadır. Su eklenince önce dormanside olmayan tohumun kökü görülür. Diğerinin kökü dormansi sona erdikten sonra görünür. İki yeni birim kontrolü ve iki ilgili kontrol geçti. Ders ve Kopya Kağıdı’nda tablo, ileri ve geri adımları 320 pikselde, %200 arayüz ve %150 yazıyla klavyeden çevrimdışı çalıştı. Önceki üç tür karşılaştırması da yeniden geçti. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/germination-conditions698.spec.ts)

## Varyasyonda görünüş ve neden

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 119. sayfası, basılı 239, uğur böceği, biber ve salyangozda görünüş farklarıyla elma ve kaplumbağa örneklerini verir. Beş lisanslı gözlem, görülen özellik ile onu açıklamak için gereken kanıtı ayıran bir tabloyla eşleşir. Biber rengi, çeşit ve olgunlaşma evresi bilinmeden tek başına kalıtsal sınıflandırma sağlamaz. Janus’un fotoğrafı iki başı gösterir. Görselden DNA dizisindeki bir değişiklik veya kalıtım sonucu çıkarılmaz. Fuji örneğinde dal kökeni ve ölçüm koşulları yayımlanmış araştırmaya dayanır. [Uğur böceği desenlerinin kalıtımı](https://doi.org/10.1038/s41467-018-06116-1) · [Fuji dal mutasyonu çalışması](https://doi.org/10.1186/s12870-019-2018-1)

Bir yeni birim kontrolü ve iki ilgili birim kontrolü geçti. Beş fotoğrafın, kaynak etiketlerinin ve semantik tablonun ders ve Kopya Kağıdı karşılığı 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı kullanıldı. Klavye odağı fotoğraflar kapatılınca geri döndü. Dormansi akışı tekrar geçti. Öğrenci kaydı değişmedi. [Uğur böceği, Charles J. Sharp, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Harlequin_ladybirds_(Harmonia_axyridis)_mating.jpg) · [Biber, Jiafei Slay Queen, CC0](https://commons.wikimedia.org/wiki/File:Red,_Yellow,_and_Green_bell_peppers.jpg) · [Salyangoz, Chiswick Chap, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Polymorphism_in_Cepaea_nemoralis.jpg) · [Fuji, Chen ve ark., Şekil 1A, kırpılmış, CC BY 4.0](https://link.springer.com/article/10.1186/s12870-019-2018-1/figures/1) · [Janus, Philippe Wagneur, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Janus01b_MHNG.jpg) · [Tarayıcı denetimi](../tests/e2e/variation-observations699.spec.ts)

## Anlık renk tepkisi ve yapısal uyum

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 120. sayfası, basılı 240, bukalemun, nilüfer ve sukulent örneklerini kullanır. Bukalemun görselinde her sıra aynı hayvanın sosyal uyaran öncesi ve sonrası durumudur. Yapısal renk değişimi geri dönebilir. Nilüfer yaprağının su yüzeyine yayılması, havayla gaz alışverişiyle ilişkilendirilir. Aloenin etli yaprağının içindeki depo dokusu, dış görünüşten veya fotoğraftan ölçülmüş su miktarı olarak sunulmaz. [Teyssier ve ark., Şekil 1A, kırpılmış, CC BY 4.0](https://www.nature.com/articles/ncomms7368/figures/1) · [Nilüfer, MargaritaRouki, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Water_lily_leafs_on_pond.jpg) · [Aloe, Mokkie, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Aloe_Vera_plant.jpg) · [Aloe yaprak anatomisi](https://doi.org/10.1186/s40693-014-0013-3)

İki birim kontrolü ve iki gerçek tarayıcı akışı geçti. Ders ve Kopya Kağıdı’nda üç fotoğraf ve semantik tablo 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı kullanıldı. Önceden var olan doğal seçilim çiziminde birey sayısı ve payı ayrı adımlarda yeniden denendi. Fotoğraflar kapanınca odak geri döndü. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/adaptation-observations700.spec.ts)

## Doğal seçimde oran, yetiştirmede seçilen organ

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 121. sayfası, basılı 241, böcek grubunda seçilimi üç aşamada ve aynı Brassica türünün yetiştirilen biçimlerini organlarına göre gösterir. Özgün üç aşamalı modelde hem birey işaretleri hem pay hesabı aynı veriden çıkar. Dirençli sayısı 2’den 2’ye kaldığında pay 2/10’dan 2/4’e çıkabilir. Varsayımsal yeni kuşağın 4/8 payı sabittir. Modeldeki sayılar ölçüm verisi değildir. [Stockholm Sözleşmesi, Ek B](https://chm.pops.int/Implementation/Exemptions/RegistersofAcceptablePurposes/tabid/793/Default.aspx)

Altı Brassica çizimi ile aynı veriyi kullanan tablo, seçilen organı işaretler. Alabaşın şişkin gövdesi toprak üstündedir. Fotoğrafta yaprak saplarının gövdeye bağlandığı görülür. Sürü ve av köpekleriyle yarış atı fotoğrafları farklı yetiştirme amaçlarına örnektir. Yarış atının gelişimi yalnız aygır soyuna indirgenmez. [Kew, Brassica oleracea](https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:279435-1/general-information) · [Brassica organları çalışması](https://pmc.ncbi.nlm.nih.gov/articles/PMC10627287/) · [Yarış atına kısrak soylarının katkısı](https://pmc.ncbi.nlm.nih.gov/articles/PMC3061175/)

Üç yeni ve bir ilgili birim kontrolü geçti. İlk birim denemesi çizim çerçevesinin görünmeyen boş etiketlerini saydı. Yüzde etiketinin kontrolü boş metni ayıracak şekilde düzeltildi ve aynı denetim yeniden geçti. Dokuz model durumu, seçilebilir tablo ve dört fotoğraf ders ile Kopya Kağıdı’nda 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı kullanıldı. Önceki adaptasyon akışı tekrar geçti. Öğrenci kaydı değişmedi. [Alabaş, Ross Burgess, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Kohlrabi.jpg) · [Border Collie, mozzercork, CC BY 2.0](https://commons.wikimedia.org/wiki/File:Border_Collie_herding_sheep.jpg) · [İşaret köpeği, Bea&Sparky, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:German_shorthaired_pointer.jpg) · [Yarış atı, Rennett Stowe, CC BY 2.0](https://commons.wikimedia.org/wiki/File:Thoroughbred_Horse_Race_(3445325751).jpg) · [Tarayıcı denetimi](../tests/e2e/selection-observations701.spec.ts)

### Çift döllenme çiziminin dar ekranda okunması

İki döllenme yolunu gösteren çizimin sperm simgesi ve etiketi 320 ve 375 piksel genişliklerde ayrıldı. Fiziksel 114–121 arasındaki kaynak eşlemeleri ve öğrenme verileri korunur. Aynı dördüncü adım, iki ders ve iki Kopya Kağıdı girişinde çevrimdışı sınanır. [Regresyon denetimi](../tests/e2e/pollination-to-seed695.spec.ts)

## Tüpçük kesiti, iki mayoz ve taşıma yolu

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 1. sayfası, basılı 121, tüpçüklerin arasındaki Leydig hücrelerini, spermatogenezin iki mayozunu ve sperm taşıma yolunu anlatır. Yetişkin insana ait gerçek kesitte tüpçük duvarı, açık lümen ve aradaki doku karşılaştırılır. Tek tek hücrelerin kimliği mevcut şemadan okunur. Üç yardımcı bezin salgı yolları ayrıca seçilebilir tabloda izlenir. [OpenStax, testis ve spermatogenez](https://openstax.org/books/anatomy-and-physiology-2e/pages/27-1-anatomy-and-physiology-of-the-testicular-reproductive-system) · [Dimitar Mitev, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Testis.jpg)

Tarayıcı denetimi, tüpçük şemasının Kopya Kağıdı’nda eksik olduğunu gösterdi. Aynı tüpçük, mayoz ve kanal şemaları iki öğrenci yüzeyine bağlandı. Mikrografın çevrimdışı açılması, odak dönüşü ve bez tablosu 320 pikselde, %200 arayüz ve %150 yazıyla geçti. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/testis-observation702.spec.ts)

## Sperm yapısı ve hormon geri bildirimi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 2. sayfası, basılı 122, sperm bölümlerini ve testisin hormonal denetimini iki şekille verir. Mikrografta oval baş ve uzun kuyruk görünür. Özgün 22 µm ölçek korunur. Akrozom, orta bölüm ve kuyruk ayrıntıları mevcut şemada işaretlidir. Farklılaşma tüpçükte, daha sonraki işlevsel olgunlaşma epididimiste anlatılır. [OpenStax, sperm yapısı ve hormon ekseni](https://openstax.org/books/anatomy-and-physiology-2e/pages/27-1-anatomy-and-physiology-of-the-testicular-reproductive-system) · [Mikrograf, kamu malı](https://commons.wikimedia.org/wiki/File:Spermatozoa-human-1000x.jpg)

Beş satırlı tablo GnRH, LH, FSH, testosteron ve inhibin B’nin farklı hedeflerini gösterir. Eksik açık şekil bağlantıları eklendi. 22 µm ölçekli görsel, şekiller, geri bildirim adımı ve tablo ders ile Kopya Kağıdı’nda klavyeyle çevrimdışı açıldı. İki birim kontrolü ve önceki mikrograf akışı geçti. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/sperm-control703.spec.ts)

## Yumurtalık, tüp, rahim ve yerleşme

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 3. sayfası, basılı 123, yumurtalık, saçaklı tüp ucu, rahim ve alt kanalların konumunu birlikte anlatır. Özgün dört adımlı önden görünüşte yumurtalıkları, tüpü, endometriyumu ve serviksi sırayla aç. İki gerçek mikrograf, enine kesitte kıvrımları ve dış kas duvarını, yakın görünümde silli epitel kenarını gösterir. [OpenStax, yumurtalık ve tüp anatomisi](https://openstax.org/books/anatomy-and-physiology-2e/pages/27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system) · [Yumurta kanalı kesiti, Ed Uthman, CC BY-SA 2.0](https://commons.wikimedia.org/wiki/File:Normal_Fallopian_Tube,_Human.jpg) · [Silli epitel, Mikael Häggström, CC0](https://commons.wikimedia.org/wiki/File:Histology_of_ciliated_columnar_epithelium_of_the_fallopian_tube.jpg)

Önceki taşıma çiziminde yerleşme adımı dört hücreyle gösteriliyordu. Dört hücre ilk bölünme adımında kaldı. Yerleşme adımında boşluğu ve iç hücre kitlesi olan blastokist görünür. Düzeltilen yol, folikül ve ayrı açıklık çizimleri iki okuyucuya bağlandı. İki yeni birim kontrolü, önceki hormon kontrolü ve iki normal tarayıcı akışı geçti. Beş ekran görüntüsü incelendi. 320 pikselde çevrimdışı çalışma öğrenci kaydını değiştirmedi. [OpenStax, erken gelişim ve blastokist](https://openstax.org/books/anatomy-and-physiology-2e/pages/28-2-embryonic-development) · [Tarayıcı denetimi](../tests/e2e/oviduct-anatomy704.spec.ts)

## Oosit ve folikülün aynı çizimdeki gelişimi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 4. sayfası, basılı 124, folikül gelişimini, oogenez basamaklarını ve küçük kutup hücrelerini gösterir. Altı adımda sol sütun folikül dokusunu, sağ sütun gelişen hücreyi izler. Birincil oosit profaz I’de 2n ve 4C, yumurtlanan ikincil oosit metafaz II’de n ve 2C ile gösterilir. Mayoz II tamamlanınca yumurta hücresinin katkısı n ve 1C olur. İki takımın toplamı, zigotun ilk DNA eşlenmesinden önce 2n ve 2C’dir. Şema, birinci kutup hücresinin ayrıca bölünmediği örneği izler. [OpenStax, oosit ve folikül gelişimi](https://openstax.org/books/anatomy-and-physiology-2e/pages/27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system)

İki yeni ve iki ilgili birim denetimi geçti. Çizimin altı adımı, geri dönüş ve kromozom tablosu ders ile Kopya Kağıdı’nda 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı açıldı. Altı ekran görüntüsü incelendi, önceki yumurta kanalı akışı tekrar geçti ve öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/oogenesis-timeline705.spec.ts)

## Hormon eğrileriyle yumurtalık ve rahmin ortak günü

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 5. sayfası, basılı 125, iki hormon grafiğini, yumurtalığı ve endometriyumu aynı gün ekseninde gösterir. Uygulamadaki dört sıra aynı gün işaretini kullanır. FSH ve LH ilk sırada, östrojen ve progesteron ikinci sırada yer alır. Folikül büyümesi, oositin ayrılması, korpus luteum ve rahim iç tabakasının değişimi aşağıda ayrı çizilir. Hormon eğrileri şematiktir. Gün çizgisi ve ekrandaki hormon değerleri laboratuvarla aynı modelden gelir. [OpenStax, iki döngünün ilişkisi](https://openstax.org/books/anatomy-and-physiology-2e/pages/27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system)

14 birim denetimi geçti. İlk denemede çizim noktasının koordinatına yanlış erişim ve seçilebilir açıklama alanının TypeScript türü testlerde düzeltildi. Son çizimde eksen ile doku etiketleri eklendi ve akışlar yeniden sınandı. 320 piksel, %200 arayüz ve %150 yazıda klavyeyle gün seçimi ve semantik tablo ders ile Kopya Kağıdı’nda çevrimdışı açıldı. Üç ekran görüntüsü incelendi. Mevcut beş üreme ve gelişim hikâyesinin normal akışı da geçti. Şekil keşfi öğrenci kaydını değiştirmedi. [Tarayıcı denetimi](../tests/e2e/menstrual-timeline706.spec.ts)

## Östrojenin iki geri bildirimi ve sarı cismin devamı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 6–7. sayfaları, basılı 126–127, folikül, yumurtlama, luteal evre ve iki geri bildirim yolunu anlatır. Dört adımlı çizimde düşük östrojenin baskılayıcı etkisi, sürekli yüksek östrojenin LH artışına katkısı, luteal steroidlerin etkisi ve inhibinin ön hipofizdeki hedefi ayrı görünür. Artı ve eksi, düz ve kesikli oklarla da ayrılır. İkinci tabloda yerleşme sonrası hCG desteği ile korpus luteumun gerilemesi karşılaştırılır. [OpenStax, yumurtalık fizyolojisi](https://openstax.org/books/anatomy-and-physiology-2e/pages/27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system) · [Endotext, döngü ve ovulasyon](https://www.ncbi.nlm.nih.gov/books/NBK279054/)

16 birim denetimi geçti. İlk denetim, vektör öğesinin yanlış test adını gösterdi. Aynı ok hedefleriyle tekrar çalıştırıldı. Dört adım, geri tuşu ve hCG tablosu ders ile Kopya Kağıdı’nda çevrimdışı çalıştı. Dört 320 piksel ekranı incelendi, önceki ortak gün grafiği ve beş mevcut üreme hikâyesi yeniden geçti. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/ovarian-feedback707.spec.ts)

## Döllenmede dış hücreler, örtü ve zar

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 8. sayfası, basılı 128, spermin oosite yaklaşmasını, akrozom tepkimesini ve zar birleşmesini gösterir. Dört adımda folikül hücreleri, zona pellusida ve oosit zarı ayrı çizilir. Zar birleşmesinde kortikal granül içeriği örtüye doğru gösterilir. Son adım n ve n çekirdek katkısını aynı hücreye yerleştirir. İlk mitoz sonraki olaydır. [OpenStax, döllenme ve erken gelişim](https://openstax.org/books/anatomy-and-physiology-2e/pages/28-2-embryonic-development)

16 birim denetimi geçti. Dört çizim, geri dönüş ve seçilebilir katman tablosu ders ile Kopya Kağıdı’nda 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı çalıştı. Dış hücrelerin aralığı kaynak rolüne göre düzenlenip uygulama tekrar sınandı. Önceki geri bildirim ve beş mevcut üreme hikâyesi de geçti. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/fertilization-steps708.spec.ts)

## Klasik IVF, ICSI ve aktarımın ayrıldığı yer

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 9. sayfası, basılı 129, IVF’de gametlerin hazırlanmasını, mikroenjeksiyonu ve embriyo aktarımını görsellerle anlatır. Dört adımlı çizimde klasik IVF’deki aynı kap ile ICSI’deki tek sperm karşılaştırılır. Erken bölünmelerin izlenmesi, rahme aktarım ve saklama ayrı gösterilir. Bir embriyonun aktarılması yerleşmenin gerçekleştiğini göstermez. Klasik ve ICSI kullanılan IVF, doğal yolla aynı tabloda karşılaştırılır. Kaynaktaki AIDS görselinin öğretim rolünü HIV enfeksiyonu, tedavi ve ilerleme ilişkisini açıklayan ayrı bir şema üstlenir. [HFEA, IVF](https://www.hfea.gov.uk/treatments/explore-all-treatments/in-vitro-fertilisation-ivf/) · [DSÖ, HIV ve AIDS](https://www.who.int/news-room/fact-sheets/detail/hiv-aids)

16 birim denetimi geçti. İlk tarayıcı denemesinde gösterilen tabloyu yanlış iç seçici aradı. Aynı akış doğru bölüm üzerinden tekrar çalıştırıldı. İki ders ve iki Kopya Kağıdı, 320 pikselde ve %200 arayüz, %150 yazıyla dört adımı çevrimdışı açtı. Dört yöntem görüntüsü ve sağlık çizimi incelendi. Döllenme ve mevcut beş üreme hikâyesi akışları tekrar geçti. [Tarayıcı denetimi](../tests/e2e/assisted-reproduction709.spec.ts)

## İlk bölünmelerden fetal döneme

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 10. sayfası, basılı 130, döllenme, segmentasyon, morula, blastosist, yerleşme, embriyo ve fetüsü tek yol üzerinde gösterir. Özgün yedi adımlı çizimde seçilen evre üstte konumuyla, altta hücre veya doku görünüşüyle gösterilir. İlk bölünmelerde dış sınır aynı kalır. Yerleşen gelişim evresi blastosisttir. [OpenStax, embriyonik gelişim](https://openstax.org/books/anatomy-and-physiology-2e/pages/28-2-embryonic-development)

Kaynağın ultrason gözlemi için yaklaşık 12. gebelik haftasına ait gerçek 4D görüntü kullanıldı. Hasta kimliği içermeyen görüntünün 409 × 407 kaynak pikselleri WebP dönüşümünde korundu. Döllenme sonrası yaş ile klinik gebelik yaşı farklı başlangıçlar kullanır. [Rizome, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Ecograf%C3%ADa_4D_-_Feto_12semanas_D.jpg)

16 birim denetimi geçti. İlk derleme, lisans alanının opsiyonel türünü testte yakaladı. Aynı doğrulama yeniden çalıştırıldı. Yedi adım, seçilebilir tablo, görsel büyütme ve odak dönüşü 320 pikselde, %200 arayüz ve %150 yazıyla ders ve Kopya Kağıdı’nda çevrimdışı geçti. Sekiz görüntü incelendi. Önceki IVF akışı ile mevcut beş üreme hikâyesi de geçti. [Tarayıcı denetimi](../tests/e2e/early-development710.spec.ts)

## Üç embriyonik tabaka ve dört embriyo dışı yapı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 11. sayfası, basılı 131, erken bölünmeleri, blastosisti ve dört embriyo dışı yapıyı gösterir. Fiziksel 12. sayfanın başındaki genel hayvan gastrulasyonu çizimiyle birlikte karşılaştırıldı. Uygulama insan embriyonik diskindeyken ilkel çizgiyi, hücrelerin geçişini ve üç tabakanın sırasını gösterir. Koryon, amniyon, yolk kesesi ve allantoyis aynı kesitte ayrı adımlarla ve seçilebilir görev tablosuyla okunur. Erken bölünme ve blastosist çizimleri iki okuyucuda mevcut bölümlerine bağlıdır. [OpenStax, embriyo dışı zarlar](https://openstax.org/books/anatomy-and-physiology-2e/pages/28-2-embryonic-development) · [İnsan embriyosunda ilkel çizgi ve hücre göçü](https://pmc.ncbi.nlm.nih.gov/articles/PMC7375473/)

16 birim denetimi geçti. İlkel çizgi etiketi diskin dışına taşındı ve aynı öğrenci akışı tekrar çalıştırıldı. Üç tabaka ve dört yapı, 320 pikselde %200 arayüz, %150 yazı ve klavyeyle iki okuyucuda çevrimdışı açıldı. Yedi görüntü incelendi. Önceki ultrason ve mevcut beş üreme hikâyesi akışı tekrar geçti. [Tarayıcı denetimi](../tests/e2e/gastrulation-membranes711.spec.ts)

## Plasentada anne ve fetüs kanının ayrı yolları

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 12. sayfası, basılı 132, plasenta, villus ve göbek bağı damarlarını aynı çizimde gösterir. Üç adımda anne kanının villus çevresine girişi ve çıkışı, fetal kanın iki atardamar ve bir toplardamarla hareketi, ardından damar dışına geçebilen maddelerin yönü açılır. Damar sayısı ve oklar aynı örneği kullanır. Anne ve fetüs kanı normalde ayrı dolaşır. Oksijen, besin ve bazı IgG antikorları fetüse, karbondioksit ve birçok atık anneye geçebilir. [OpenStax, plasenta ve embriyonik gelişim](https://openstax.org/books/anatomy-and-physiology-2e/pages/28-2-embryonic-development)

16 birim denetimi geçti. İlk derleme, kaldırılan çizimden kalan kullanılmayan içe aktarımı yakaladı. Düzeltilen derleme ve tarayıcı kabulü yeniden çalıştırıldı. Üç ok adımı ve damar tablosu ders ile Kopya Kağıdı’nda 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı açıldı. Üç ekran görüntüsü incelendi, önceki gastrulasyon ve mevcut beş üreme hikâyesi tekrar geçti. [Tarayıcı denetimi](../tests/e2e/placental-circulation712.spec.ts)

Birleşik çizim denetimi, bazı üreme şemalarının ölçek açıklamasını ve yumurta kanalı etiketinin sağ kenarını yakaladı. Çizim açıklamalarına ölçü sınırları eklendi ve etiket içeri alındı. İki figür denetimindeki 18 kontrol yeniden geçti.

## Fetal gelişimde iki zaman sayımı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 13. sayfası, basılı 133, embriyonik dönemden fetal döneme geçişi, ilerleyen fetal görünüşleri, kordon kanını ve doğumu ele alır. Üç şemada yaklaşık klinik 10, 16 ve 24. haftalar, döllenmeden sonraki yaklaşık 8, 14 ve 22. haftalarla aynı ekranda eşleşir. Fetal idrar üretimi erken başlar ve daha sonra amniyon sıvısına önemli katkı verir. Erken doğum tanımı 37 tamamlanmış gebelik haftasından önceki canlı doğuma dayanır. Ayrı kordon kanı bölümünde kan yapıcı kök hücrelerin uygun nakillerdeki rolü açıklanır. [DSÖ, erken doğum](https://www.who.int/news-room/fact-sheets/detail/preterm-birth) · [NCBI, amniyon sıvısının gelişimi](https://www.ncbi.nlm.nih.gov/books/NBK541089/) · [FDA, kordon kanı](https://www.fda.gov/vaccines-blood-biologics/consumers-biologics/cord-blood-banking-information-consumers)

Üç zaman adımı ve seçilebilir tablo 320 pikselde, %200 arayüz ve %150 yazıyla ders ve Kopya Kağıdı’nda çevrimdışı denendi. 16 birim kontrolü, önceki plasenta akışı ve mevcut beş üreme hikâyesi geçti. Üç görsel incelendi. [Tarayıcı denetimi](../tests/e2e/fetal-timing713.spec.ts)

## Gebelik izleminde gözlem, tarama ve tanı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 14. sayfası, basılı 134, gelişimi etkileyen çevre etmenlerini ve gebelikte izlem örneklerini ele alır. Dört adımlı şema anne ölçümlerini, ultrason gözlemini, tarama olasılığını ve tanısal örneğin verdiği bilgiyi ayırır. Besin öğeleri, maruziyetler ve destek için ayrı bir tablo vardır. Bir yaş sınırı veya tek tarama sonucu bütün gebeliklerde aynı işlemi gerektirmez. [NHS, gebelik izlemi](https://www.nhs.uk/pregnancy/your-pregnancy-care/your-antenatal-care-and-appointments/) · [NHS, koryon villus örneklemesi](https://www.nhs.uk/tests-and-treatments/chorionic-villus-sampling-cvs/) · [ACOG, gebelikte tanısal görüntüleme](https://pubmed.ncbi.nlm.nih.gov/28937575/) · [CDC, folat ve nöral tüp](https://www.cdc.gov/birth-defects/about/neural-tube-defects.html)

16 birim kontrolü ve üç Chromium akışı geçti. Dört çizim ve iki seçilebilir tablo, ders ile Kopya Kağıdı’nda 320 pikselde %200 arayüz ve %150 yazıyla çevrimdışı açıldı. Dört çizim görüntüsü incelendi. Önceki fetal gelişim ve mevcut beş üreme hikâyesi tekrar sınandı. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/prenatal-evidence714.spec.ts)

## Sucul komünitede ışık, derinlik ve bulanıklık

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 15. sayfası, basılı 135, komünite ile ekosistemi ayırır ve yaşam koşullarının tür dağılımına etkisini ele alır. Ders ve Kopya Kağıdı önce aynı suyun üç derinliğini, sonra iki suyun aynı derinliğini karşılaştırır. Çubukların ve seçilebilir tablonun yüzdeleri aynı örnek modelden gelir. Oksijen, besin ve canlı etkileşimleri de dağılıma katkı verdiğinden tür sayısı bu ışık modelinden hesaplanamaz. [NOAA, ışık ve su kolonunun özellikleri](https://www.ncei.noaa.gov/waf/data-atlas-waf/products/html/environmentalPlates/CMECS_PhoticQualityLayerGuidance.htm) · [EPA, ışığın derinlikle azalması](https://www.aoml.noaa.gov/themes/CoastalRegional/projects/FACE/EPA_NNC-Est-Coastal-waters_2001.pdf#page=271)

22 birim kontrolü geçti. İlk tarayıcı koşusunda tablo satırı testte iç içe iki kez aranıyordu. Satır seçicisi düzeltilip uygulamanın aynı derlemesinde tekrar çalıştırıldı. İki adım, seçilebilir tablo ve klavyeyle geri dönüş 320 pikselde, %200 arayüz ve %150 yazıyla ders ve Kopya Kağıdı’nda çevrimdışı açıldı. İki çizim incelendi. Önceki gebelik izlemi ve biyoloji ekoloji hikâyeleri tekrar geçti. [Tarayıcı denetimi](../tests/e2e/aquatic-light715.spec.ts)

## Niş, baskınlık, kilit rol ve istilacılık

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 16. sayfası, basılı 136, ekolojik niş, kızılçam, çayır köpekleri ve Akdeniz’de yayılan Caulerpa taxifolia örneklerini verir. Dört adımlı çizim aynı habitatta farklı beslenme yerlerini, bir ormanda iki ayrı baskınlık ölçütünü, çayır köpeği kolonisindeki besin ve barınak bağlarını ve bir istilada yayılma ile gözlenen örtü değişimini ayrı gösterir. Çayır köpeğinin etkisi ve Akdeniz’deki yer değiştirme alan ve koşulla birlikte yorumlanır. [USGS, çayır köpeklerinin kilit rolü](https://pubs.usgs.gov/publication/87264) · [Kanada, kara kuyruklu çayır köpeği saha değerlendirmesi](https://www.canada.ca/en/environment-climate-change/services/species-risk-public-registry/cosewic-assessments-status-reports/black-tailed-prairie-dog-2024.html) · [Smithsonian, Akdeniz’de Caulerpa](https://invasions.si.edu/nemesis/species_region_summary/6974/med-ii)

22 birim kontrolü geçti. Dört çizim, seçilebilir örnek tablosu ve klavyeyle geri dönüş ders ile Kopya Kağıdı’nda 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı açıldı. Dört görüntü incelendi. Önceki ışık modeli ve mevcut ekoloji hikâyeleri tekrar geçti. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/community-roles716.spec.ts)

## Komünite ilişkilerinin iki işaret sütunu

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 17. sayfası, basılı 137, altı ilişkiyi iki canlının etkisiyle karşılaştırır. Uygulamadaki mevcut şekil altı satırı tamamlar. Aynı veriler ders ve Kopya Kağıdı’nda satır ve sütun başlıkları olan seçilebilir tabloya da bağlanır. Avcılık ile parazitlik aynı +/− işaretini taşır ve tüketim biçimiyle ayrılır. Amensalizmin 0/− sırası ilk canlıdan ikinciye okunur. Geçiş alanı, gösterge tür ve sınırlı ışık örnekleri ölçüm bağlamıyla anlatılır. [OpenStax, komünite ekolojisi](https://openstax.org/books/biology-2e/pages/45-6-community-ecology)

22 birim kontrolü geçti. İlk tarayıcı koşusu dar ekranda görünen hücre başlığını hücre değerine ekledi. Test, ekran okuyucu adını denetleyecek şekilde düzeltildi ve aynı derleme tekrar çalıştırıldı. İşaretler iki okuyucuda 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı açıldı. Dört rol çizimi ve iki mevcut ekoloji hikâyesi tekrar geçti. [Tarayıcı denetimi](../tests/e2e/community-interactions717.spec.ts)

## Gause deneyinde aynı gün ve aynı örnek hacmi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 18. sayfası, basılı 138, iki protistin ayrı ve karışık kültürlerdeki değişimini gösterir. Uygulama aynı karşılaştırmayı Gause’un özgün ortalama sayımlarıyla kurar. Gün ve kültür seçilebilir. Düşey eksen 0,5 cm³ örnek başına birey sayısıdır. Özgün tabloda 1. günün hücreleri boştur. 25. günde P. caudatum ayrı kültürde 180, karışık kültürde 20 olarak kaydedilmiştir. Bu seri azalmanın büyüklüğünü gösterir. Yok oluş için ayrıca sıfır ve izlemenin kapsamı gerekir. Kaynak paylaşımı ile karakter ayrışmasının kanıtı ayrı açıklanır. [Gause, 1934, Ek I Tablo 3, basılı 143–144](https://scispace.com/pdf/the-struggle-for-existence-by-g-f-gause-1hng05seuu.pdf#page=158) · [gauseR, Tablo 3 veri kaydı](https://search.r-project.org/CRAN/refmans/gauseR/html/gause_1934_book_app_t03.html)

22 birim kontrolü geçti. Ölçümsüz gün, klavyeden gün seçimi ve iki kültürün sayımları ders ile Kopya Kağıdı’nda 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı açıldı. Üç çizim incelendi. Önceki işaret tablosu ve mevcut ekoloji hikâyeleri tekrar geçti. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/gause-competition718.spec.ts)

## Tavşan ve vaşak serilerinde tepe yılları

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 19. sayfası, basılı 139, zaman içindeki av ve avcı artışlarını çizgi grafiğinde karşılaştırır. Uygulama 1845–1935 arasındaki 91 gerçek ticaret kaydını aynı sayı ekseninde gösterir. Yıl seçilince iki serinin sayısı okunur. 1858–1870 aralığında tavşan kaydı 1863’te, vaşak kaydı 1867’de en yüksektir. 1881–1890 aralığında iki seri 1886’da tepe yapar. Gecikmenin değişebildiği ve ticaret kaydının vahşi popülasyon sayımı olmadığı metinde açıklanır. Savunma ve av çekme amaçlı taklit örnekleri ayrı verilir. [Hudson’s Bay Company kayıtlarının veri tanımı](https://tsibbledata.tidyverts.org/reference/pelt.html) · [Veri tablosu](https://vincentarelbundock.github.io/Rdatasets/csv/tsibbledata/pelt.csv)

16 birim kontrolü geçti. İki çizgi, yılın klavyeyle seçimi ve iki aralığın tepe tablosu, ders ve Kopya Kağıdı’nda 320 pikselde %200 arayüz ve %150 yazıyla çevrimdışı açıldı. Grafik incelendi. Bir önceki Gause modeli ile mevcut ekoloji hikâyeleri tekrar geçti. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/hare-lynx719.spec.ts)

## Otlu alanda manda ve çiçekte bal arısı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 20. sayfası, basılı 140, amensalizm ile mutualizmi iki fotoğrafla anlatır. Otlu alandaki gerçek manda görüntüsü, toynakla basmanın etkisinin nasıl karşılaştırılacağını düşündürür. Laden çiçeğindeki işçi bal arısının arka bacağında polen yükü görülür. Üç adımlı şemada nektarın arıya geçmesi, polenin gövdeye tutunması ve uygun çiçeğin tepeciğine ulaşması ayrı gösterilir. Etki tablosu her örnekte iki tarafı ayırır. [Zeynel Cebeci, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Bubalus_bubalis_-_Water_buffalo_06.jpg) · [François Mignard, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Apis_mellifera_and_pollen.JPG)

16 birim kontrolü, fotoğraf dosyalarının özet kontrolü ve üç Chromium akışı geçti. İki fotoğraf ders ve Kopya Kağıdı’nda 320 pikselde, %200 arayüz ve %150 yazıyla çevrimdışı büyütüldü. Kapama odağı seçeneğe döndü. Üç çizim adımı, önceki vaşak grafiği ve mevcut ekoloji hikâyeleri tekrar geçti. Öğrenci kaydı değişmedi. [Tarayıcı denetimi](../tests/e2e/community-mutualism720.spec.ts)

## Komünite ilişkileri ve popülasyon modelleri

MEBİ AYT Biyoloji Konu Özetleri Bölüm 2’nin fiziksel 21–23. sayfaları, basılı 141–143, nodül, liken, anemon, köpek balığı ve remora, ökse otu, cinsaçı ve olgun ormanı gözlem üzerinde anlatır. Lisansı doğrulanmış fotoğraflar ve aynı `Yonca kökünde nodülleri ayırt et` görüntüsü iki okuyucuda da çalışır. Karşılıklı faydanın yönü, iç ve dış parazitin konumu ve emeçten geçen maddeler üç ayrı modelde izlenir. Birincil ve ikincil süksesyon şeması Kopya Kağıdı’na da bağlandı. [Komünite dersi](https://kaansavukduran.github.io/yksmania/#/lesson?id=ekoloji-komunite) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-326)

Fiziksel 24–25, basılı 144–145, dağılım ve popülasyon büyüklüğü ayrımını anlatır. Altı saha fotoğrafı ile üç dağılım modeli aynı dersi destekler. 16 birey ve 64 m² tüm dağılımlarda sabitken dört eşit karenin sayıları değişir. Kaynaktaki dışa göç işareti metindeki çıkışla çeliştiğinden dört akış modeli dışa göçü çıkarır. [Popülasyon dersi](https://kaansavukduran.github.io/yksmania/#/lesson?id=ekoloji-populasyon) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-327)

Fiziksel 26–28, basılı 146–148, hayatta kalma, taşıma kapasitesi ve yaş ilişkilerini kapsar. Logaritmik eksen 1, 10, 100 ve 1.000 değerlerini gösterir. J eğrisi ile tek doğum grubunun kayıpları ayrı okunur. 120 bireylik örnek kapasiteye alttan ve üstten yaklaşım aynı denklemle gösterilir. Üç örnek yaş piramidi 1.000’er kişi ve ortak çubuk ölçeği kullanır. [Sayısal model denetimi](../tests/population-change728.test.ts)

33 odaklı birim ve beş gerçek Chromium akışı geçti. 320 pikselde, %200 arayüz ve %150 yazıda fotoğraf açma/kapatma, klavye ile adımlama, örnekleme karesi ve yaş piramidi iki okuyucuda çevrimdışı denendi. Etkileşimler sırasında öğrenme verisi aynı kaldı. [Komünite tarayıcı denetimi](../tests/e2e/plant-parasitism723.spec.ts) · [Popülasyon tarayıcı denetimi](../tests/e2e/population-patterns724.spec.ts) · [Eğriler ve yaş piramitleri](../tests/e2e/population-change728.spec.ts)

## Kalıtım kanıtları, DNA ve protein sentezi

Fiziksel 29–31, basılı 149–151, DNA’nın kalıtsal roldeki kanıtlarını ayırır. Beş adımlı zaman çizelgesinde gözlem, çıkarım ve çalışmanın açık bıraktığı soru ayrı okunur. Fiziksel 32–35, basılı 152–155, beş bazın gerçek yapıları, riboz ile deoksiriboz ve 5′/3′ uçları için modeller içerir. Heliste üç A–T ve üç G–C çifti çizilir. Çizilen ve bildirilen hidrojen bağı sayısı aynı veriden hesaplanır. [Tarihsel kanıt denetimi](../tests/e2e/genetic-evidence-timeline729.spec.ts) · [Molekül modeli denetimi](../tests/e2e/nucleobase-structure732.spec.ts)

Fiziksel 36–40, basılı 156–160, aynı tRNA’nın yonca ve katlanmış görünümlerini, kromatinin paketlenmesini ve üç DNA eşlenme öngörüsünü karşılaştırır. Halkasal ve doğrusal başlangıç modelleri son adımda iki ürünü gösterir. Fiziksel 42–44, basılı 162–164, RNA işlenmesi, başlatıcı tRNA’nın P’ye yerleşmesi, uzama ve ürünün serbest kalmasını ders ile Kopya Kağıdı’nda açar. [Ders ve kâğıt DNA denetimi](../tests/e2e/dna-organization738.spec.ts) · [Protein sentezi denetimi](../tests/e2e/protein-synthesis744.spec.ts)

## Biyoteknoloji kanıtları ve görselleri

Fiziksel 45–48, basılı 165–168, geleneksel uygulamalar, model organizmalar, İnsan Genom Projesi ve hücre farklılaşması için yeni karşılaştırma tabloları ve adımlı akışlar içerir. 1990–2003 İnsan Genom Projesi, 2022 CHM13 dizisi ve 2023’te başka bir örnekten tamamlanan Y kromozomu ayrı dönüm noktalarıdır. Kordon kanının kan yapıcı soyları, embriyonik hücrelerin üç tabakayla ilişkili örnekleri ve yetişkin bağırsak epiteli ayrı gösterilir. [NHGRI proje özeti](https://www.genome.gov/about-genomics/educational-resources/fact-sheets/human-genome-project) · [Y kromozomu](https://www.genome.gov/news/news-release/researchers-assemble-the-first-complete-sequence-of-a-human-y-chromosome) · [NIH kök hücre temelleri](https://stemcells.nih.gov/info/basics/stc-basics/)

Fiziksel 49–51, basılı 169–171, Dolly’nin çekirdek, sitoplazma ve gebelik ortamı katkılarını ayırır. Ürün ve etik tabloları işlev, ölçüm ve rızayı karşılaştırır. Biyolojik tehlike işareti, hakları doğrulanan SVG olarak yerel pakete dahildir. [Roslin Enstitüsü](https://vet.ed.ac.uk/roslin/about/history/dolly/facts/life-of-dolly) · [Kamu malı sembol çizimi](https://commons.wikimedia.org/wiki/File:Biohazard_symbol.svg) · [İşaretin anlamı](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.145)

Yedi gerçek Chromium akışı, 320 piksel genişlikte ve büyük yazı ayarıyla çevrimdışı çalıştı. Klavye adımları, sembolün büyütülmesi, odağın geri dönmesi ve öğrenme kayıtlarının korunması iki okuyucuda sınandı. [Genom ve model canlılar](../tests/e2e/genome-reference746.spec.ts) · [Kök hücre ve bantlar](../tests/e2e/stem-cell-evidence748.spec.ts) · [Biyoteknoloji görselleri](../tests/e2e/biotechnology-evidence751.spec.ts)

## ATP, fotosentez ve hücresel solunum

MEBİ AYT Biyoloji Bölüm 2’nin fiziksel 52–54. sayfaları, basılı 172–174, adenin ile ribozu ve AMP, ADP, ATP arasındaki fosfat farkını gösterir. Yapıdaki fosfat sayısı ve fosfatlar arasındaki bağ sayısı birlikte değişir. İki yönlü çevrim maddeyi enerji aktarımından ayırır. [ATP modeli ve çözümlü örnek](../tests/e2e/atp-structure-cycle753.spec.ts)

Fiziksel 55–61, basılı 175–181, bitkinin aldığı ve verdiği maddeleri, kloroplast yapısını ve ışığa bağlı tepkimeleri anlatır. Dalga boyu değişince frekans ile foton enerjisi aynı değerden hesaplanır. Oksijenin su kökeni izotop karşılaştırmasında okunur. Su modelinde üç O₂ için altı H₂O, on iki H⁺ ve on iki elektron birlikte sayılır. Atom ve yük korunumu iki okuyucuda ve açık çözümde gözlendi. [Su ve taşıyıcı dengesi](../tests/e2e/photosynthesis-water760.spec.ts)

Fiziksel 62–65, basılı 182–185, ışık, sıcaklık ve CO₂ grafikleri, Engelmann gözlemi ve sera aydınlatmasını karşılaştırır. Québec’te çekilen özgür fotoğraf, karanlık sera içinde aydınlatılan saksıları gösterir. Ayrı modelde gün ışığının örtüden geçişi ile lambanın ek katkısı izlenir. Kemosentezde elektron akışı ve nitrifikasyon şekli Kopya Kağıdı’na bağlandı. Erişilebilir karşılaştırma tablosunda oksijenin sudan oluştuğu ve oksijenli nitrifikasyonda tüketildiği durumlar kendi sütunundadır. [Wilfredor, CC0](https://commons.wikimedia.org/wiki/File:Illuminated_plants_at_the_Quebec_Botanical_Garden_nursery.jpg) · [Sera denetimi](../tests/e2e/greenhouse-light600.spec.ts) · [Kemosentez denetimi](../tests/e2e/carbon-energy599.spec.ts)

Fiziksel 66–69, basılı 186–189, mitokondrinin zarlarını, kristalarını, matriksini ve içindeki DNA ile ribozomları adımlara ayırır. Glikoz modeli altı karbonu iki üç karbonlu kolda izler. Krebs döngüsünde iki CO₂ çıkışı ve kabul edicinin yenilenmesi görülür. Evre tablosunun toplam satırı bir glikoz için 6 CO₂, 10 NADH, 2 FADH₂ ve doğrudan net 4 ATP eşdeğeri gösterir. Satır ve sütun başlıklarının hücre ilişkileri ekran okuyucu için korunur. [Kesit, karbon döngüsü ve tablo denetimi](../tests/e2e/mitochondrion-structure764.spec.ts)

Fiziksel 70–76, basılı 190–196, mevcut besin girişleri, bezelye solunum düzeni, oksijensiz solunum, kemiosmoz ve fermantasyon karşılıklarıyla yeniden denetlendi. Küçük ekranda ders, Kopya Kağıdı ve ilgili Aion bölümü çevrimdışı açıldı. Klavye ile adımlama ve işlem sonrası öğrenme kayıtları doğrulandı. [Besin ve gaz göstergesi](../tests/e2e/respiration-path649.spec.ts) · [Oksijensiz solunum](../tests/e2e/anaerobic-energy650.spec.ts) · [İki organelde ATP sentaz](../tests/e2e/chemiosmosis-comparison651.spec.ts) · [Fermantasyon karşılaştırması](../tests/e2e/fermentation-fates652.spec.ts)

## Nöron gövdesi, miyelin ve kimyasal sinaps

MEBİ AYT Biyoloji Bölüm 1’in fiziksel 11–13. sayfaları, basılı 9–11, nöron gövdesi ve glia çizimleriyle iyon pompasının evrelerini gösterir. Özgün ders çiziminde gövdenin altı yapısı seçilebilir. Beş glia hücresi çizimi, yapı ile görevi aynı adımda açıklar. Pompa şemasında sodyum ve potasyum ayrı sayılır. Çözümlü örnek, bir çevrimdeki net yükü verilen iyon sayılarıyla bulur. [Nöron ve glia](https://www.ncbi.nlm.nih.gov/books/NBK28209/) · [Nöron gövdesindeki yapılar](https://pubmed.ncbi.nlm.nih.gov/14381429/)

Fiziksel 14. sayfanın, basılı 12, hızlı kanal evreleri mevcut gerilim-zaman grafiğinde okunur. Fiziksel 15. sayfanın, basılı 13, iki kaynak işlevi ayrı çizimlerde canlandırılır. Miyelinli aksonda yerel akım ile etkin boğum izlenir. Kimyasal sinapsta kesecik, salınma, reseptöre bağlanma ve örnek geri alım görülür. Tek bir etkinin alıcı hücrede mutlaka impuls üretmediği ders metninde açıklanır. [Ders ve Kopya Kağıdı çevrimdışı denetimi](../tests/e2e/neuron-membrane-evidence.spec.ts)

## Merkezî ve çevresel sinir sistemi, beyin ve omurilik

Bölüm 1, fiziksel 16–18 ve basılı 14–16. Merkezî ve çevresel sinir sistemiyle duyu ve motor yönleri dört adımda izlenir. Koruyucu kesitte örümceksi zar bir oluğu köprüler, ince zar beyin yüzeyini izler. Beyin-omurilik sıvısının aralığı ile bu aralıkta bulunan damar ayrı gösterilir. Korteks çiziminde merkezî oluğun iki yanında motor ve somatik duyu alanlarına bakılır. [Ön beyin ve zarlar denetimi](../tests/e2e/nervous-system-map.spec.ts)

Fiziksel 19–20, basılı 17–18. Yandan kesitte pons, orta beyin ile omurilik soğanının arasında, beyincik üçünün arkasında yer alır. Omurilik kesitinin arka kökü duyusal girişi, ön kökü motor çıkışı gösterir. Diz refleksinin doğrudan koluyla ara nöronlu yan kolu ayrı okunur. Önceden yalnız derste görülen ilgili omurilik ve refleks çizimleri Kopya Kağıdı’nda da açılır. [Arka beyin ve omurilik denetimi](../tests/e2e/nervous-system-map.spec.ts)

## Sinir sistemi mekanizmaları ve gözlem

Bölüm 1 fiziksel 22, basılı 20. Sağlam ve hasarlı miyelin şeması doğal boğum aralığı ile önceden örtülü alanın açılmasını ayırır. Özgün iki aşamalı hareket şeması dinlenme sırasında el titremesini ve kısa adımlı yürüyüşü gösterir. [Parkinson belirtileri, NINDS](https://www.ninds.nih.gov/health-information/disorders/parkinsons-disease)

Fiziksel 23, basılı 21. Amiloid oluşumu ve hücre içi tau ilişkisi zarın iki tarafına çizilmiştir. Ayrı fotoğraf, National Institute on Aging’in kamu malı doku kesitlerindeki gözlenebilir kıvrım ve boşluk farklarını gösterir. Fotoğrafın ölçeği ile molekül şemasının ölçeği ders ve Kopya Kağıdı’nda açıklanır. [NIA mekanizma açıklaması](https://www.nia.nih.gov/health/what-happens-brain-alzheimers-disease) · [NIH fotoğrafı](https://www.flickr.com/photos/nihgov/24239522109/) · [Kamu malı kaydı](https://commons.wikimedia.org/wiki/File:Healthy_Brain_and_Severe_AD_Brain_(24239522109).jpg)

Fiziksel 24, basılı 22. Kamu malı Denali yürüyüş fotoğrafı, taşlık zeminde duyu bilgisinin ve somatik motor yolların hareketi ayarlamasını tartışmaya bağlanır. Otonom yolun hedefleri ayrı açıklanır. Her iki gerçek fotoğraf yerel paketten büyütülür ve Esc ile kapanır. [NPS fotoğrafı ve hakları](https://npgallery.nps.gov/AssetDetail/73f66596-92a4-4fed-a6db-c0499458f8b1) · [Çevrimdışı denetim](../tests/e2e/myelin-comparison.spec.ts)

## Endokrin bezlerin konumu ve hipofizin hedefleri

Bölüm 1 fiziksel 25, basılı 23. Gövdedeki bezlerin konumları seçilebilir. Baş, boyun, göğüs, karın ve pelvis ayrı etiketlenir. Tiroit ve paratiroit önden aynı bölgeye düşer, arka yüz ilişkisi ayrı metinle açılır. Hipofiz ve hipotalamusun göreli konumu ile böbrek üstü bezlerinin eşleşmesi ders ve Kopya Kağıdı’nda incelenir. [İki okuyucu denetimi](../tests/e2e/endocrine-location.spec.ts)

Fiziksel 26–27, basılı 24–25. Hipotalamus ve iki lob bir yan kesitte görünür. Ön loba giden portal kan ile arka loba inen akson ayrı adımlardır. Hedef doku şeması GH, FSH, LH, prolaktin, TSH ve ACTH’yi görevleriyle eşler. MSH örneğinde melanosit ve ara bölge bağlantısı ayrıca belirtilir. ADH ile oksitosinin sentez ve salım yerleri önceki modelle birlikte okunur. [Hipofiz fizyolojisi, OpenStax](https://openstax.org/books/anatomy-and-physiology-2e/pages/17-3-the-pituitary-gland-and-hypothalamus) · [Çevrimdışı etkinlik denetimi](../tests/e2e/endocrine-location.spec.ts)

## Tiroit, paratiroit, timüs ve böbrek üstü bezi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1’in fiziksel 28–31. sayfaları, basılı 26–29, boyun ve göğüs yerleşimi ile kalsiyum ve böbrek üstü bezi anlatımlarını içerir. Özgün tiroit çiziminin ön yüzünde gırtlak, soluk borusu ve iki lob görünür. Arka yüzde paratiroitlerin sık rastlanan yerleşimi açılır. Timüs çizimi göğüsteki konumu ve yaşla görülen nitel değişimi gösterir. Kalsitoninin kemik ve böbrek hedefleri, PTH’nin aktif D üzerinden bağırsakla ilişkisi ve böbrek üstü bezinin komşuluğu iki okuyucuda aynı modellerle incelenir. [Endokrin anatomi, OpenStax](https://openstax.org/books/anatomy-and-physiology-2e/pages/17-4-the-thyroid-gland) · [Gerçek okuyucu denetimi](../tests/e2e/thyroid-and-adrenal-roles.spec.ts)

## Pankreas ve eşeysel bezler

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 32–33, basılı 30–31. Pankreas anlatımında kanal ve kan çıkışlarını karşılaştıran mevcut çizim ile insülin ve glukagonun geri bildirim modeli Kopya Kağıdı’na bağlandı. Kaynaktaki yumurtalık, yumurta kanalı ve rahim ilişkisi mevcut özgün ön görünümden okunur. Testis için özgün şema, skrotum sınırını, atardamarın geliş yönünü ve toplardamar ağının dönüşünü ayrı adımlarda açar. [Testis anatomisi, OpenStax](https://openstax.org/books/anatomy-and-physiology-2e/pages/27-1-anatomy-and-physiology-of-the-testicular-reproductive-system) · [İki okuyucu denetimi](../tests/e2e/pancreas-and-gonad-roles.spec.ts)

## Epitel ve temel bağ dokusu

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 34–35, basılı 32–33. Tat tomurcuğu şeması yüzey açıklığı ile dipteki duyu siniri bağlantısını adım adım açar. Salgı epiteli için normal kalın bağırsak bezleri, örtü epiteli için normal rahim iç yüzeyi kullanılır. Farklı örnek dokular, kaynakta karşılaştırılan iki gözlem rolünü gösterir. Mikrograflar özgün JPEG olarak paketlenir. [Bez kesiti, Taraali4, CC BY 4.0](https://commons.wikimedia.org/wiki/File:Microscopic_Histological_Sample_of_the_Human_Colon.jpg) · [Yüzey epiteli, Mikael Häggström, CC0 1.0](https://commons.wikimedia.org/wiki/File:Histology_of_normal_simple_columnar_epithelium_of_the_endometrium.jpg)

Gevşek bağ dokusu çiziminde seçilen etiket matriksi, lifleri, fibroblastı, makrofajı, yağ hücresini veya kılcal damarı gösterir. Ders ve Kopya Kağıdı’nda aynı iki mikrograf büyütülebilir. [İki okuyucu, klavye ve çevrimdışı denetimi](../tests/e2e/epithelial-tissue-roles.spec.ts)

## Deri, koku ve tat

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 36–37, basılı 34–35. Deri şemasında Merkel, Meissner, Krause, Ruffini, Pacini ve serbest sinir uçları konum ve uyaran bakımından karşılaştırılır. Krause için örnek konum ve dokunma işlevi belirtilir. Koku kesitinde Bowman bezi, mukus, siller, kalburlu kemik ve koku soğancığı aynı yol üzerinde üç adımda açılır. Tat bölümünde aynı tomurcuk kesiti yüzey açıklığını ve dokuya bakan sinir bağlantısını birlikte gösterir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/skin-and-olfactory-roles.spec.ts)

## Kulak, koklea ve Korti organı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 38–39, basılı 36–37. Kulak kesitinde ses yolu, oval ve yuvarlak pencere, denge kanalları ve Östaki borusu ayrı seçilir. Koklea kesitinde iki perilenfli bölüm ile endolenfli bölüm yerinde gösterilir. Yakın çizim temel zar, çatı zarı, tüylü hücre ve duyu nöronunu iki durumda karşılaştırır. 85 dBA için NIOSH’un sekiz saatlik işyeri maruziyet ölçütü kullanılır. [NIOSH gürültü ölçütü](https://www.cdc.gov/niosh/noise/about/noise.html) · [İki okuyucu ve çevrimdışı denetimi](../tests/e2e/ear-anatomy-roles.spec.ts)

## İşitme yolu ve denge organları

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 40–41, basılı 38–39. İşitmenin sekiz adımı kulak kesitinden Korti yakın görünümüne ve işitme korteksine ilerler. Sıvı basıncı, tüylü hücrenin dereceli yanıtı ve duyu sinirindeki aksiyon potansiyeli ayrı adımlardır. Sekizinci adım beyin sapını, talamusu ve işitme korteksini gösterir.

Denge kesitleri, dönmeye başlama ve durmada kupulanın karşıt örnek hareketini, sabit hızda göreli hareketin azalmasını ve otolitli tabakanın doğrusal ivme veya baş eğimindeki etkisini gösterir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/hearing-and-balance-roles.spec.ts)

## Gözün katmanları, uyum ve retina

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 42–43, basılı 40–41. Göz kesitinde sklera, koroit, retina, sarı benek, optik disk, optik sinir ve merkezî retina damarları ayrı seçilir. Yakın ve uzak bakış çiziminde kirpiksi kas, asıcı bağ ve mercek aynı adımla değişir. İki adımda sağlıklı gözün odağı retinada kalır.

Retina kesitinde çubuk ve koniler, bipolar ve gangliyon hücreleriyle birlikte görünür. Işığın göze giriş yönü ve bilginin optik sinire iletilme yönü ayrı adımlarda gösterilir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/eye-accommodation-roles.spec.ts)

## Görme alanları ve astigmatizm

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 44–45, basılı 42–43. İki görme alanından gelen ışığın hangi yarı retinaya düştüğü ve burun tarafı liflerinin optik kiyazmada çaprazlanması ayrı seçilir. Kesik hat çaprazlanan lifi gösterir. Renk görmede koni duyarlılıkları ve farklılık türleri açıklanır. [Klinik sınıflama, NEI](https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/color-blindness/types-color-vision-deficiency)

Yatay ve dik doğrultudaki odaklar astigmatizm çiziminde ayrı izlenir. İkinci adımda örnek yönsel düzeltme iki odağı retina düzlemine taşır. Miyopi ve hipermetropi için mevcut ışın karşılaştırması da Kopya Kağıdı’nda açılır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/visual-field-roles.spec.ts)

## Görme işlevleri ve kemik kesiti

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 46–48, basılı 44–46. Önceki sayfadaki odak çizimlerinin verileri karşılaştırma tablosunda okunur. Mercek saydamlığı, yakın uyum, optik sinir ve göz hizası ayrı işlevler olarak açıklanır. [Glokom, NEI](https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/glaucoma)

Uzun kemiğin yetişkin ve büyüme kesitleri ayrı adımlarda açılır. Sık kemiğin osteon şeması, özgün enine kesit mikrografı ve süngerimsi dokunun ilik aralıklarını gösteren çizim aynı bölümde incelenir. Fotoğraf çevrimdışı pakette özgün JPEG olarak yer alır. [Echinaceapallida, Compact bone, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Compact_bone.jpg) · [Ders ve Kopya Kağıdı denetimi](../tests/e2e/bone-observation-roles.spec.ts)

## İskelet bölgeleri ve kaburga bağlantıları

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 49–51, basılı 47–49. Uzun kemik ve büyüme plağı önceki iki kesitle bağlantılıdır. Dört kemik sınıfı silüetleri ve boyut ilişkileriyle karşılaştırılır. Eksen ve üyeler iskeleti aynı önden görünüşte ayrı vurgulanır. İskelet sayısı tipik yetişkin sayımı olarak verilir.

Dokuzuncu ve onuncu çiftlerin bağlantısı sekizinci çiftle aynı grupta görülür. Ön tarafta 7 doğrudan, 3 dolaylı ve 2 serbest çift seçilir. Kolun kürek kemiğiyle, bacağın kalça kemiğiyle eklem yaptığı bölge iki ayrı büyütmede işaretlidir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/skeleton-regions-roles.spec.ts)

## Kıkırdak lifleri ve eklem kesitleri

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 52–53, basılı 50–51. Soluk borusu, kulak kepçesi ve omurlar arası disk ile üç kıkırdak çizimi aynı adımda değişir. Hücre ve lakün büyütmede işaretlenir. Elastik ağ ve belirgin kollajen demetleri ayrı gösterilir. Diskin dış halkası, eklem yüzeyindeki kıkırdak ve menisküsten farklı bir anatomik konum örneğidir.

Sütürde kemik uçlarının kenetlenmesi, omur gövdeleri arasında disk ve diz örneğinde oynar eklem ayrı açılır. Eklem kıkırdağı, sinoviyal sıvı, kapsül ve ligament etiketleri doğrudan ilgili yapıya gider. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/cartilage-joint-roles.spec.ts)

## Kasın örgütlenmesi ve üç kas tipi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 54–56, basılı 52–54. Kas, demet, lif ve miyofibril ölçekleri dört adımda açılır. Tek lifin kesitinde zar, miyofibril, mitokondri ve kalsiyum deposu aynı anda görülebilir. Son adım üç Z çizgisi boyunca iki tekrar birimini gösterir.

İskelet, düz ve kalp kası hücrelerinin biçimi, çekirdekleri, çizgilenmesi ve komşu hücreyle bağlantıları ayrı çizimlerde karşılaştırılır. Kas tipi görünümden tanınır ve ilgili sinirsel denetim metinde açıklanır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/muscle-structure-roles.spec.ts)

## Motor uç plak ve kalsiyum iletişimi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 57–58, basılı 55–56. İki motor nöronun bağlı olduğu lifler çizimde ayrı izlenir. Birim katılımı değişince etkin liflerin sayısı değişir. Motor uç plaktaki asetilkolin ile hücre içi depodan salınan kalsiyum ayrı bölmelerde ve adımlarda gösterilir. Son adımda kalsiyumun depoya yönü tersine döner.

Sarkomerin Z, A, I ve H işaretleri ve ATP’ye bağlı çapraz köprü adımları mevcut modellerle iki okuyucuda açılır. A bandı kalın filamentin tüm boyunu kapsar. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/neuromuscular-roles.spec.ts) · [Sarkomer soru çözümü denetimi](../tests/e2e/sarcomere-figures622.spec.ts)

## Kasın enerji yolları ve kasılma grafiği

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 59–60, basılı 57–58. Kreatin fosfat ile ATP arasındaki fosfat aktarımı efor ve toparlanmada iki yönüyle gösterilir. Üç efor örneğinde kaynak grafiğinden yaklaşık okunan çubuklar ortak yüzde ekseninde açılır. 10 saniye için yaklaşık 15 ve 85, 10 dakika için 80 ve 22, 60 dakika için 94 ve 6 okunur. Yaklaşık okuma, iki yolu tüm enerji üretiminin kesin bilançosu yapmaz.

Tek seğirmede uyarı zamanı, gizli evre, yükselen kuvvet ve gevşeme ayrılır. Toplanma ve fizyolojik tetanus seçildiğinde uyarı işaretleri ve örnek kuvvet eğrisi aynı veriden yeniden üretilir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/muscle-energy-roles.spec.ts)

## Tendon, hareket ve eklem sağlığı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 61–63, basılı 59–61. Dirsek açısı değişirken ön kol ve iki tendonun tutunma noktaları aynı geometriden hareket eder. Omuz ve topukta tendonun sonlandığı kemik ayrı gösterilir. Kırık, çıkık, bağ hasarı, menisküs, osteoartrit ve romatoid artrit etkilenen yapı üzerinden açıklanır. [Burkulma ve gerilme, MedlinePlus](https://medlineplus.gov/sprainsandstrains.html) · [Çıkık, MedlinePlus](https://medlineplus.gov/dislocations.html) · [Osteoartrit, MedlinePlus](https://medlineplus.gov/osteoarthritis.html) · [Romatoid artrit, MedlinePlus](https://medlineplus.gov/rheumatoidarthritis.html)

Köprücük kemiğindeki süreksizlik lisanslı gerçek bir radyografide incelenir. Yürüyüş, koşu ve yüzme fotoğrafları ayak temasını, eklem yönünü ve uzuvların konumunu karşılaştırır. [Radyografi, Bentplate](https://commons.wikimedia.org/wiki/File:Clavicle_Pre-op.png) · [Yürüyüş, NPS](https://npgallery.nps.gov/AssetDetail/73f66596-92a4-4fed-a6db-c0499458f8b1) · [Koşu, Ed Yourdon](https://commons.wikimedia.org/wiki/File:Jogging_couple_-_legs.jpg) · [Yüzme, Mike Meares](https://commons.wikimedia.org/wiki/File:U.S._Navy_retired_Parachute_Rigger_3rd_Class_Michael_Johnson_works_out_with_the_freestyle_stroke_during_Wounded_Warriors_swim_practice_at_Scott_Pool_121114-F-ZB240-0745.jpg) · [Ders ve Kopya Kağıdı denetimi](../tests/e2e/motion-health-roles.spec.ts)

## Sindirim yolu, yağ ve dişler

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 64–66, basılı 62–64. Sindirim yolu ağız, yutak, yemek borusu, mide, ince bağırsak, kolon ve çıkış boyunca açılır. Safra ve pankreas sıvısının lümene katılmasıyla emilimin kana veya lenfe ilerlemesi ayrı oklarla gösterilir.

Yağ damlasının dağılması eşit hacimli küre örneğinde toplam yüzeyi artırır. Lipazın etkisi ayrı molekül aşamasında izlenir. Ağızda damak, küçük dil, dil ve yutak girişi görülebilir. Diş grupları üst çene kemerinde sayılır, mine, dentin ve pulpa mevcut kesitte açılır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/digestion-overview-roles.spec.ts)

## Yutma ve yemek borusunda taşıma

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 67–68, basılı 65–66. Solunum yolu açıkken, yutak geçişinde ve lokma özofagustayken yumuşak damak, gırtlak kapağı ve üst sfinkter ayrı konumlarda gösterilir. Şekil mevcut yutma modelinin geçit durumlarını kullanır.

Dikey yemek borusunda lokmanın arkasındaki kasılma ile önündeki gevşeme aynı konumdan hesaplanır. Modelde 4 cm/s hızla 20 cm yol 5 saniyede tamamlanır. Alt sfinkter açılır ve lokma mide çizimine geçer. Bu süre çizimde tanımlanan örnek değerler içindir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/swallowing-passage-roles.spec.ts)

## Mide duvarı ve bağırsakların bölümleri

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 69–71, basılı 67–69. Mide giriş ve çıkışı önce mevcut organ kesitinde açılır. Duvar ayrıntısı kıvrımlı mukoza, mide bezi, iç eğik, orta halkasal ve dış boyuna lifler, bağ doku ve serozayı ayrı gösterir.

Duodenum, jejunum ve ileum yolu ile villus ve mikrovillus çizimleri ders ve Kopya Kağıdı’nda birlikte açılır. Kolonda çekum ve apendiks, çıkan, yatay, inen ve sigmoid bölümler ile rektum ayrı seçilir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/digestive-wall-roles.spec.ts)

## Tükürük bezleri ve duodenuma açılan kanallar

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 72–73, basılı 70–71. Tükürük bezlerinin üç çifti önden sayılır, yandan kanalların ağızdaki açıklıkları incelenir. Amilaz, mukus, bikarbonat ve ağız savunması iki okuyucuda açıklanır. Pankreasın mevcut organ kesiti duodenum, Wirsung ve endokrin adacıkları ayrı tutar.

Karaciğer, safra kesesi, pankreas ve duodenum aynı şemada görülür. Koledok ve Wirsung ayrı adımlarda vurgulanır. Ortak açıklık yaygın kanal düzenini gösterir. Yetişkinde eritropoietinin başlıca kaynağı böbrek, antikorları salgılayan hücreler plazma hücreleridir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/salivary-gland-roles.spec.ts)

## Sindirim ürünlerinin kan ve lenf yolları

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 74–76, basılı 72–74. Karbonhidrat ve protein hidrolizinde su, enzim, uygulama yeri ve ürün seçilebilir tablolarda eşleşir. Zimojen etkinleşmesi ile peptit bağının kesilmesi ayrı model ve tabloda görülür. Nükleazdan sonra baz, pentoz ve fosfat ayrımı pankreas dersinde açılır.

Villusun kan ve lenf çıkışları iki adımda sağ kulakçığa kadar izlenir. Emici hücre şeması, miselin bulunduğu boşluğu ve şilomikronun hücre içinde paketlenip lenfe geçişini ayırır. Yağların emülsiyonu ve baskın lipaz ürünleri önceki sindirim görselinde korunur. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/nutrient-absorption-roles.spec.ts)

## Sindirim sağlığında doku ve su dengesi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 77–78, basılı 75–76. Lenfin göğüs kanalına dönüşü önceki emilim şemasına bağlı. Midedeki yaranın dört şematik görünümü kapanan yüzeyi karşılaştırır. Reflü, gastrit ve ülser birbirinden mekanizmayla ayrılır. Anal kanal çiziminde iç ve dış yastıkçıklar dişli çizginin iki yanında gösterilir. Kabızlık ve ishal tablosu emilim ile sıvı salgısını karşılaştırır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/digestive-health-roles.spec.ts) · [NIDDK peptik ülser](https://www.niddk.nih.gov/health-information/digestive-diseases/peptic-ulcers-stomach-ulcers/symptoms-causes)

## Kalbin konumu, odacıkları ve dört kapağı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 79–80, basılı 77–78. Kalbin göğüsteki yeri ve duvar katları, önden odacık kesiti ve üstten kapak şeması ayrı gösterilir. Kalbin sağı önden bakanın solundadır. Odacık kesitinde kanın geliş ve çıkış damarları ile septum okunur. Üstten görünüm, AV kapakları ile yarımay kapaklarının yerini ve yaprakçık düzenini karşılaştırır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/heart-anatomy-roles.spec.ts)

## Kalp döngüsü ve kapakların kapanması

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 81–82, basılı 79–80. Üç örnek sürenin genişliği aynı ölçekle hesaplanır. S1 ve S2 işaretleri AV ile yarımay kapaklarının kapanma sırasını gösterir. Mevcut basınç modeli dört kapak kapalıyken de kasılma olabildiğini gösterir. Debi sürgüsü, atım hacmi sabitken dakikadaki atım sayısı ile çevrim süresi arasındaki ilişkiyi yeniden hesaplar. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/cardiac-cycle-roles.spec.ts)

## Kalp ritmi, akciğer ve vücut dolaşımı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 83–84, basılı 81–82. SA ve AV düğümleri, His demeti ve Purkinje ağı mevcut elektriksel iletim şemasında açılır. Asetilkolin, sinirden salınan nörotransmitter örneğidir. İkinci şemada akciğer, baş, bağırsak ve karaciğer, böbrek ve bacak kılcalları sırayla seçilir. Bağırsaktan gelen kanın karaciğere kapı toplardamarıyla ulaşması ayrı gösterilir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/circulation-branches-roles.spec.ts)

## Damar kesitleri, hız, toplam alan ve basınç

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 85–86, basılı 83–84. Atardamar, kılcal ve toplardamarın duvarı ayrı kesitlerde görünür. Kas ve elastik lif, dış bağ doku, iç endotel ve lümen işleviyle ilişkilendirilir. Modelde sabit debi 120 cm³/s iken hız, her düzeyin toplam alanından hesaplanır. Dolaşım boyunca ortalama basınç örnek değerlerle ayrı grafikte gösterilir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/vessel-comparison-roles.spec.ts)

## Kılcal boyunca Starling örneği

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 87, basılı 85. 40 ve 15 mmHg arasındaki kılcal basınç çizgisi 25 mmHg’lik karşı etkiden ayrı gösterilir. Konum sürgüsü, %60’taki kesişmeyi ve iki uçtaki net basınç yönünü aynı sayılardan hesaplar. Ara değerler doğrusal öğretim varsayımına dayanır. Damar altındaki ok basınç yönünü anlatır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/capillary-gradient-roles.spec.ts)

Aynı sayfadaki karşıt yönler iki mevcut özgün sorunun köküne ayrı çizimlerle bağlandı. İlk çizim verilen basınçları ve yönlerini gösterir. İpucu işaretleri tabloyla hatırlatır. Son çözüm çizimi, ilgili adım açılınca 40 ve 15 mmHg için net yönün ters olduğunu gösterir. Şıklar ve cevaplar mevcut soru sürümlerine bağlıdır. [Çevrimdışı soru ve yardım denetimi](../tests/e2e/starling-question-roles.spec.ts)

## Kan yayması ve alyuvar kesiti

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 88–89, basılı 86–87. İki gerçek kan yayması alyuvar, lenfosit ve nötrofil karşılaştırmasına eşlik eder. Alyuvarın üstten görünümü ve yandan kesiti aynı yapının iki öğretim çizimidir. Semantik tablo fibrinojenin plazma ile serum arasında nasıl ayrıldığını karşılaştırır. İki mikrograf uygulamayla paketlenir. [Çevrimdışı ders ve Kopya Kağıdı denetimi](../tests/e2e/blood-observation-roles.spec.ts) · [CDC PHIL 18862](https://wwwn.cdc.gov/phil/Details.aspx?pid=18862) · [CDC PHIL 18910](https://wwwn.cdc.gov/phil/Details.aspx?pid=18910)

## Damar zedelenmesi, trombosit tıkacı ve fibrin

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 89, basılı 87. Kaynaktaki damar kesiti dört adımda açılır. Önce kolajen ve trombositler, ardından protrombinden trombin ve fibrinojenden fibrin ağı gösterilir. Oklar hangi maddenin hangi basamakta değiştiğini belirtir. Alyuvarlar, tıkaç ve fibrin iplikleri farklı şekillerle işaretlenir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/blood-clot-roles.spec.ts)

## ABO antijenleri ve antikorları

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 90, basılı 88. Kaynak tablosundaki dört kan grubu hem seçilebilir tabloda hem etkileşimli çizimde aynı veriden üretilir. A antijeni yuvarlak, B antijeni baklava işaretiyle gösterilir. Şekil, hücre zarındaki antijeni ve sıvıdaki antikoru ayrı alanlarda açıkça adlandırır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/blood-group-roles.spec.ts) · [OpenStax, ABO ve Rh](https://openstax.org/books/anatomy-and-physiology-2e/pages/18-6-blood-typing)

## Antikor köprüsü ve RhD

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 90, basılı 88. Anti-A, aynı çizimde A yüzeylerini bağlar ve B yüzeyleri arasında köprü kurmaz. İkinci model A işaretini sabit tutup D işaretini değiştirir. Anti-D’nin bir karşılaşmadan sonra gelişebildiği ayrıca anlatılır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/blood-immune-binding-roles.spec.ts) · [OpenStax, ABO ve Rh](https://openstax.org/books/anatomy-and-physiology-2e/pages/18-6-blood-typing)

## Lenf kılcalının duvarı ve toplayıcı kapaklar

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 91–92, basılı 89–90. Örtüşen hücre kenarları iki farklı basınç durumunda açık ya da kapalı görünür. Üçüncü adım, büyük damarın iç kapağını aynı öğretim modelinde ayrı gösterir. Sıvının, proteinlerin ve bağırsaktan taşınan yağların lenf yoluyla kana dönüşü ders ve Kopya Kağıdı’nda açıklanır. [Çevrimdışı denetim](../tests/e2e/lymph-entry-roles.spec.ts) · [OpenStax, lenf sistemi](https://openstax.org/books/anatomy-and-physiology-2e/pages/21-1-anatomy-of-the-lymphatic-and-immune-systems)

## Lenf kanalları ve sağ kulakçığa dönüş

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 93, basılı 91. Kaynağın ortak dönüş şeması üç başlangıç bölgesine ayrıldı. Bacak ve bağırsak yolu Peke sarnıcından geçer. Sol üst bölge göğüs kanalına, sağ üst bölge sağ lenf kanalına katılır. Venöz köşeden sonra kan ve lenf aynı dönüş yolunu izler. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/lymph-return-roles.spec.ts) · [OpenStax, lenf sistemi](https://openstax.org/books/anatomy-and-physiology-2e/pages/21-1-anatomy-of-the-lymphatic-and-immune-systems)

## Arter duvarındaki plak ve akışı kesen pıhtı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 93–94, basılı 91–92. Damarın açık, plakla daralmış ve pıhtıyla tıkanmış üç görünümü aynı çizimde karşılaştırılır. Ayrı semantik tablo arter duvarı, toplardamar kapağı, koroner dolaşım ve beyin dolaşımındaki değişimleri ilişkilendirir. İnmede tıkanma ve kanama ayrılır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/artery-narrowing-roles.spec.ts) · [NHLBI, ateroskleroz](https://www.nhlbi.nih.gov/health/atherosclerosis)

## Toplardamar kapağı ve kan doku kavramları

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 94–95, basılı 92–93. Kapak modelinde önce kalbe doğru akış, sonra geri akışı durduran sağlam kapak ve açık aralıktan geri kaçış izlenir. Semantik tabloda anemi ile talasemi hemoglobin, lösemi kan yapıcı hücre, kangren ise etkilenen doku üzerinden ayırt edilir. Akyuvar sayısı lösemi için tek başına belirleyici sayılmaz. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/venous-return-roles.spec.ts) · [NHLBI, varis](https://www.nhlbi.nih.gov/health/varicose-veins) · [NHLBI, talasemi](https://www.nhlbi.nih.gov/health/thalassemia)

## Fagositoz adımları ve doğal öldürücü hücre

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 96, basılı 94. Beş adımlı öğretim çiziminde parçacık önce zarla çevrilir, fagozoma alınır, lizozomla birleşir, sindirilir ve kalıntı dışarı bırakılır. NIAID’nin renklendirilmiş elektron mikrografı tek insan NK hücresinin yüzeyini gösterir. Hücreler arası temasın öğretim çizimi ayrıca ele alınır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/innate-observation-roles.spec.ts) · [NIAID, CC BY 2.0](https://commons.wikimedia.org/wiki/File:Human_Natural_Killer_Cell_(29120480442).jpg)

## Yerel yangı ve interferon sinyali

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 97, basılı 95. Yangı modelinde mast hücresinden çıkan haberci molekül, damar genişlemesi, sıvının dokuya geçişi ve fagosit göçü ayrı açılır. İkinci model interferon sinyalinin komşu hücreye ulaşmasını ve oradaki savunma yanıtını gösterir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/inflammation-signal-roles.spec.ts) · [OpenStax, doğal savunma ve yangı](https://openstax.org/books/anatomy-and-physiology-2e/pages/21-2-barrier-defenses-and-the-innate-immune-response)

## Yardımcı ve sitotoksik T hücreleri

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 98, basılı 96. Hücresel bağışıklık anlatımına özgün, iki adımlı bir çizim eklendi. Yardımcı T hücresi diğer bağışıklık hücrelerine düzenleyici sinyal gönderir. Sitotoksik T hücresi uygun antijen parçasını yüzeyinde sergileyen hedefle temas eder ve programlı hücre ölümünü destekleyebilir. Humoral yanıttaki B hücresi ve antikor çizimi aynı dersin önceki bölümünde açılır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/adaptive-t-cell-roles.spec.ts) · [OpenStax, T lenfositleri](https://openstax.org/books/anatomy-and-physiology-2e/pages/21-3-the-adaptive-immune-response-t-lymphocytes-and-their-functional-types)

## İlk ve ikinci antikor yanıtı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 99, basılı 97. Kaynağın zaman ve antikor yanıtı eksenleri korundu. İlk A eğrisi iki durumda aynı. İkinci karşılaşmada A seçildiğinde daha hızlı ve yüksek nitel A yanıtı gösterilir. B seçildiğinde ilk A yanıtından kalan eğri ve ayrı bir birincil B eğrisi görünür. Eğriler ölçüm veya kişiye özgü koruma tahmini içermez. Aynı model anlatımda, Kopya Kağıdı’nda ve Bağışıklık Arşivi hikâyesinde açılır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/antibody-memory-roles.spec.ts) · [OpenStax, B lenfositleri ve antikorlar](https://openstax.org/books/anatomy-and-physiology-2e/pages/21-4-the-adaptive-immune-response-b-lymphocytes-and-antibodies)

## Bağışıklığın kaynağı ve hedefi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 99, basılı 97. İlk tabloda aktif ve pasif bağışıklık yanıtın kaynağı, başlangıcı, örneği ve bellek oluşumuyla karşılaştırılır. İkinci tabloda alerji, otoimmünite ve bağışıklık yetersizliği yanıtın hedefi veya yeterliliğine göre ayırt edilir. Her iki tabloda hücreler seçilebilir ve satır ile sütun başlıkları ekran okuyucuya sunulur. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/immunity-comparison-roles.spec.ts) · [OpenStax, bağışıklığın çalışma biçimini etkileyen durumlar](https://openstax.org/books/anatomy-and-physiology-2e/pages/21-6-diseases-associated-with-depressed-or-overactive-immune-responses)

## Burundan akciğere hava yolu

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 100, basılı 98. Özgün şema burun, yutak, gırtlak, soluk borusu, bronşlar ve diyaframı dört adımda tanıtır. NASA’nın STS085-327-026 fotoğrafı uyku durumunu gösterir. NIAID’nin Ryan Kissinger imzalı anatomi çizimi gırtlaktan iki akciğere ayrılan bronşların yapısını gösterir. Kaynaktaki kalbin akciğerlerle komşuluğu akciğer kesitiyle ayrıca incelenir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/human-airway-observations.spec.ts) · [OpenStax, solunum organları](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-1-organs-and-structures-of-the-respiratory-system) · [NASA görev fotoğrafı](https://commons.wikimedia.org/wiki/File:Payload_specialist_Bjarni_V._Tryggvason_sleeps_on_the_Space_Shuttle_Discovery%27s_mid-deck_floor.jpg) · [NIAID BioArt](https://bioart.niaid.nih.gov/bioart/231)

## Burun, yutak ve gırtlak

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 101, basılı 99. Burun kıllarının, mukusun ve kılcal damarların katkısı semantik tablodadır. Yutak bölümünde sindirim dersindeki aynı yandan görünüm açılır. Yumuşak damak, gırtlak kapağı ve yemek borusu girişinin ortak davranışı görülür. Gırtlağın ayrı, yukarıdan modeli sakin soluk ile ses çıkarma sırasında kıvrımların açıklığını karşılaştırır. [Çevrimdışı denetim](../tests/e2e/upper-airway-roles.spec.ts) · [OpenStax, solunum organları](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-1-organs-and-structures-of-the-respiratory-system)

## Soluk borusunun kesiti ve silli yüzey

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 102, basılı 100. Enine kesit, C biçimli kıkırdak, arka düz kas, epitel ile bağ dokunun konumunu gösterir. Boyuna görünümde mukus yutağa, soluk alma sırasında hava akciğere doğru ilerler. John.devos’un insan soluk borusu mikrografında C, G, B ve BM işaretleri Türkçe açıklanır. [Çevrimdışı denetim](../tests/e2e/tracheal-wall-roles.spec.ts) · [OpenStax, soluk borusu ve bronşlar](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-1-organs-and-structures-of-the-respiratory-system) · [John.devos, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Masson%27s_trichrome_staining_of_the_Human_trachea.jpg)

## Akciğerlerin yerleşimi ve plevra

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 102, basılı 100. Önden görünüm iki akciğeri, kalbi ve diyaframı birlikte gösterir. Büyütülmüş kesitte dış ve iç plevra yapraklarının arasında ince sıvı filmi izlenir. Son adımda göğüs duvarı dışa hareket ederken akciğer sınırının yeri de değişir. Model plevra aralığını okunabilmesi için büyütür. [Çevrimdışı denetim](../tests/e2e/thorax-pleura-roles.spec.ts) · [OpenStax, akciğerler](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-2-the-lungs)

## Alveole yakınlaşma ve gaz yönleri

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 103, basılı 101. Akciğer lobları, hava yolunun dalları ve bronşiyol ucundaki alveoller aynı modelin üç aşamasıdır. Gaz değişimi kesitinde oksijenin ve karbondioksitin okları ayrı açılır. Hücre modelinde ince yüzeyi oluşturan Tip I ve sürfaktan salgılayan Tip II hücreler seçilebilir. Üç model ders ve Kopya Kağıdı’nda paylaşılır. [Çevrimdışı denetim](../tests/e2e/alveolar-exchange-roles.spec.ts) · [OpenStax, akciğer yapısı ve gaz değişimi](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange)

## Kaburga, diyafram ve hava akışı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 104, basılı 102. Üç adımlı model soluk alma, sonundaki basınç eşitliği ve sakin soluk vermeyi gösterir. Kaburgaların yeri, diyafram ve hava oku birlikte değişir. Basınç eşitliğinde göğüs geniş kalırken hava oku kalkar. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/breathing-chest-roles.spec.ts) · [OpenStax, soluk alışverişi](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing)

Fiziksel 88–89’daki plazma ve serum tablosunda iki sıvının özellikleri birlikte okunur. Öğrenci birini seçtiğinde fibrinojenin sıvıda kalması veya fibrin ağına katılması açıklanır. Klavye seçimi öğrenme puanı üretmez. [Kan dokusunun çevrimdışı denetimi](../tests/e2e/blood-observation-roles.spec.ts)

## CO₂ geri bildirimi ve solunumun denetlenmesi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 105, basılı 103. Pons ve omurilik soğanı sinir sistemiyle paylaşılan yandan kesitte seçilir. Ayrı akış şemasında yerel pH değişimi, sinyalin merkeze gelişi, solunum kaslarına motor çıkış ve CO₂’nin uzaklaşması dört adımda açılır. Son adımın oku CO₂ artışına ters etkiyi gösterir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/respiration-control-roles.spec.ts) · [OpenStax, solunumun kontrolü](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing)

## Oksijenin kanda izlediği yol

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 106, basılı 104. Üç adım alveolde yüklenmeyi, sol kalpten dokuya ulaşmayı ve doku kılcalında bırakılmayı gösterir. Semantik tablo hemoglobine bağlı ve plazmada çözünmüş yaklaşık payları toplam taşınan oksijene göre verir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/oxygen-transport-roles.spec.ts)

## Üç pH eğrisinde aynı basınç

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 107, basılı 105. Kaynak grafiğinin pH sırası ve eksenleri korunur. Öğrenci tek basınç çizgisini hareket ettirerek üç eğriyi aynı noktada okur. İşaretli yüzdeler uygulamadaki Hill modelinin 24, 28 ve 34 P₅₀ değerleriyle hesaplanır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/oxygen-ph-roles.spec.ts)

## Karbondioksitin akciğere dönüşü

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 107–108, basılı 105–106. Doku kılcalından sağ kalp ve akciğere giden dolaşım gösterilir. Alveole ulaşmadan önce çözünmüş CO₂, hemoglobine bağlı CO₂ ve bikarbonatın izlediği üç yol ayrı açılır. Bikarbonatın alyuvara dönüşü ve klorürün ters yönü aynı adımda izlenir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/carbon-dioxide-return-roles.spec.ts)

## Bronşiyol daralması ve alveol duvarı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 108–109, basılı 106–107. Nitel modelde açık ve daralmış bronşiyolün iç açıklığı karşılaştırılır. Başka bir adım normal alveol bölmelerini ve amfizemdeki duvar kaybını gösterir. Genişlemiş hava boşlukları Mikael Häggström’ün gerçek mikrografında da görülebilir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/airway-disease-roles.spec.ts) · [CC0 1.0 mikrograf](https://commons.wikimedia.org/wiki/File:Histopathology_of_emphysema.jpg) · [NHLBI risk etkenleri](https://www.nhlbi.nih.gov/health/copd/causes)

## Alveolde sıvı ve solunum sağlığı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 110, basılı 108. Öğretim kesiti havalanan alveol ile birikim olan alveolde oksijen yolunu karşılaştırır. Solunum sağlığı tablosu önlemleri hedefledikleri etkenle eşleştirir. Derse ek bir klinik örnek olarak James Heilman’ın anonim çocuk göğüs görüntüsü gösterilir. Hastane ortamı fotoğrafı için uygun bir kaynak aranıyor. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/pneumonia-alveolus-roles.spec.ts) · [CC BY-SA 4.0 radyografi](https://commons.wikimedia.org/wiki/File:RtPneuKidMark.png) · [NHLBI, zatürre](https://www.nhlbi.nih.gov/health/pneumonia)

## Üriner yol ve azotlu atıklar

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 111, basılı 109. İki böbreğin önden görünümünde idrar ve kan yolları ayrı açılır. Tablo amonyak, üre ve ürik asidin su ilişkisini tür örnekleriyle karşılaştırır. Ürik asidin insan vücudunda pürin yıkımından oluştuğu belirtilir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/urinary-tract-roles.spec.ts) · [NIDDK, böbreğin işleyişi](https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work) · [OpenStax, azotlu atıklar](https://openstax.org/books/biology-2e/pages/41-4-nitrogenous-wastes)

## Böbrek kesitinde damarlar ve toplama yolu

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 112, basılı 110. Kesitteki korteks, medulla, kaliks, pelvis ve üreterin yanında giriş ve çıkış damarları ve toplama kanalları seçilebilir. Piramit uçlarındaki papilla, idrarın kalikslere geçişini gösterir. Böbreküstü bezinin ayrı konumu endokrin dersindeki aynı çizimden açılır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/kidney-section-roles.spec.ts)

## Nefron ve böbrek cisimciği

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 113, basılı 111. İlk çizimde nefronun korteks ve medulladaki bölümleri izlenir. İkinci çizimde getirici ve götürücü arteriyoller ile Bowman aralığından proksimal tüpe geçen süzüntü ayrı açılır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/nephron-anatomy-roles.spec.ts)

## Nefronun beş tüp bölümü

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 114, basılı 112. Proksimal tüp, Henle kulpunun iki kolu ve distal tüpün iki bölümü aynı çizimde seçilir. Her seçimin açıklaması bölgedeki su ve tuz taşınmasını veya hormon etkisini ayırır. Ders metni çıkan kolun ince ve kalın kısımlarındaki tuz taşınmasını ayrı açıklar. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/nephron-tubule-roles.spec.ts)

## Glomerulusta üç süzme katmanı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 114–115, basılı 112–113. Glomerulus endotelinin pencereleri, ortak bazal membran ve podosit ayakları aynı kesitte gösterilir. Su ve küçük maddelerin geçişi, kan hücreleri ve büyük proteinlerin tutulmasıyla karşılaştırılır. Süzülmeye kan basıncı katkı verir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/glomerular-barrier-roles.spec.ts)

## Nefronda dört yön ve toplama kanalı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 115, basılı 113. Kan ve tüp bölmelerinde süzülme, geri emilim, salgılama ve atım okları ayrı açılır. Atılan miktar, dersteki 100 + 20 − 90 = 30 mg/dakika öğretim örneğiyle gösterilir. Toplama kanalında ADH etkisi seçildiğinde su okları değişir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/nephron-process-roles.spec.ts)

## Hacim azalınca derişim ne olur?

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 116, basılı 114. Proksimal tüp ve Henle’nin iki kolunda su ve çözünen miktarının değişimi aynı örnek üzerinden izlenir. Başlangıç değeri değiştiğinde kolonlar ve derişim işlemi aynı veriden hesaplanır. Modelin ölçüleri öğretim örneğidir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/nephron-concentration-roles.spec.ts)

## Eşik ve taşıma kapasitesi

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 117, basılı 115. Öğrenci süzülen yükü değiştirir ve kalan atılma miktarını aynı eksende görür. Kaynaktaki eşik üstünde geri emilimin durduğu ifadesi düzeltilmiştir. Modelde taşıyıcılar 100 mg/dakika kapasitesinde çalışmaya devam eder. Distal ve toplama bölgelerinde ADH, aldosteron ve asit-baz düzeni ayrı satırlarda gösterilir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/nephron-threshold-roles.spec.ts)

## Günlük böbrek bilançosu ve NK teması

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 118, basılı 116. Kaynağın yaklaşık günlük kan akışı, ilk süzüntü ve idrar hacimleri ayrı aşamalarda okunur. İdrar hacmi değiştiğinde geri alınan suyun model değeri aynı veriden hesaplanır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/daily-renal-balance-roles.spec.ts)

Fiziksel 96, basılı 94, doğal öldürücü hücre ile hedefin temasını gösteren görsel. Yeniden kullanım için Stinchcombe ve arkadaşlarının yayımladığı özgün mikrograf kullanılır. Öğrenci alt sıradaki d panelinde iki hücrenin temas sınırını bulur. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/nk-contact-photo-roles.spec.ts) · [Stinchcombe ve ark., Şekil 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC3149597/figure/F1/) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)

## ADH geri bildirimi ve bikarbonat tamponu

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 119, basılı 117. Su kaybı başladığında iki durumlu model plazma derişimini, arka hipofizden ADH salınımını ve toplama kanalının su yanıtını birbirine bağlar. Tersinir denklemde kaynakta yer değiştiren etiketler düzeltilmiştir. H₂CO₃ karbonik asit, HCO₃⁻ bikarbonattır. İkinci adım akciğer ve böbrek katkılarını gösterir. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/renal-homeostasis-roles.spec.ts)

## Böbrek taşı ve idrar akışı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 120, basılı 118. Üriner organların önceki önden çizimiyle birlikte böbrek havuzcuğundan üretere açık ve daralmış akış karşılaştırılır. Tablo sistit ve üretritin yerini, akut hasar ve kronik hastalık tanımlarındaki süreyi açıklar. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/renal-disorder-roles.spec.ts) · [NIDDK, böbrek taşları](https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones) · [KDIGO, kronik böbrek hastalığı](https://kdigo.org/guidelines/ckd-evaluation-and-management/)

## Diyaliz zarında iki taraf

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 121, basılı 119. Metindeki seçici geçiş, iki eşit hacimle kapalı öğretim modeline dönüştürüldü. Üre sayısı 8 ve 2 iken 5 ve 5 olur. Büyük proteinler kan tarafında kalır. Sağlık tablosu diyaliz ve naklin farklı görevlerini anlatır. [Ders ve Kopya Kağıdı denetimi](../tests/e2e/dialysis-membrane-roles.spec.ts) · [NIDDK, hemodiyaliz](https://www.niddk.nih.gov/health-information/kidney-disease/kidney-failure/hemodialysis)

## Üreme girişi, gametten zigota

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 122, basılı 120. Üreme girişinde döllenmeyi gösteren çizim, embriyo dersindeki dört adımlı modelle aynı veriden açılır. Testis kesiti, tüpçük ve sperm taşıma yolu Bölüm 2 fiziksel 1–2 ile kaynak kanıtını paylaşır. Tüpçük dokusu ve gerçek sperm mikrografı ayrı gözlem öğeleridir. [Üreme girişinin iki okuyucusu](../tests/e2e/reproductive-overview-roles.spec.ts) · [Tüpçük ve taşıma denetimi](../tests/e2e/testis-observation702.spec.ts) · [Embriyo dersindeki döllenme adımları](../tests/e2e/fertilization-steps708.spec.ts)

## Solunum maskesi ve çocuk bakımı

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 109–110, basılı 107–108. Kaynak fotoğraflarındaki maske konumu ve çocuk bakım ortamı iki özgün öğretim çiziminde ele alınır. Bronşiyol daralması ve alveol sıvısı ilgili kesitlerinde incelenir. Çocuk göğüs radyografisi klinik bir örnek olarak kendi kaynak ve lisans bilgisiyle açılır. [İki okuyucuda çizim ve radyografi denetimi](../tests/e2e/respiratory-care-context-roles.spec.ts)

## Dört biyoloji çiziminde mobil etiketler

320 ve 375 pikselde geniş tarayıcı denetimi, glia şemasında miyelin etiketlerini, DNA paketlenmesinde Histon ve çekirdeği satırlarını, zar pompasında aynı sıradaki iyonları ve protein sentezinde büyük alt birimin dış çizgisini işaretledi. İlgili çizimlerde satır araları, iyon merkezleri ve alt birimin başlık boşluğu yeniden yerleştirildi. [Uzak geniş denetimin bulguları](https://github.com/kaansavukduran/yksmania/actions/runs/47335559843/job/145053790441) · [Genel SVG denetimi](../tests/e2e/figure-overlap-052.spec.ts)

Aynı dört dersin tüm şekil durumları 320, 375 ve 1280 pikselde tekrar tarandı. İlk adayın iki dar ekran bulgusu yeniden üretildi. Düzeltmeden sonra üç genişlikte de bu dört derste etiket çakışması kalmadı. Tam tarayıcı denetimi ve iki canlı yayın ayrı izlenir.

## Nefron bölümlerini çizimden seç

MEBİ AYT Biyoloji Konu Özetleri Bölüm 1 fiziksel 114, basılı 112. Beş tüp bölgesinin adı çizimde ve klavyeli düğme grubunda seçilebilir. İki yoldan seçildiğinde aynı tüp parçası ve madde taşıma açıklaması gösterilir. Tam birim denetiminde eksik bulunan çizim üzerindeki bağlantı böyle tamamlandı. [Çizim ve klavye denetimi](../tests/e2e/nephron-tubule-roles.spec.ts) · [Seçimlerin genel denetimi](../tests/figure-picks.test.ts)

## Popülasyon ve döllenme etiketleri

320 pikselde hayatta kalma grafiğinin 1.000 etiketi, yaş sıfır seçildiğinde aynı konumdaki üç işarete değiyordu. Eksen etiketleri sola alındı. Döllenme çiziminin üçüncü adımında granül açıklaması ve oku ayrıştı. Aynı çizim hem üreme girişinde hem erkek üreme organları dersinde açılır. Bu üç ders ve önceki beş biyoloji çizim dersi 320, 375 ve 1280 pikselde aynı yerleşim koşullarıyla yeniden geçti. [Genel yerleşim denetimi](../tests/e2e/figure-overlap-052.spec.ts) · [Döllenme akışı](../tests/e2e/fertilization-steps708.spec.ts)

## DNA dersinde önceki ve yeni bölümler

Eski tarayıcı denetimi 17 sayfa beklerken DNA eşlenmesinde 19 anlatım bölümü açıldı. Yoğunluk bantları ve halkasal köken olmak üzere eklenen iki bölümün çizimleri, önceki bağımsız alıştırma ve önceki çözüm örnekleriyle birlikte dersin normal içindekiler listesinden ve Kopya Kağıdından çevrimdışı açılır. Masaüstü ve 320 piksel büyük yazı akışında bunların tamamı ayrı denetlenir. [Tarayıcı denetimi](../tests/e2e/source-extensions-020.spec.ts) · [İlk uzak denetim](https://github.com/kaansavukduran/yksmania/actions/runs/47335559843/job/145053790335)
