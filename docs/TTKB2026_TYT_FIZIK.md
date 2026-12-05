# TYT Fizik · TTKB 2026 karşılaştırması

0.329.0 çalışma ağacındaki 24 TYT Fizik satırı, ders kimliğiyle gerçek anlatıma ve konu kimliğiyle yerleşik Kopya Kağıdı’na bağlandı. `studyGuide(lessonId)` ve `studyCheatSheet(topicId)` kayıtları çalıştırılarak ilk bölüm ve toplamlar yeniden okundu. 24/24 anlatım, 24/24 örnek içeren Kopya Kağıdı ve 24/24 hikâye bağı var. Bu ölçüm tarayıcıda kullanım, kaynak PDF aktarımının tamamlanması veya konu başına tüm alt kazanımların kabulü hakkında karar vermez. Depodaki 7/24, kısmi **kaynak kağıdı aktarımının** ayrı sayacıdır.

**Kaynak.** TTKB 2026 YKS konu ve kazanımları, 581 fiziksel sayfa. Yerel PDF SHA-256 `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Fiziksel 154–168 metin katmanı ve sayfa görüntüleri gözden geçirildi. 154 fizik bölümü ayırıcı kapağıdır. TYT ortak dayanağı 155–168, 9. ve 10. sınıf fizik bölümüdür. 168’in altında 11. sınıf başlar. PDF bu sayfalarda öğretim yönergeleri içerir. Sorunun veya kaynak kitabın özgün görselinin ayrı belge ve fiziksel sayfadan doğrulanması gerekir. Bu, **2026 karşılaştırmasıdır**. 2027 ÖSYM kapsamı ve sorulacak başlıklar bu çalışmada doğrulanmadı. [TTKB 2026 duyurusu](https://ttkb.meb.gov.tr/www/icerik_goruntule.php?DIL=tr&KNO=831&slug=osym-tarafindan-2026-yilinda-gerceklestirilecek-quotyuksekogretim-kurumlari-sinavi-yksquotna-esas-derslere-ait-konu-ve-kazanimlar)

**Tablo.** A/K, uygulamadaki ilk anlatım/Kopya Kağıdı bölüm başlığıdır. Bölüm ve örnek sayıları A/K sırasındadır. Figür sütunu anlatımda başlıkla eşleşen etkileşimli/toplam figür sayısıdır. Görsel kayıt türü `param`, `steps` veya `picks` olduğunda etkileşimli sayıldı. Fotoğraf ve bağımsız `VisualLab` sayıları bu sütuna girmez. Rotanın uygulama köküne göre biçimi `#/lesson?id=<ders kimliği>` ve `#/cheatsheets?topic=<konu kimliği>`.

| Konu ve kimlik | Fiziksel s. · TTKB maddesi | Ortak kapsam | İlk anlatım bölümü | İlk Kopya Kağıdı bölümü | Bölüm A/K · örnek A/K | Anlatım figürü |
| --- | --- | --- | --- | --- | --- | ---: | ---: |
| Fizik Bilimine Giriş<br>`detail-114` · `fizik-bilimine-giris` | 155 · 9.1.1.1–9.1.4.1 | Fiziğin rolü, uygulama alanları, niceliklerin sınıflandırılması, araştırma merkezleri | Fizik sorusu ölçülebilir ilişki arar | Fizik sorusu ölçülebilir ilişki arar | 23/23 · 8/8 | 7/7 |
| Madde bilgisi<br>`detail-115` · `madde-ozkutle` | 155–156 · 9.2.1.1–2, 9.2.2.1, 9.2.3.1 | Özkütle ve grafikleri, dayanıklılık, adezyon, kohezyon ve kılcallık | Kütle ağırlıkla aynı değildir | Kütle ağırlıkla aynı değildir | 25/25 · 8/8 | 6/6 |
| Doğrusal hareket<br>`detail-116` · `dogrusal-hareket` | 156–157 · 9.3.1.1–6 | Yol/yer değiştirme, sürat/hız, düzgün hareket grafikleri, ortalama hız, sabit ivme ve referans | Hareket gözlemci ve referansla tanımlanır | Hareket gözlemci ve referansla tanımlanır | 25/25 · 9/9 | 3/10 |
| Newton hareket yasaları<br>`detail-117` · `newton` | 157–158 · 9.3.2.1, 9.3.3.1–3, 9.3.4.1 | Net kuvvet, dengelenmiş kuvvetler, serbest cisim diyagramı, etki–tepki ve sürtünme | Hareketi tarif etmek ile nedenini açıklamak | Hareketi tarif etmek ile nedenini açıklamak | 13/13 · 6/4 | 8/12 |
| Enerji ve hareket<br>`detail-118` · `enerji-ve-hareket` | 158–159 · 9.4.1.1–2, 9.4.2.1, 9.4.3.1–2, 9.4.4.1–2, 9.4.5.1 | İş–güç, mekanik enerji, dönüşüm, verim, enerji kaynakları | Yorulmak ile fiziksel iş aynı değildir | Yorulmak ile fiziksel iş aynı değildir | 32/32 · 15/15 | 20/28 |
| Isı ve sıcaklık<br>`detail-119` · `isi-ve-sicaklik` | 159–160 · 9.5.1.1–5, 9.5.3.1, 9.5.4.1–5 | Isı/sıcaklık/iç enerji, termometre, ölçekler, öz ısı, denge, iletim ve yalıtım | Aynı hikâyede üç farklı nicelik | Aynı hikâyede üç farklı nicelik | 15/15 · 10/6 | 8/14 |
| Genleşme<br>`detail-120` · `genlesme` | 160–161 · 9.5.5.1 | Katı ve sıvılarda genleşme/büzülme, su ve buzun günlük etkileri; hesap dışı | Isınan taneciği değil, tanecikler arası düzeni büyüt | Isınan taneciği değil, tanecikler arası düzeni büyüt | 9/9 · 6/4 | 4/9 |
| Isı ve Sıcaklık: Hâl Değişimi<br>`detail-121` · `hal-degisimi` | 159–160 · 9.5.2.1 | Saf maddede hâl değişimi için gerekli ısıya etki eden değişkenler; s.159 başlık, s.160 kazanım | Geçişin adını başlangıç ve sondan kur | Geçişin adını başlangıç ve sondan kur | 9/9 · 7/4 | 4/8 |
| Durgun elektrik<br>`detail-122` · `durgun-elektrik` | 161 · 9.6.1.1–4 | Elektriklenme, yük korunumu ve dağılımı, iletken/yalıtkan, etkileşim ve alan | Nötr, yüksüz parçacıklardan oluşmuş demek değildir | Nötr, yüksüz parçacıklardan oluşmuş demek değildir | 10/10 · 6/4 | 6/6 |
| Elektrik akımı<br>`detail-123` · `elektrik-akimi` | 161–162 · 10.1.1.1–2, 10.1.2.1–4 | Akım–gerilim–direnç, seri/paralel devre ve üreteç, enerji–güç, güvenlik | Yük hareketi var; yük tüketimi yok | Akım, geçen yükün hızıdır | 12/16 · 7/5 | 4/7 |
| Mıknatıslar ve manyetik alan<br>`detail-124` · `miknatislar-ve-manyetik-alan` | 162–163 · 10.1.3.1, 10.1.4.1–2 | Mıknatıs, alan çizgileri, akımlı düz tel, Dünya’nın alanı ve pusula | Kutupları ayırmak, kutbu tek başına üretmek değildir | Kutupları ayırmak, kutbu tek başına üretmek değildir | 9/9 · 6/4 | 5/5 |
| Basınç<br>`detail-125` · `basinc` | 163 · 10.2.1.1–2 | Katı/sıvı/gaz basıncı ve basınç kuvveti, Pascal, akış sürati ve Bernoulli ilişkisi | Birim alana düşen etkiyi düşün | Kuvvet ile basıncı ayır | 31/35 · 20/19 | 25/29 |
| Sıvılarda kaldırma kuvveti<br>`detail-126` · `sivilarin-kaldirma-kuvveti` | 164 · 10.2.2.1–2 | Basınç kuvveti farkı, Arşimet, yüzme/askıda kalma/batma ve günlük hayat | Kaldırma alt ve üst basıncın farkından doğar | Yer değiştiren sıvı | 12/16 · 8/5 | 5/9 |
| Dalgalara giriş<br>`detail-127` · `dalgalara-giris` | 164 · 10.3.1.1–2 | Genlik, dalga boyu, frekans, periyot, hız ve dalga sınıfları | Titreşim yerelde, dalga uzayda ilerler | Titreşim yerelde, dalga uzayda ilerler | 24/24 · 17/15 | 12/20 |
| Yay dalgaları<br>`detail-128` · `yay-dalgalari` | 164 · 10.3.2.1–2 | Atma/periyodik dalga, sabit/serbest uç, yansıma–iletim ve atmaların karşılaşması | Atmanın genişliği, genliği ve yönü ayrı | Atmanın genişliği, genliği ve yönü ayrı | 17/17 · 14/12 | 15/16 |
| Su dalgaları<br>`detail-129` · `su-dalgalari` | 165 · 10.3.3.1–4 | Doğrusal/dairesel dalga cephesi, yansıma, derinlik–hız, doğrusal kırılma | Su taşınırken mi dalga ilerler? | Su taşınırken mi dalga ilerler? | 19/19 · 16/16 | 15/17 |
| Ses ve deprem dalgaları<br>`detail-130` · `ses-deprem-dalgalari` | 165 · 10.3.4.1–2, 10.3.5.1–2 | Yükseklik, şiddet, tını, rezonans ve yankı; deprem büyüklüğü/şiddeti ve korunma | Ses bir ortam titreşimidir | Ses bir ortam titreşimidir | 11/11 · 7/7 | 7/7 |
| Işık bilgisi<br>`detail-131` · `isik-bilgisi` | 166 · 10.4.1.1–2 | Işığın davranış modelleri, ışık şiddeti, akı ve aydınlanma | Işın çizimi neyi temsil eder? | Işın çizimi neyi temsil eder? | 9/9 · 6/6 | 5/5 |
| Gölge ve yarı gölge<br>`detail-132` · `golge-yari-golge` | 166 · 10.4.2.1 | Saydamlık ve ışık geçirme; gölge/yarı gölge alanlarının çizimle açıklanması | Işık yolu ve opak engel | Işık yolu ve opak engel | 9/9 · 6/6 | 4/8 |
| Düzlem ayna<br>`detail-133` · `duzlem-ayna` | 166 · 10.4.3.1, 10.4.4.1 | Yansıma kanunu, düzgün/dağınık yansıma, düzlem ayna görüntüsü ve görüş alanı | Yansıma normalle başlar | Yansıma normalle başlar | 9/9 · 6/6 | 4/9 |
| Küresel aynalar<br>`detail-134` · `kuresel-aynalar` | 166–167 · 10.4.5.1–2 | Asal eksen/odak/merkez/tepe, özel ışınlar ve görüntü özellikleri | Kürenin hangi yüzü yansıtıyor? | Kürenin hangi yüzü yansıtıyor? | 9/9 · 6/6 | 5/9 |
| Işığın kırılması<br>`detail-135` · `isigin-kirilmasi` | 167 · 10.4.6.1–3 | Kırılma, indis, Snell modeli, tam yansıma/sınır açısı ve görünür uzaklık | İndis hangi sürati karşılaştırır? | İndis hangi sürati karşılaştırır? | 9/9 · 6/6 | 3/9 |
| Mercekler<br>`detail-136` · `mercekler` | 167 · 10.4.7.1–2 | Mercek çeşitleri, odak etkenleri, özel ışınlar, görüntü ve kullanım alanları | Biçim ve davranış aynı kelime değildir | Biçim ve davranış aynı kelime değildir | 9/9 · 6/6 | 4/9 |
| Prizmalar ve renkler<br>`detail-137` · `prizmalar-renkler` | 167–168 · 10.4.8.1, 10.4.9.1 | Prizmada ışın ve ayrışma; ışık/boya, filtre, soğurma ve cisim rengi | Prizma iki arayüzdür | Prizma iki arayüzdür | 9/9 · 6/6 | 5/5 |

## Öncelikli somut açıklar

1. **Isı ve seri devre modelleri etkileşimli.** Isı ve Sıcaklık’ta sıcaklık sırası ters dönünce net aktarımın yönü değişiyor ve eşit sıcaklıkta net aktarım duruyor. Elektrik Akımı’nda R₂ değişince iki dirençten geçen ortak akım ve gerilim düşümleri aynı hesapla güncelleniyor. Alt kol oku, pilin üstteki artı kutbuna uygun yönü gösteriyor. Ders ve Kopya Kağıdı 12 V, hikâyenin keşfi 9 V devre kullanır. 320 px, %200 arayüz, %150 yazı, klavye ve çevrimdışı akış sınandı. Kaldırma Kuvveti’nde su ve yağ için beş batan hacim ayarı aynı taşan hacmi ve yoğunluğa bağlı yukarı yönlü oku gösteriyor. Her ayar dolu kapla başlayan ayrı denemedir. Sayısal kaldırma hesabı ek pratik olarak işaretli. Dalgalara Giriş’te düşey 3 cm genlik ve 6 cm tepe–çukur farkı, yatay üç tepe çiftinin 3 m uzaklığından ayrı adımlarda ölçülüyor. Bu keşif hikâyedeki ayrı 4 m görev sonucunu göstermez. [TTKB fiziksel s. 162](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=162) · [TTKB fiziksel s. 164](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=164) · [Elektrik Akımı](https://kaansavukduran.github.io/yksmania/#/lesson?id=elektrik-akimi)
2. **Doğrusal Hareket’te grafik ayrımı uygulandı.** TTKB fiziksel 156–157, `9.3.1.3(a–b)` için konum ve hız grafikleri aynı `x = 1 + 2t` hareketinden gelir. `9.3.1.5(a, c)` için ayrı sabit ivmeli hareket, hız–zaman ve ivme–zaman grafiklerinde gösterilir. Sayısal sabit ivme ve alan hesabı, ilgili çizimlerde ve hikâyede ek pratik olarak işaretlidir. 0,5 saniye adımında hızın tam değeri 1,75 m/s olarak okunur. Ders, çözümlü örnek, Kopya Kağıdı ve hikâyenin aynı figürü 320 px, %200 arayüz, %150 yazı, klavye ve çevrimdışı akışta doğrulandı. `9.3.1.4` yeşil dalga örneğinin kaynak karşılığı ayrıca açık. [TTKB s. 156–157](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=156) · [Hareket hikâyesi](../src/learning/academyTytPhysicsStart.ts#L89)
3. **Optikte yerleşik kağıdın tek bölüm figürü çoğu zaman kurucu ilişkiyi göstermiyor.** `duzlem-ayna` Kopya Kağıdı bölümlerinde doğrudan bağlı tek kayıt `İki düzlem ayna arasında görüntü sayısı`. Kesişen aynalar, aynanın döndürülmesi ve hareketli ayna/cisim TTKB fiziksel 166, `10.4.4.1`’de hariç. Tek aynada ışın uzantısıyla görüntü ve sonlu aynada engelli görüş alanı figürleri rehberde var. `kuresel-aynalar`, `mercekler` ve `isigin-kirilmasi` kağıtlarında da yalnız birer doğrudan bölüm figürü var. Mevcut özel ışın/odak, normal–kırılma ve tam yansıma çizimleri ilgili kağıt bölümüne veriye bağlı olarak taşınabilir. Küresel ayna ve mercek hesapları, Snell/sınır açısı hesapları ve görünür uzaklık formülü fiziksel 167’de ortak öğrenme girdisi değildir. Kağıtların en üstündeki olası genel `VisualLab` bu ölçüme dahil değildir. [Kağıt okuyucusu bölüm figürü](../src/learning/CheatReader.tsx#L108) · [Kağıt içeriğinin bölüm bağlantısı](../src/learning/cheatsheetContent.ts#L347)
4. **Ek pratik ayrımı fen boyunca aynı ilkeye dayanmalı.** Aktif hikâye ve örneklerde `W = Fd cosθ` açı karşılaştırması (`enerji-ve-hareket`), batan hacimle 20 N hesabı (`sivilarin-kaldirma-kuvveti`) ve `genlesme` sayısal bağıntısı var. TTKB fiziksel 158, `9.4.1.2` mekanik iş hesabını hareketle aynı doğrultudaki kuvvetlerle sınırlar. 160–161’de `9.5.5.1` genleşmede, 164’te `10.2.2.1` kaldırmada, 164–165’te `10.3.1.1`, `10.3.2.2`, `10.3.3.2–4` ilgili dalga ilişkilerinde matematiksel işlemleri ortak kapsamda tutmaz. Modelleri ve nitel/şekil okuma görevlerini koru. Mevcut faydalı ileri hesapları ve iki ayna gibi genişletmeleri ilgili noktada “Ek pratik” olarak görünür kıl. 2027 kapsamı açıklanınca bunlar tekrar karşılaştırılabilir. [Enerji hikâyesi](../src/learning/academyTytPhysicsStart.ts#L147) · [Kaldırma örneği](../src/learning/academyTytWaves.ts#L37)

Bu denetim yerel kaynak ve çalışma ağacını salt okunur kullandı. ÖSYM kitapçıkları, MEBİ kaynak kağıtlarındaki tek tek görsel rolleri, öğrenci ekranı, çevrimdışı kayıt ve yayın kabulü bu raporda yeniden denenmedi.

## Birikimli yol tablosundan sürat grafiğine

2018 TYT Fen Bilimleri 2’nin kökünde yol–zaman tablosu, beş şıkkında ayrı sürat–zaman grafikleri vardır. Resmî anahtar C. 0.433.0 adayında Doğrusal Hareket’e eklenen özgün alıştırma 0, 2, 4 ve 6 saniyede 0, 8, 16 ve 24 metre kullanır. Bir yükselen seçenek son ölçümü karşılar ama ara ölçümleri karşılamaz. Öğrenci ipucunda ilk iki ölçümü, çözümde üç aralığı ve uyumlu grafiği sırayla açar. Bu verilerle uyumlu seçenek Grafik II’dir. Eşit aralıkların ortalamaları, tek başına aralık içindeki her anın süratini belirlemez. [Resmî soru, fiziksel s.34](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=34) · [Resmî anahtar, fiziksel s.42](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=42)

## Üç kürede iki uygun işaret dizilimi

2018 TYT Fen Bilimleri 5, K–L itmesi ve L–M çekmesine uyan işaretleri tabloyla sorar. Resmî seçenekler arasındaki uygun satır D, (−, −, +). 0.434.0 adayındaki öğretim örneği cisimlerin ikili kuvvet yönlerini çizer. K’nin işareti değişince iki geçerli dizilim, (+, +, −) ve (−, −, +), aynı kuvvet yönleriyle okunur. İki satır Durgun Elektrik dersi, çözümü ve Kopya Kağıdı’nda yer alır. [Resmî soru, fiziksel s.35](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=35) · [Resmî anahtar, fiziksel s.42](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=42)

## Üç ortamda kırılma ve tam yansıma

2018 TYT Fen Bilimleri 7’de iki kaynak ışın çizimi ve dört yol olasılığı vardır. K’den L’ye yaklaşma ve K’den M’ye uzaklaşma, L > K > M sırasını verir. Uygun yollar II, III ve IV, anahtar E. 0.435.0 adayının ders ve Kopya Kağıdı örneği ortak gelme açısını korur. L’nin üç örnek kırıcılığı ile son geçişte normalden uzaklaşma, ara yüzey boyunca ilerleme ve tam yansıma çizilir. Örnek, kırıcılık sırasını ve sınırın göreli konumunu ayrı öğretir. [Resmî soru, fiziksel s.36](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=36) · [Resmî anahtar, fiziksel s.42](https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=42)

## Üç batma koşulu ve 2020 TYT Fen 3

0.485.0 adayı Sıvılarda Kaldırma Kuvveti 1.0 fiziksel 1. sayfadaki serbest yüzme, tam batık bırakılma ve alttan iple denge çizimlerini özgün vektörlerle karşılaştırır. Oklar ortak kuvvet ölçeğindedir ve yoğunluğu değiştirince batan hacimle birlikte güncellenir. Tam batık bırakılmada aynı anda hareketin başlangıcı, iple tutulmada kuvvet dengesi gösterilir. Sayısal ilişki ek pratiktir.

Fiziksel 4. sayfadaki 2020 TYT Fen 3 atfının resmî soru şekli fiziksel 37. ve basılı 35. sayfada, A anahtarı fiziksel 44. sayfada doğrulandı. Özgün öğretim kartında kökte sıvı çizgisi ve serbest blok bulunur. Çözüm açıldıkça iki denklem ve son durum şekli görünür. 0,55 L ve 0,50 L değerleri öğretim hesabına aittir. [Resmî soru](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf#page=37) · [Resmî anahtar](https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf#page=44)

## Karışmayan sıvıları eğim ve hacimle oku

0.486.0 adayı MEBİ TYT Fizik Tarama Testi 7, soru 27’nin fiziksel 58. ve basılı 56. sayfadaki grafik ve kap ilişkisini iki özgün çizimle işler. Kaynağın fiziksel 87. sayfasında anahtar C. Modelde 1 L K 1 kg, L 0,8 kg ve blok 0,6 kg’dır. Bu sayılar öğretim için seçilmiştir. %25 üst katmanda K 0,4 L, L 0,25 L yer değiştirir. Toplam 6 N kalır. Sayısal örnek Ek pratik altında ders ve Kopya Kağıdı’nda açılır.

## Tekne yükü su seviyesini nasıl değiştirir

0.487.0 adayı Sıvılarda Kaldırma Kuvveti 1.0 fiziksel 3–4. sayfaların E6 örneği ve MEBİ Tarama Testi 7 soru 24 fiziksel 57. ve basılı 55. sayfadaki tekne çizimiyle bağlantılıdır. MEBİ fiziksel 87’de anahtar B. 0,8 kg yük teknedeyken 0,8 L ek su yer değiştirir. Suya düşüp battığında yalnız 0,1 L yer değiştirir. Ölçekli uygulama modeli, toplam yer değiştirmedeki 0,7 L azalmayı ve teknenin kaldırmasındaki 8 N azalmayı ayrı verir. Modelin 700 cm² kap alanında su 1 cm iner. Sayısal çalışma Ek pratik olarak anlatım ve Kopya Kağıdı’nda açılır.

## İp yönü ve prizmanın iki yüzeyi

0.488.0 adayı Sıvılarda Kaldırma Kuvveti 1.0 fiziksel 3. sayfa E3/E4/E5 maddelerini yeniden kurar. Üstten ip 18 N okuduğunda 30 N ağırlık için kaldırma 12 N. Alttan tutulan 1 L ve 0,3 kg cisim için 7 N gerilme aşağı yönlüdür. İp kesilince ilk net 7 N yukarı ile sonunda 0,3 L batan yüzme dengesi ayrı gösterilir. Alt ve üst yüzeyler arası 0,3 m olan prizmanın 20 ve 50 N kuvvetleri, 0,3 m daha derinde 50 ve 80 N olur. Net 30 N kalır. Sayısal karşılaştırma Ek pratik kapsamındadır. [OGM Fizik 10, çevrimiçi s.31 / basılı s.99](https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/fizik/10/unite2/files/basic-html/page31.html)

## Kaldırma kuvvetinde yöntem ve hata onarımı

0.489.0 adayı Sıvılarda Kaldırma Kuvveti 1.0 fiziksel 2. sayfa E1, 3. sayfa E2 ve 5. sayfa iki hesap yolunu çözümlü örnekler olarak açar. 2 L kapalı kutuda 20 N, 0,6 kg serbest blokta 6 N ve 0,6 L, 0,75 kg serbest blokta 0,75 L hesaplanır. Fiziksel 5. sayfanın beş koşulu tabloda, 5–6. sayfaların P1–P10 ve R1/R2 alıştırmaları 10+4 puansız karta yerleştirildi. Sıvı türü, ip yönü, verilen hacim veya derinlik gerektiği yerde kartın içinde yazılıdır.

## Katı basıncında temas alanı ve zemin tepkisi

Basınç Kopya Kâğıdı 1.0 fiziksel 2. sayfadaki iki konum, 60 N ağırlığı koruyan döndürülebilir blokla yeniden çizildi. 0,020 ve 0,010 m² yüzeyler için 3000 ve 6000 Pa. Aynı sayfadaki alan, basınç ve özkütle dönüşümleri seçilebilir tabloda açılır. Fiziksel 7. sayfa Ö1 ve Ö2 ders ve Kopya Kağıdı’nda ayrı çözülür. 6 kg ve 150 cm² için 4000 Pa. 8 kg blokta 30 N yukarı çekişte tepki 50 N ve basınç 2500 Pa, aşağı itişte 110 N ve 5500 Pa. Sürgü 80 N sınırını geçince model blok ile zemin arasındaki boşluğu açar ve tepkiyi sıfırlar. [Basınç dersi](https://kaansavukduran.github.io/yksmania/#/lesson?id=basinc) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-125)

Fiziksel 7. sayfa Ö3’te düşeyden kesilen prizma iki eş parçadır. Tek parçada yük ve alan birlikte yarıya iner. İki parça yan yana durduğunda yerle temas eden toplam alan A, üst üste durduğunda A/2. 0.491.0 dört düzeni ölçekli şekil, seçim ve çözüm adımıyla karşılaştırır. Basınç oranları sırasıyla P, P, P ve 2P.

## Basınçta 2021 ve 2022 TYT Fen 3

Basınç Kopya Kâğıdı 1.0 fiziksel 12. sayfadaki iki sınav bağı, özgün kitapçıkların fiziksel 38. ve anahtarın 45. sayfalarıyla karşılaştırıldı. 2021 sorusunda başlangıç ve üç öneri için römork çizimleri var, anahtar D. 2022 sorusunda iki boru çizimi ve iki niceliği eşleştiren seçenek düzeni var, anahtar E. Basınç konusundaki özgün uygulamalar bu görsel rolleri kendi değerleriyle korur. 2021 uygulamasında üç değişiklik 40 kPa başlangıç basıncıyla karşılaştırılır. 2022 uygulamasında iki kesitte 2 ve 4 m/s, 6000 Pa ve 0,6 m fark bulunur. İpucu çözüm değerlerini göstermez. [2021 soru](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/tyt_yks_2021.pdf#page=38) · [2021 anahtar](https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/tyt_yks_2021.pdf#page=45) · [2022 soru](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=38) · [2022 anahtar](https://dokuman.osym.gov.tr/pdfdokuman/2022/YKS/TSK/yks_2022_tyt.pdf#page=45)

## Derinlik grafiğinde su ve atmosfer

Basınç Kopya Kâğıdı 1.0 fiziksel 3. sayfadaki derinlik–basınç grafiği, 0, 0,5 ve 1 m yatay işaretleri ve 0, 5, 10 kPa değerleriyle çizilir. Toplam görünümde yüzey 100 kPa ve diğer işaretler 105, 110 kPa. İki eğim de 10 kPa/m. Fiziksel 8. sayfa Ö4’te aynı 0,8 m noktasının su katkısı 8 kPa, toplam basıncı 108 kPa. Ders ve Kopya Kağıdı sürgüyü ve hesap adımını paylaşır.

## Yağ ve suyun ayrı katkısı

Basınç Kopya Kâğıdı 1.0 fiziksel 8. sayfa Ö5 ve açık U borusu, iki çizim ve iki çözüm adımıyla ders ve Kopya Kağıdı’na bağlandı. 0,30 m yağ ve 0,40 m su için tabandaki sıvı katkısı 2400 + 4000 = 6400 Pa. Aynı hava basıncına açık U borusunda 0,25 m yağ, aynı düzeyin üstünde 0,20 m suya karşılık gelir. Sabit su hacminde eş kesitli iki koldaki yükselme ve alçalma eşittir. Ö2’nin mevcut çözümüne 30 N'luk ip çizimi eklendi, aynı sayılarla ikinci bir örnek açılmıyor.

## Sabit makara ve kumdaki izler

Basınç Kopya Kâğıdı 1.0 fiziksel 13. sayfa M4 ve M6, MEBİ TYT Fizik Tarama Testi 7 fiziksel 52, basılı 50. sayfa ve 87. sayfadaki anahtarla karşılaştırıldı. Sabit makaralı sorunun görsel kökü ve E anahtarı iki ayrı zemin etkileşimine, kum deneyinin ölçüm ve seçenek tabloları ile B anahtarı kontrollü karşılaştırmaya dayanır. Özgün ders örneğinde 60 N gerilme, yükün basıncını 2000 Pa’ya ve öğrencinin zemine uyguladığı kuvveti 360 N’a indirir. Kum örneğinde tek değişkeni ayıran iki çift aynı eksende karşılaştırılır. Su Cetveli hikâyesi, fiziksel 3. sayfadaki üç kap karşılaştırmasını aynı derinlikte ve aynı su basıncıyla açar.

## Pistonlarda iş, tankta yüzey kuvveti

Basınç Kopya Kâğıdı 1.0 fiziksel 9. sayfa Ö6’da 5 ve 100 cm² pistonlar için 60 N, 20 cm, 1200 N, 1 cm ve her iki tarafta 12 J, aynı sıvı hacminden hesaplanır. Eşit basınç artışı ideal koşuldur. Yükseklik farkının etkisi hesaba katılırsa ek terim gerekir. Ö7’de 0,60 m su ve 0,20 m² taban, 1200 N düşey kuvvet verir. Düşey duvar 0,50 m geniş ve 0,30 m² ıslak alanlıdır. Basınç 0’dan 6000 Pa’ya doğrusal değiştiği için ortalama 3000 Pa ve kuvvet 900 N. Duvardaki oklar dağılımı, ders ve Kopya Kağıdı ise iki hesabın adımlarını gösterir.

## Gaz basıncında sınır ve ısıtma

Basınç Kopya Kâğıdı 1.0 fiziksel 4 ve 10. sayfa Ö8/Ö9. Su manometresinde 15 cm fark, 100 kPa atmosferde 101,5 veya 98,5 kPa; vakum karşısında 1,5 kPa. 300 K, 100 kPa ve 2 L başlayan iki kap 450 K’ye ısınınca rijit kap 150 kPa ve 2 L, sabit yükte pistonlu kap 100 kPa ve 3 L. Kaynak fiziksel 13. sayfa M12, MEBİ TYT Fizik Tarama Testi 7 fiziksel 54, basılı 52. sayfa ve fiziksel 87’deki A anahtarıyla eşleşti. Atmosfer basıncı, yükseklik, su derinliği ve gaz basıncı için dört araç ders ve Kopya Kağıdı’nda okunabilir tabloda açılır.

## Basınçta yöntem ve bağımsız prova

Basınç Kopya Kâğıdı 1.0 fiziksel 11. sayfada önce debiden sürat, sonra aynı yükseklikte enerji dengesinden statik basınç bulunur. İki aşamalı çizimlerde 6 → 3 cm² ve 8 → 4 cm² kesitleri için sonuçlar 4 m/s ve 114 kPa, 2 m/s ve 108,5 kPa. Ö11’in sonuçları öğrenci adımı açtıkça görünür. Fiziksel 13. sayfa M19, MEBİ Tarama Testi 7 fiziksel 55 ve anahtar 87 ile eşleştirildi. Üç kesit çizimi aynı debiden türetilir. Bu öğretim örnekleri kaynak sorudan ayrı gösterilir.

Fiziksel 1, 14 ve 15. sayfalardaki dokuz yöntem satırı ve dört geçerlilik karşılaştırması ders başında ve Kopya Kağıdı’nda bulunur. Yeni çizim kuvvet ve temas alanı değişimini eşzamanlı gösterir. 15–18. sayfaların isteğe bağlı ön tahmini, sekiz karışık prova ve dört onarım çalışması cevap açılırlarıyla işler. Bu etkileşimler puan, ustalık veya tekrar tarihi yazmaz. Ana dersin kayıtlı sayfa sırası korunur.

Ünitenin resmî açık erişimli MEBİ PDF’siyle Drive kopyasının dosya özeti eşleşti. Fiziksel 132–145, basılı 130–143. sayfaların metni ve görsel düzeni incelendi. [MEBİ TYT Fizik Konu Özetleri](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=132)

0.500.0 adayının yerel derlemesi, iki ders okuyucusunda çevrimdışı klavye, 320–1280 px çizimler ve eski 0.487.0 kayıt konumu doğrulandı. Bu kaynak eşlemesi, bütün geçmiş yılların Basınç sorularının tarandığı anlamına gelmez. [Konu kapsamı](KONU_KAPSAMI.md) · [Yayın durumu](../LORE/STATUS.md)

## Kaldırmada yüzen sistem ve gizli hacim

Kaldırma Kuvveti Kopya Kâğıdı 1.0 fiziksel 4. sayfa, iki uygulamayla karşılaştırıldı. Kişi ve yeleğin 750 N toplam ağırlığı tatlı suda 75 L sıvı yer değiştirir. Yoğunluk 1250 kg/m³ iken aynı denge için 60 L gerekir. Ayrı 0,45 kg oyuncak örneği, 4,5 N ağırlık ve kaldırmayı ikinci adımda, 0,45 L batan hacmi son adımda açar. Ölçü kabı ve kuvvet okları verilerden türetilir. 0.501.0 adayı ders ve Kopya Kağıdı’nda klavye, çevrimdışı ve 320–1280 px sınandı. [Ders](https://kaansavukduran.github.io/yksmania/#/lesson?id=sivilarin-kaldirma-kuvveti) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-126)

Fiziksel 5. sayfa M1–M4 için dört satırlı koşul karşılaştırması eklendi. M3’te kaynaktaki üç düşey denge aynı kuvvet ölçeğinde çizildi. Üst ip, alt ip ve aşağı kuvvet uygulayan el sırasıyla 8, 10 ve 9 N kaldırmayla dengelenir. Kalan satırlarda sabit ağırlık, sabit batan hacim ve sıvı özkütlesi ayrı sınanır. 0.502.0 adayı iki okuyucuda çevrimdışı klavye ve dört genişlikte geçti.

## Aynı derinlikte taban kuvveti ve ek basınç

Basınç Kopya Kâğıdı 1.0 fiziksel 5–6, U5/U6. Tabanları 0,02 m² ve su derinlikleri 0,20 m olan üç farklı kapta suyun tabana uyguladığı kuvvet 40 N kalır. İçlerindeki suyun ağırlığı 40, 60 ve 30 N olur. Ayrı kapalı piston modelinde 0,10 ve 0,30 m derinliklerdeki ölçümler 1 ve 3 kPa’dan 6 ve 8 kPa değerlerine çıkar. Aradaki fark 2 kPa kalır. U7’nin düşey yüksekliği barometrede, U8’in kelvin oranı gaz tablosunda, U9’un erime ve kaynama ayrımı faz modellerinde, U10’un yatay ideal akış koşulu boru adımlarında bulunur. 0.503.0 adayı iki okuyucuda dört ekran genişliği ve çevrimdışı klavyeyle doğrulandı. [Basınç](https://kaansavukduran.github.io/yksmania/#/lesson?id=basinc) · [Kopya Kağıdı](https://kaansavukduran.github.io/yksmania/#/cheatsheets?topic=detail-125)

## Yüzen bloklarda bölme ve özkütle

MEBİ TYT Fizik Tarama Testi 7, 28. soru, fiziksel 58 ve basılı 56. sayfada karşılaştırıldı. Fiziksel 87’deki anahtar D. Kaynak çiziminde toplam/batan bölmeler 3/2, 2/1 ve 4/2. 0.504.0 adayındaki özgün öğretim kartı P için 4/3, R için 2/1, S için 6/3 bölme kullanır. Öğrenci kaynakla aynı tür veriyi doğrudan soru kökündeki vektörden okur. İpucu ve üç çözüm görseli doğru yardım düzeyi kaydedildikten sonra açılır. Cevap, özgün şık sırasına göre B. Bu ayrım Kaynak 013 ve Tarama Testi 7 kapsamını görünür kılar.

MEBİ Tarama Testi 7, 26. soru aynı fiziksel 58. sayfada, anahtar C fiziksel 87’de kontrol edildi. Özgün 0.505.0 ölçüm tablosunda iki blok 250 mL su taşırır, K’nin terazisi 6 N artar ve L’ninki değişmez. İki kaldırma 2,5 N iken ağırlıklar 8,5 ve 2,5 N. Özgün C seçeneği 6 N taban desteğini açıklar. Veri tablosu soru kökünde, hesap görselleri ipucu ve ilgili çözüm adımlarında. Kaynakta 27’nin kütle–hacim grafiği ve katmanı, 28’in eş bölmeli su şekli ayrı çalışmalarda korundu.

## İki bölgede tepe aralığını okuma

2026 TYT Fen Bilimleri 6’nın fiziksel 39. ve basılı 37. sayfasındaki çizim, derinleşen suda aynı kaynağın iki gözlem noktasını gösterir. Anahtar fiziksel 45’te D. 2026 TTKB fiziksel 165’te 10.3.3.3 derinliğin yayılma süratine etkisini ve dalga boyundaki değişimi nitel olarak inceler. Uygulamanın mevcut özgün sayısal ek pratiğinde verilenler ve cevap aynı kaldı. [Resmî kitapçık](https://dokuman.osym.gov.tr/pdfdokuman/2026/yks/tsk/yks_tyt_2026_kitapcik_d350.pdf#page=39)

0.621.0’da kök çiziminde iki sürat ve bilinen 8 cm görünür. İpucu yalnız ortak frekansı gösterir. İlk çözüm adımı 5 Hz’i bulur. İkinci adım 8 ve 4 cm tepe aralıklarını tek ölçekte çizer. 320 pikselde klavyeyle her adım açıldı, çevrimdışı yeniden açılışta yardım kaydı korundu ve cevap yardımlı kaydedildi. Mevcut leğen anlatımı, Kopya Kağıdı ve yansıma sorusunun yanlış inceleme ve yazdırma akışı yeniden geçti. İçerik kontrolü, sekiz birim kontrolü ve dört tarayıcı akışı geçti.

## Yelkenli teknenin yatay kuvvetleri

MEBİ TYT Fizik Konu Özetleri fiziksel 148, basılı 146. sayfanın üstünde yelkenli fotoğrafı yer alır. Bu bağlam üstten tekne çizimi ve aynı kuvvet ölçeğindeki üç okla açıklandı. Yelkenin basınç farkı 50 Pa ve etkin alan 1 m² iken 50 N bileşke, 30 N ileri ve 40 N enine bileşene ayrılır. Su yanal kuvveti dengeler, 18 N sürükleme çıkarılınca 12 N ileri kuvvet kalır. Çizim hareket halindeki teknenin yatay kuvvetleriyle sınırlı bir öğretim örneğidir. [MEBİ kaynağı, fiziksel s. 148](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=148) · [Ders ve Kopya Kağıdı akışı](../tests/e2e/sail-pressure-roles.spec.ts)

## Cetvel, tel ve sarkaç

MEBİ TYT Fizik Konu Özetleri fiziksel 149, basılı 147. sayfanın ilk bölümünde cetvelin ucu, gitar teli ve sarkacın denge çevresinde hareketi gösterilir. Üç model kendi periyodunun aynı payında karşılaştırılır. Denge çizgisi ve yön oku konum ile hareketin yönünü ayırır. Gitar telinin dengeye ilk dönüşü 0,08 s verilince örnek bir tam periyodu 0,16 s bulur. [MEBİ kaynağı, fiziksel s. 149](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=149) · [Ders, Kopya Kağıdı ve örnek denetimi](../tests/e2e/vibration-sources-roles.spec.ts)

Titreşim bölümü ve örneği mevcut bölümlerden sonra gelir. Böylece önceki bir sürümde kaydedilmiş Dalgalara Giriş sayfası aynı anlatımı açar. İlk ekleme sırasında değişen sıra, önceki başlık ve örnek konumlarını denetleyen testle tespit edildi. [Sayfa ve örnek konumu denetimi](../tests/mebi-wave-basics102.test.ts)

## Soru grafiğinde konum ve zaman

MEBİ TYT Fizik Konu Özetleri fiziksel 149–150, basılı 147–148. İlki komşu tepelerin konum farkını, ikincisi bir noktada tepe geçişlerinin zaman farkını gösterir. Mevcut iki öğretim sorusuna aynı eksen işlevinde özgün grafik bağlandı. Verilenler, yanıt sırası ve eski soru kimliği korunur. İpucu işlem yönünü, ayrı çözüm adımları sonucu ve birimi açar. [Soru ve yardım denetimi](../tests/e2e/wave-axis-question-roles.spec.ts)

## Dalga türünü yön çiziminden oku

MEBİ TYT Fizik Konu Özetleri fiziksel 151–152, basılı 149–150. Su, tel, ses ve deprem örneklerini seçince sınıflandırma şemasının altında ilgili hareket açılır. Yayılma oku her çizimde sağa bakar. Tel ve S dalgasında düşey titreşim, ses ve P dalgasında yatay titreşim görünür. Su altında örnek parçacık izi iki bileşeni taşır. Işık örneği elektrik alanının doğrultusunu gösterir. [MEBİ kaynağı, fiziksel s. 151](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=151) · [Ders ve Kopya Kağıdı denetimi](../tests/e2e/mebi-wave-classification105.spec.ts)

## Şişeye üflemek ve vurmak

MEBİ TYT Fizik Konu Özetleri fiziksel 164, basılı 162. sayfadaki iki şişe aynı dolulukla çizildi. Öğrenci su miktarını değiştirip hava hacmi ve etkin kütlenin ayrı etkilerini karşılaştırır. Çizim ve örnekteki Hz değerleri ideal öğretim değerleridir. Kaynakta sesin yönü nitel olarak karşılaştırılır. [MEBİ kaynağı, fiziksel s. 164](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=164) · [Çevrimdışı karşılaştırma](../tests/e2e/bottle-pitch-roles.spec.ts)

## İki telde boy, gerilim ve kalınlık

MEBİ TYT Fizik Konu Özetleri fiziksel 164–165, basılı 162–163. İki sabit uçlu telde yalnız bir büyüklük değişir. Yarıçap artışı kesite ve birim uzunluk kütlesine, gerilim artışı sürate, boy kısalması temel dalga boyuna etki eder. Çizimin kesiti, yarım dalgası ve sonuç frekansı aynı sayısal örneğe bağlıdır. [MEBİ kaynak modeli](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=164) · [Normal öğrenci ve Kopya Kağıdı denetimi](../tests/e2e/string-controls-roles.spec.ts)

## Ses şiddeti ve desibel düzeyi

MEBİ TYT Fizik Konu Özetleri fiziksel 165, basılı 163. sayfanın desibel çizelgesi etkileşimli bir cetvele dönüştürüldü. Kaynak metin akustik şiddeti ve desibel düzeyini aynı birimle veriyor. Akustik şiddet birim alana düşen ortalama güç olarak W/m² ile, referansa göre şiddet düzeyi dB ile gösterildi. Ortam örnekleri yaklaşık karşılaştırma, 50 ve 70 dB arasındaki 100 kat ise aynı referansla yapılmış kesin öğretim hesabıdır. [MEBİ çizelgesi](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=165) · [OpenStax tablo ve bağıntı](https://openstax.org/books/university-physics-volume-1/pages/17-3-sound-intensity) · [Cetvel ve hesap denetimi](../tests/e2e/sound-intensity-roles.spec.ts)

## İki diyapazonla rezonans

MEBİ TYT Fizik Konu Özetleri fiziksel 166, basılı 164. sayfanın özdeş diyapazon anlatımı, iki ayrı doğal frekansın karşılaştırılabildiği bir çizime dönüştürüldü. Sürücü frekansı ve model sönümü sabit. Şeklin yüzdesi eşleşme noktasına göre model genliğidir. Köprü ve akustik görselleri ayrı kaynak maddeleri olarak açık. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=166) · [OpenStax zorlanmış titreşim](https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations)

## Sonar ve ultrasonda yankı

Fiziksel 166, basılı 164. sayfanın sonar çizimi değiştirilebilir taban derinliği, gidiş oku ve yansıyan dönüş oku ile yeniden kuruldu. Çizim, öğretim örneği için suda sabit 1.500 m/s kullanır. Ultrasonda dokuya giden ve yansıyan darbe için uygulamadaki AYT şeması, gözlem için lisanslı 4D ultrason görüntüsü tekrar kullanıldı. Gözlem görüntüsü bire bir MEBİ fotoğrafı değildir. İki okuyucuda sesin yolu, sayıların tutarlılığı ve fotoğrafın çevrimdışı erişimi sınanır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=166) · [NOAA aktif sonar](https://oceanservice.noaa.gov/facts/sonar.html) · [Gerçek akış denetimi](../tests/e2e/sonar-ultrasound-roles.spec.ts)

## Tsunami oluşumu ve kıyıya varış

Fiziksel 167–168, basılı 165–166. sayfalardaki tsunami tanımı ve kıyı çizimi dört duruma dönüştürüldü. Önce taban ve su sütunu, sonra yayılma, ardından iki ayrı ilk varış gösterilir. Deniz suyu çekilmeden de tsunami gelebilir. Zamanlama, kıyı yüksekliği ve su seviyesi çizimde ölçeksizdir. [MEBİ tanımı](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=167) · [NOAA tsunami](https://oceanservice.noaa.gov/facts/tsunami.html) · [NWS doğal uyarılar](https://www.weather.gov/safety/tsunami-before)

## Temel altında sismik yalıtım

Fiziksel 168, basılı 166. sayfadaki izolatör fotoğrafının gözlem rolü için Keithalanporter’ın Pasadena Belediye Binasındaki gerçek bağlantı fotoğrafı kullanıldı. Uygulama aynı CC BY-SA 4.0 lisansı ile özgün JPEG sunar. Ayrı kesit, temel ile üst yapının hareketinin farklı olabildiğini nitel olarak gösterir. Konumlar örnektir ve bina tepkisi hesabı oluşturmaz. Kaynak metnindeki “deprem şiddetinin azalması” ifadesi üst yapıya iletilen sarsıntı olarak açıklandı. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=168) · [Özgün fotoğraf ve lisans](https://commons.wikimedia.org/wiki/File:Base_isolator_beneath_the_Pasadena,_California,_City_Hall.jpg)

## Deprem sırasında korunma adımları

MEBİ fiziksel 168, basılı 166. sayfadaki korunma çizimi, AFAD’ın iç mekân örneğindeki üç harekete göre ayrı çizildi. Sağlam masa yakınsa altında baş ve boyun korunur. Masa yoksa cam ve devrilebilecek eşyalardan uzak, bulunulan güvenli noktada korunma anlatılır. Yakındaki güvenli yeri seçmek ile sarsıntı bittikten sonra tahliye etmek ayrı işlemlerdir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=168) · [AFAD Güvenli Yaşam 1, fiziksel 43](https://cankiri.afad.gov.tr/kurumlar/cankiri.afad/dOKUMANLAR/Guvenli_Yasam_Klavuzu/gy_1_egitim_kitapcigi.pdf#page=43) · [Çevrimdışı denetim](../tests/e2e/earthquake-protection-roles.spec.ts)

## Paralel demette eğilen yüzey

MEBİ fiziksel 170, basılı 168. sayfanın üç yüzey konumu tek sürgüde birleştirildi. Işının yönü sabit kalır. Yüzeye ulaşan ışın çizgileri eğik yüzeyle gerçek kesişiminde biter. Yüzeyi 90 dereceye kadar eğince izdüşüm sıfıra iner ve 0 lx okunur. Model, 80 cd ve 2 m koşullarında küçük yüzey için 0 derecede 20 lx, 60 derecede 10 lx verir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=170) · [Gerçek akış denetimi](../tests/e2e/light-projected-surface.spec.ts)

## Watt ve lümen karşılaştırması

Fiziksel 170, basılı 168. sayfanın iki lamba karşılaştırmasındaki elektrik gücü ve fotometrik büyüklük ayrı ölçeklere alındı. Öğretim örneğinde 6 W’lık iki lamba 360 ve 600 lm. İkinci durumda aynı 800 lm için 60 W akkor ile 8 W örnek LED karşılaştırılır. ABD Enerji Bakanlığının tablosunda 800 lm LED’ler için 5,9–10,5 W örnek aralığı verilir. Toplam ışık akısı ile yüzeydeki lüks arasındaki bağ ayrıca yön, uzaklık ve geometri gerektirir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=170) · [ABD Enerji Bakanlığı karşılaştırma tablosu](https://www.energy.gov/cmei/femp/purchasing-energy-efficient-light-bulbs) · [Çevrimdışı denetim](../tests/e2e/lamp-watts-lumens-roles.spec.ts)

## Noktasal kaynak ve paralel demet

Fiziksel 171, basılı 169. sayfadaki iki panel daha uzakta ve aynı açıyla yapılan ölçümleri karşılaştırır. Uzaklık aynı sürgüyle değiştirilir. Noktasal kaynak ışınları açılır ve 144 cd örneğinde 2 m’de 36 lx, 4 m’de 9 lx okunur. Soğurulmayan düzgün paralel örnekte iki yerde 36 lx kalır. Düşey çizgiler sırayla kullanılan iki konumu gösterir. [MEBİ çizimleri](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=171) · [Çevrimdışı denetim](../tests/e2e/light-beam-distance-roles.spec.ts)

## Crookes radyometresinin gözlenmesi

MEBİ fiziksel 171, basılı 169. sayfanın radyometre fotoğrafı gerçek bir aygıtı gösterir. Aynı gözlem rolünde Timeline’ın özgün fotoğrafı kullanıldı. Etkileşimli çizim iki gaz koşulunu karşılaştırır. Bu aygıtta dönmeye büyük ölçüde seyrek gazın ısıl etkisi katkı verir. Işığın momentum aktarması ile bu gözlemin doğrudan basınç ölçümü olup olmadığı ayrı anlatılır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=171) · [ASU fizik gösterimi](https://pirt.asu.edu/node/5971) · [Özgün fotoğraf ve lisans](https://commons.wikimedia.org/wiki/File:Crookes_radiometer.jpg) · [Çevrimdışı denetim](../tests/e2e/crookes-radiometer-roles.spec.ts)

## Saydam, buzlu ve opak levha

MEBİ fiziksel 172, basılı 170. sayfadaki üç malzeme görseli benzer optik özellikleri gösteren lisanslı fotoğraflarla eşleştirildi. Aynı gelen ışınlar ve değiştirilebilir levha, görüntü ayrıntısının korunması ile ışığın geçmesini ayrı gösterir. Görünür ışığı geçirmeyen metal levhanın ön yüzünde yansıma bulunabilir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=172) · [Malzemelerde ışık](https://matse1.matse.illinois.edu/ceramics/prin.html) · [Çevrimdışı denetim](../tests/e2e/optical-materials-roles.spec.ts)

## Aynı eksende iki noktasal kaynak

MEBİ fiziksel 173, basılı 171. sayfanın üstteki aynı eksen düzeni dört konum değişimiyle işlendi. Perdenin önden görünüşü, yandan görünüşte çizilen kenar ışınlarından çıkan iki yarıçapı kullanır. Seçili adımda yalnız K, L, disk veya perde hareket eder. Özgün örnek 5/3 m ve 7/3 m yarıçaplardan tam gölgenin sınırını buldurur. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=173) · [Çevrimdışı denetim](../tests/e2e/coaxial-shadow-roles.spec.ts)

## Gölge konisi ve gözlemciler

MEBİ fiziksel 174, basılı 172. sayfada ışık kaynağından küçük bir cismin gölge konisini ve üç ayrı gözlemcinin gördüğü kaynağı gösterir. Uygulama paralel disk modeliyle kenar doğrularından perde sınırlarını ve gözün gördüğü açıklığı aynı ölçülerle çizer. Koninin ucunda karanlık alan bir noktaya iner. Gözlemci ekranı tam örtülme, kısmi örtülme ve halka görünüşünü ayrı durumlarda gösterir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=174) · [Çevrimdışı denetim](../tests/e2e/shadow-observer-roles.spec.ts)

## Paralel ışık altındaki küre

MEBİ fiziksel 175, basılı 173. sayfa üstten ışık alan topu yandan bakışta yarı aydınlık gösterir. Uygulama aynı yandan bakış çizimini kurar. Işık yönü değiştikçe gözün gördüğü aydınlık disk alanı da değişir. Model uzaktan gözlemi ve tek paralel demeti kullanır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=175) · [Çevrimdışı denetim](../tests/e2e/lit-sphere-roles.spec.ts)

## Işık ve su dalgasının yansıması

MEBİ fiziksel 176, basılı 174. sayfanın ışın ve doğrusal su dalgası şemaları aynı açıya bağlı karşılaştırıldı. Gelme ve yansıma açısının eşitliği, bir sonraki fiziksel 177. sayfadaki ifadeyle doğrulandı. Göl fotoğrafı su yüzeyindeki ağaç yansımalarını ve bir kuşun su dalgasını gözlemek için kullanılır. Çözümlü örnek, dalga cephesi ve ilerleme doğrultusunu ayrı ele alır. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=176) · [Malcolm Campbell fotoğrafı](https://commons.wikimedia.org/wiki/File:Time_for_reflection,_Furzton_Lake_(geograph_2768969).jpg) · [Çevrimdışı denetim](../tests/e2e/reflection-wavefront-roles.spec.ts)

## Cismin aydınlanması ve görünmesi

MEBİ fiziksel 177, basılı 175. sayfadaki topun aydınlanmasına karşılık özgün model, lamba–top ve top–göz yollarını ayrı gösterir. Lambanın kapalı olduğu ve opak levhanın yalnız ikinci yolu kapattığı durumlar çizilir. Gerçek koyu yüzeylerin az miktarda ışık yansıtabilmesi ve ideal tam soğurma ayrı açıklanır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=177) · [Çevrimdışı denetim](../tests/e2e/reflected-visibility-roles.spec.ts)

## Eğik cismin aynadaki görüntüsü

MEBİ fiziksel 178, basılı 176. sayfada düzlem aynadaki tek nokta ve eğik cismin iki ucu ayrı çizilir. Uygulama mevcut nokta modelini, iki uç için sırayla ışın ve kesikli uzantı gösteren bir modelle tamamlar. Özgün örnek yatay ve düşey farklardan iki tarafta aynı 2,5 m uzunluğu buldurur. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=178) · [Çevrimdışı denetim](../tests/e2e/mirror-segment-roles.spec.ts)

## Düzlem aynada duvarın görüş alanı

MEBİ fiziksel 179, basılı 177. sayfadaki üç yol aynı ayna uçları ve aynı göz konumuyla çizilir. Duvardaki aralığın iki sınırı göz uzaklığıyla değişir. Yeterince yüksek duvar çizimi, modelin bütün aralığını kapsar. Kişinin kendi bedeninin görünmesi, ilgili ayrı bölümde ele alınır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=179) · [Çevrimdışı denetim](../tests/e2e/mirror-view-field-roles.spec.ts)

## Ambulans yazısının aynalı görünümü

MEBİ fiziksel 179, basılı 177. sayfadaki ambulans yazısı için izinli bir gerçek fotoğraf ve aynı fotoğrafın yatay yansıması kullanılır. Düzlem ayna anlatımı harf dizisini ve E gibi asimetrik bir harfin şeklini ayrı açıklar. Görsel, özgün öğretim örneğinin ilgili çözüm adımında açılır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=179) · [Fotoğraf ve CC BY-SA 2.0](https://commons.wikimedia.org/wiki/File:Reversed_vs_horizontally_flipped_AMBULANCE.jpg) · [Çevrimdışı denetim](../tests/e2e/ambulance-lettering-roles.spec.ts)

## Küresel yüzey ve yaklaşık odak

MEBİ fiziksel 180, basılı 178. sayfadaki çukur ve tümsek aynada tepe, merkez, normal ve odak aynı çizimde karşılaştırılır. İki paralel ışın gerçek dairesel kesitte yerel normale göre yansır. Eksene yakın yaklaşık odak, daha uzaktaki ışınların ekseni tam olarak kestiği yerden ayrı gösterilir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=180) · [Çevrimdışı denetim](../tests/e2e/spherical-aperture-roles.spec.ts)

## Küresel aynada on ışın yolu

MEBİ fiziksel 181–183, basılı 179–181. sayfalardaki merkez normali ve özel ışınlar çukur aynada altı, tümsek aynada dört durumda çizilir. Gelen ışın dairesel yüzeye gerçekten değer. Yansıma doğrultusu temas noktasındaki normalden hesaplanır. Özgün örnek, tepeye 45° ile gelen ışında normalin asal eksen olduğunu gösterir. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=181) · [Çevrimdışı denetim](../tests/e2e/special-mirror-paths.spec.ts)

## Küresel aynanın önünde perdeyi taşı

MEBİ fiziksel 184–185, basılı 182–183. sayfalardaki altı konum için küçük açı modelinde iki ışın çizilir. Perdenin üstündeki izlerin aralığı cisim ve perde konumlarından hesaplanır. Gerçek görüntüde izler birleşir. Odakta ayrı ve paralel kalır. Odak içinde yalnız geri uzantılar aynanın arkasında buluşur. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=184) · [Çevrimdışı denetim](../tests/e2e/mirror-screen-roles.spec.ts)

## Tümsek aynada görüntü arka odağa yaklaşır

MEBİ fiziksel 186, basılı 184. sayfadaki çukur ayna tablosu, görüntü yerini ve yönünü boyundan ayırır. Tümsek ayna için aynı çerçevede gerçek ışınlar öne, kesikli uzantılar arkaya yerleşir. Cisim uzaklaştıkça arka taraftaki sanal görüntü küçülerek F’ye yaklaşır. Çok uzaktaki eksenel nokta ayrı durumdur. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=186) · [Çevrimdışı denetim](../tests/e2e/convex-image-roles.spec.ts)

## Su ve ışık aynı sınıra eğik girerse

MEBİ fiziksel 187, basılı 185. sayfadaki derin–sığ su ve hava–su şekilleri ortak hız oranıyla karşılaştırılır. Modelde dalga cepheleri sınırda devam eder, normal ve yayılma doğrultusu ayrı çizilir. Dik girişte hız ve dalga boyu değişirken yön korunur. İndis, ışığın faz süratinden hesaplanır. Aynı sayfanın kaşık örneği ayrı görselde işlenir. Gökkuşağı özgün damla modeline bağlanır. Serap, sıcak yol fotoğrafı ve havadaki eğri ışık yoluyla ayrı bölümde açıklanır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=187) · [Çevrimdışı denetim](../tests/e2e/refraction-pair-roles.spec.ts)

## Işığın kırılma yolu tersinir

MEBİ fiziksel 188, basılı 186. sayfa. Şekilde iki ortam ve temas noktası sabit tutularak oklar ters çevrilir. Sayfadaki bölünmüş eşitlik ile hemen yanındaki çarpım yazımı birbiriyle uyuşmuyor. Uygulama çarpımın gerektirdiği doğru oranı kullanır. Açılar sıfırdan farklıysa sin i/sin r = n₂/n₁. Durağan sınırda dalga boyu değişse de frekans korunur. Ortam içindeki yeni dalga boyu, tek başına ışığın renk kimliğinin değiştiği anlamına gelmez. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=188) · [Çevrimdışı denetim](../tests/e2e/snell-reverse-roles.spec.ts)

## Cam kürede giriş ve çıkış normalleri

MEBİ fiziksel 189, basılı 187. sayfanın altındaki iki küresel cam çizimi ortak modelde karşılaştırılır. Işın cam kürenin merkezine doğrultulursa iki yüzeye dik ulaşır. Merkezden uzakta her temasın normali ilgili yarıçaptan çıkarılır ve cam içindeki ışın ikinci teması belirler. Sayfanın üstündeki düz yüzeyde tam yansıma durumları ayrı inceleme maddesidir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=189) · [Çevrimdışı denetim](../tests/e2e/glass-sphere-roles.spec.ts)

## Camdan havaya dört açı

MEBİ fiziksel 189, basılı 187. sayfanın üst kısmındaki dört geliş durumu aynı cam ve hava arayüzünde gösterilir. Normal geliş, eğik kırılma, tam olarak sınır açısı ve tam yansıma aynı indislerden hesaplanır. Sınırda 90° ışın yüzeyle çakışır. Sınırın üstündeki geri dönüş, camda normalle aynı açı yapar. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=189) · [Çevrimdışı denetim](../tests/e2e/critical-four-roles.spec.ts)

## Su ve havada görünen uzaklık

MEBİ fiziksel 190, basılı 188. sayfadaki iki bakış yönü aynı 3 m gerçek uzaklıkla karşılaştırılır. Dike yakın bakış için 2,25 m ve 4 m elde edilir. Eğik ışında kesikli uzantının dik ışınla kesişimi modelde doğrudan hesaplanır. Kaynaktaki renk ayrımı camın/ortamın indisi seçilen dalga boyuna göre değiştiğinde geçerlidir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=190) · [Çevrimdışı denetim](../tests/e2e/apparent-distance-roles.spec.ts)

## Paralel levhada iki yolun dik uzaklığı

MEBİ fiziksel 190, basılı 188. sayfanın altındaki cam levha çiziminde geliş açısı ve levha kalınlığı değiştirilebilir. Giriş ve çıkış açıları aynı, ışın yolları paraleldir. Kayma iki paralel yol arasındaki dik uzaklıkla ölçülür. Çıkış yüzeyindeki yatay fark ayrıca okunur. Normal gelişte iki değer de sıfırlanır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=190) · [Çevrimdışı denetim](../tests/e2e/optical-plate-roles.spec.ts)

## Merceğin eğriliği ve bağıl indisi

MEBİ fiziksel 191, basılı 189. sayfadaki ince ve kalın kenarlı iki biçim, iki odağın konumu ve çevre değişimi aynı odak hesabına bağlanır. Kırıcılık farkı kütle yoğunluğundan çıkarılmaz. Eğrilik merkezleri çakışan iki küresel yüzeyin mercek olamayacağı ifadesi genellenemez. Önceki cam küre, ışını iki gerçek temas noktasında kıran karşı örnektir. Bu bölüm f hesabında yalnız simetrik ince mercek yaklaşımını kullanır. Renge bağlı odaklar ayrı görselde ele alınır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=191) · [Çevrimdışı denetim](../tests/e2e/lens-power-roles.spec.ts)

## Aynı mercekte kırmızı ve mor odak

MEBİ fiziksel 191, basılı 189. sayfanın altındaki renk dağılımı seçilebilir iki ışın demetiyle gösterilir. Örnek indislerde kırmızı 12 cm, mor yaklaşık 10,71 cm’de odaklanır. İki uzaklık aynı yatay ölçekten okunur. Renkler arasındaki açıklık çizimin okunması için belirginleştirilmiş ve kullanılan indisler yazılmıştır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=191) · [Çevrimdışı denetim](../tests/e2e/lens-color-foci-roles.spec.ts)

## İnce ve kalın kenarlı mercekte özel ışınlar

MEBİ fiziksel 192–194, basılı 190–192. sayfalardaki özel ışınların altı ince, beş kalın kenarlı örneği küçük açı modeliyle çizilir. 2F’ye yönelen gelen ışın ile çıkışın geri uzantısı ayrı çizgi tipinde gösterilir. İşaretli eksen kesişimleri ışının eğiminden hesaplanır. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=192) · [Çevrimdışı denetim](../tests/e2e/lens-ray-roles.spec.ts)

## Mercek görüntüsü ve perde konumu

MEBİ fiziksel 195–196, basılı 193–194. sayfalardaki yakınsak ve ıraksak konumlar mevcut görüntü tablosuyla eşleştirilir. Normal girişte sekiz satırın ışınları tekrar doğrulanır. Yakınsak mercekte 16 cm’deki cismin 48 cm’deki perdeye düşen görüntüsü, ıraksak mercekte 60 cm’deki cismin 15 cm’de görünen sanal görüntüsü ilgili çözüm adımında çizilir. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=195) · [Çevrimdışı denetim](../tests/e2e/lens-image-roles.spec.ts)

## Dik prizmada üç ışın yolu

MEBİ fiziksel 197, basılı 195. sayfadaki üç çizim, camın her yüzeyinde gerçek kesişim ve Snell bağıntısı kullanılarak yeniden çizilir. Bir düzende ışın dik döner. İki tam yansımada geliş yönüne geri döner. Üçüncü düzende ışınlar aynı yönü korurken demetin alt ve üst ışını yer değiştirir. Üçüncü çizimde kaynak şeması yönü öğretir, uygulama cam indisi 1,50 için giriş ve çıkış eğimlerini hesaplar. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=197) · [Sayısal denetim](../tests/right-prism.test.ts) · [Çevrimdışı denetim](../tests/e2e/right-prism-roles.spec.ts)

## Işık ve boya karışımının örtüşen alanları

MEBİ fiziksel 198–199, basılı 196–197. sayfaların karışım çizimleri yeniden çizilir. Üç renkli alanın örtüşmeleri ekranda gerçekten sonuç rengini alır. Kaynaktaki renk adları RGB ve CMY öğretim modeliyle ele alınır. Üç RGB kanalı dengeli eklendiğinde beyaz, üç ideal boya katmanı beyaz ışığın üç kanalını da soğurduğunda siyah elde edilir. Bu basitleştirilmiş model, gerçek ışık kaynaklarının tek dalga boylu olduğunu veya pigmentlerin eksiksiz soğurduğunu varsaymaz. Renkli aydınlatılan yüzeyler ayrı inceleme maddesidir. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=198) · [Çevrimdışı denetim](../tests/e2e/color-mix-roles.spec.ts)

## Beyaz ve renkli ışık altında opak yüzey

MEBİ fiziksel 199, basılı 197. sayfadaki beyaz ışığa tutulan altı renkli yüzey ve altı renkli aydınlatma örneği, gelen ve dönen kanalların sayıldığı bir görsele bağlanır. Camgöbeği şeridin altındaki “Mavi” yazısı çizim ve paragrafla çelişir. Yeşil ve mavi kanalları yansıtan şerit camgöbeği olarak öğretilir. Renkli aydınlatma, malzeme değişmeden göze ulaşan ışığı değiştirebilir. Çizim ışınların görülebilirliğini öğretir. Gerçek pigmentin tayfsal eğrisini ya da yansıma açısını ölçmez. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=199) · [Çevrimdışı denetim](../tests/e2e/color-surface-roles.spec.ts)

## Tayfta güçlü ve zayıf filtre geçişi

MEBİ fiziksel 200, basılı 198. sayfadaki altı tayf şeridi, dört filtre ve zayıf okların öğretim rolü birlikte korunur. Kırmızı filtreden turuncu, yeşil filtreden sarı ve mavi zayıf geçer. Kaynak sayısal geçirim ölçümü vermediğinden okların kalınlığı yalnız nitel farkı ifade eder. Tayfta seçilen sarı bantla ideal RGB modelinin kırmızı ve yeşil kanalları aynı tanım değildir. Görünüm, gelen ışık, filtre ve gözlem koşullarına bağlıdır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=200) · [Çevrimdışı denetim](../tests/e2e/spectral-filter-roles.spec.ts)

## Seri filtrelerde ara ve son çıkış

MEBİ fiziksel 201, basılı 199. sayfadaki bir kırmızı, bir macenta, macenta → mavi ve sarı → macenta düzenekleri altı tayf şeridinden başlar. Macenta ile mavi filtre arasında kırmızı ve mavi, sonrasında yalnız mavi bulunur. Sarı ile macenta arasındaki kırmızı, sarı ve yeşil şeritlerden yalnız kırmızı son çıkışa ulaşır. Aynı model okları ve semantik tabloyu üretir. Zayıf geçişe ayrı olarak fiziksel 200. sayfanın örneklerinde yer verilir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=201) · [Çevrimdışı denetim](../tests/e2e/serial-filter-roles.spec.ts)

## Fizik alt alanlarını ayır

MEBİ fiziksel 12, basılı 10. sayfadaki sekiz dallı şemadan seçilebilir bir ağaç ve semantik karşılaştırma tablosu oluşturuldu. Dal adları korunur, araştırma soruları özgündür. Mekaniğin statik, dinamik ve kinematik ayrımı incelenen sürece göre açıklanır. Fiziksel 11–16 örnek fotoğrafları, SI tabloları, vektör ilişkileri ve kurum örnekleri ayrı inceleme maddeleridir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=12)

## SI birimleri ve ölçüm araçları

MEBİ fiziksel 14–15, basılı 12–13. sayfalardaki yedi temel ve beş türetilmiş büyüklük iki ayrı semantik tabloya aktarıldı. Kelvinin birim sembolü K’dir. Enerji biriminin sembolü BIPM tablosuna göre J olarak düzeltildi. Bir büyüklüğün bir cihazla ölçülebilmesi temel veya türetilmiş olmasıyla belirlenmez. Ölçülen nicelik, nicelik sembolü, birim ve ölçüm yöntemi ayrı alanlarda gösterilir. Fiziksel 15. sayfanın eşit ve zıt vektör çizimleri ayrı inceleme maddesidir. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=14) · [BIPM SI kılavuzu](https://www.bipm.org/en/publications/si-brochure)

## Vektör karşılaştırması ve tek eksende bileşke

MEBİ fiziksel 15, basılı 13. sayfadaki beş okun doğrultusu, yönü, boyu ve kareli zemindeki göreli yerleri yeniden çizildi. Eşit büyüklük farklı yönle birlikte gösterilir. Aynı doğrultuda 3 ve 5 birimlik oklar aynı ve zıt yönlerde karşılaştırılır. Sıfır bileşke durumu ayrı bir özgün örnektir. Kuvvetin uygulama noktası, döndürme etkisi incelenirken ayrıca önem taşır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=15)

## Bilim kurumları ve araştırma soruları

MEBİ fiziksel 16, basılı 14. sayfanın altı kurum adı erişilebilir tablo ve seçilebilir faaliyet şemasında yer alır. Kurumun çalışma alanı ile tek bir fizik dalı eş anlamlı kabul edilmez. Uzay araştırması NASA ve ESA ile, parçacık etkileşiminin algılanması CERN ile örneklenir. Örnek araştırma soruları özgündür, kurumların logo dosyaları uygulamaya alınmadı. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=16) · [TÜBİTAK](https://tubitak.gov.tr/tr/kurumsal/hakkimizda) · [TENMAK](https://www.tenmak.gov.tr/hakkimizda) · [CERN](https://home.cern/about) · [NASA](https://www.nasa.gov/about/) · [ESA](https://www.esa.int/About_Us/Corporate_news/What_is_ESA)

## Eşit kollu terazi ve ağırlık

MEBİ fiziksel 17–18, basılı 15–16. sayfalardaki eşit kollu terazi, kütle birimleri ve kütle–ağırlık ilişkisi iki etkileşimli görünüm ve semantik tabloyla ders ve Kopya Kağıdı’na bağlandı. Aynı 2 kg Dünya ve Ay’da dengede kalırken dinamometre yaklaşık 19,6 N ve 3,2 N gösterir. Dört hâlin görseli, önceki tanecik modelini fizik dersinde de kullanır. Farklı maddeler için genel bir sıcaklık sırası verilmez. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=17)

## Dört katıda hacim ve kesit

MEBİ fiziksel 18 ve 23, basılı 16 ve 21. sayfalarda küp, dikdörtgenler prizması, küre ve silindir için ölçü çizimleri, hacim ve kesit tabloları verilmiştir. Uygulamada bir temel uzunluk seçilince cisim ve sayılar aynı boyutlardan hesaplanır. Kürenin kesiti merkezden geçen en büyük dairedir. Benzerlikte uzunluk 2, alan 4 ve hacim 8 katına çıkar. Dereceli kapla hacim ölçümü mevcut iki okuyucuda ayrı modeldir. [Hacim sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=18) · [Kesit sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=23)

## Aynı kütleli cisimler ve üç özkütle grafiği

MEBİ fiziksel 19–20, basılı 17–18. sayfalardaki iki terazi, üç grafik ve eğim üçgeni yeniden çizildi. Bakır ve tahta örneklerinde kütle 89,6 g, hacimler 10 ve 112 cm³. Tahta için kullanılan özkütle modele aittir ve tüm ahşaplara genellenmez. Kütle-hacim grafiğindeki eğim ile diğer iki grafikteki sabit düşey değer ayrılır. [İki terazi ve üç grafik](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=19) · [Eğim çizimi](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=20)

## Katmanlar ve homojen karışımın özkütlesi

Fiziksel 20, basılı 18. sayfadaki zeytinyağı ve su katmanları ayrı şemada. Homojen karışımın sayı doğrusu, katkı hacmini ve toplam kütleyi aynı veriden hesaplar. Eşit hacim, eşit kütle ve hacimce bir bileşenin üstünlüğü ayrı durumlar. Hacimlerin toplandığı kabulü öğrenciye gösterilir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=20)

## Ebruda yüzey gözlemi ve Hikmet Terazisi

MEBİ fiziksel 21, basılı 19. sayfanın ebru görseli için Tokat Taş Han’daki gerçek atölyenin iki karesi kullanılıyor. Kapta boyanın konumu ve desenin biçimi gözlenir. Kıvam ve ara yüzey davranışı ayrı açıklanır, fotoğrafa ölçüm değeri yüklenmez. El-Hâzinî’nin yaklaşık 1270 tarihli nüshasındaki terazi çizimi, Penn Libraries kataloğundaki 192 [=160 görüntüsünün yatay sunumudur. Metal para, jant ve uçak gövdesi görselleri ayrı kaynak işidir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=21) · [UNESCO, ebru](https://ich.unesco.org/en/RL/traditional-turkish-art-of-ebru-00644) · [İlk kare, Dosseman, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Tokat_Ta%C5%9F_Han_in_2004_Ebru_making_2047.jpg) · [İkinci kare, Dosseman, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Tokat_Ta%C5%9F_Han_in_2004_Ebru_making_2048.jpg) · [Penn Libraries, LJS 386](https://openn.library.upenn.edu/Data/0001/html/ljs386.html#a192160)

## Madeni para jant ve uçak malzemeleri

MEBİ fiziksel 21, basılı 19. sayfadaki üç malzeme fotoğrafı için lisanslı farklı gözlem örnekleri kullanıldı. Madeni paranın kütlesi ve bileşimi ABD darphanesinden, uçak yapısındaki kompozit payı üreticiden doğrulandı. Fotoğraflarda doğrudan malzeme ölçümü yapılmaz. Aynı hacimli saf altın ve saf gümüş karşılaştırmasında kütle çubukları aynı ölçeği kullanır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=21) · [Para ve teknik bilgi](https://www.usmint.gov/learn/coins-and-medals/circulating-coins/coin-specifications) · [Alüminyum alaşım jant](https://commons.wikimedia.org/wiki/File:Alumwheel.jpg) · [787 üretim bilgisi](https://www.boeing.com/commercial/787/by-design) · [787 fotoğrafı, Compdude123, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Boeing_787-8_planform.jpg)

## Kendi ağırlığına göre kesit oranı

MEBİ fiziksel 22–23, basılı 20–21. sayfalardaki kare-küp ilişkisi ve X/Y küpleri aynı ölçekle yeniden çizildi. İki kat kenar, dört kat kesit ve sekiz kat hacim verir. Kendi ağırlığına göre destek oranı yarıya iner. Aynı malzeme, geometrik benzerlik ve aynı izinli gerilme modelin koşullarıdır. Yaprakkesen karıncanın ve Sultan Kösen’in fotoğrafları gözlem örnekleridir. Karıncanın kütle oranı ve kişinin taşıma kuvveti fotoğraflarda ölçülmemiştir. 2009 ile 2011 boy ölçümleri ayrı belirtilir. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=22) · [Galile’nin eseri](https://galileo.ou.edu/exhibits/discourse-two-new-sciences.html) · [Karınca, Alex Wild, CC0](https://commons.wikimedia.org/wiki/File:Leafcutter_ant_carrying_leaf.jpg) · [Sultan Kösen, Helgi Halldórsson, CC BY-SA 2.0](https://commons.wikimedia.org/wiki/File:Sultan_K%C3%B6sen,_Fingerprint_2009_(cropped).jpg) · [Guinness ölçümü](https://www.guinnessworldrecords.com/world-records/tallest-man-living)

## Mikroçekimde damla ve ataşın desteği

MEBİ fiziksel 25–26, basılı 23–24. sayfalardaki serbest damla ve yüzeydeki ataş için iki belgeli gerçek görüntü kullanıldı. Mikroçekimdeki su damlası yörüngedeki ortak serbest düşüş ile açıklanır. Ataş modeli iki eş temas kenarındaki teğet kuvvetleri ve yukarı bileşenlerini gösterir. Kaldırma kuvveti de desteğe katılabilir. 30° ve 2,5 cm örneğinde iki kenarın toplam gerilim bileşeni 1,8 mN. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=25) · [NASA serbest düşüş açıklaması](https://www.nasa.gov/centers-and-facilities/glenn/what-is-microgravity/) · [NASA damla fotoğrafı](https://www.nasa.gov/image-article/astronaut-nicole-manns-image-refracts-through-sphere-of-water/) · [Ataş, Kaldari, kamu malı](https://commons.wikimedia.org/wiki/File:Water_surface_tension_1.jpg) · [OpenStax sıvı özellikleri](https://openstax.org/books/chemistry/pages/10-2-properties-of-liquids)

## Kılcal düzey farkı ve iki boru

MEBİ fiziksel 26–27, basılı 24–25. sayfalardaki su ve cıva boruları ortak düşey ölçekte yeniden kuruldu. 0,5 ve 1 mm yarıçaplarında su 28,8 ve 14,4 mm yükselir. 90° sınırında menisküs ve dış düzey aynı çizgiye gelir. Cıvada seçilen 140° ile düzey dış çizginin altına iner. Boru çapları görünürlük için büyütülür. Çizim ve okuma mevcut ideal denge hesabından üretilir. Kaynaktaki diğer yüzey teknolojisi ve damla fotoğrafları ayrı kaynak işidir. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=26) · [OpenStax sıvı özellikleri](https://openstax.org/books/chemistry/pages/10-2-properties-of-liquids)

## Üç yüzeyde damla ve temas açısı

MEBİ fiziksel 24, basılı 22. sayfadaki ahşap, musluk ve böcek damlaları üç belgeli gözlemle eşlendi. Temas açısı için 50°, 90° ve 130° durumlarında 12 mm³ hacimli küçük küresel başlıklar çizilir. Açı, suyun içinden teğet ve yüzey arasında ölçülür. Üç fotoğraf ölçüm verisi olarak kullanılmaz. Stent, kaplama ve ayrı teknoloji görselleri açık kaynak maddeleridir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=24) · [OpenStax sıvı özellikleri](https://openstax.org/books/chemistry/pages/10-2-properties-of-liquids) · [Ahşap, Brossmjo, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Resiliance.jpg) · [Musluk, Shiva Theerthagiri, CC BY 4.0](https://commons.wikimedia.org/wiki/File:Water_droplets_from_tap.jpg) · [Çiy, Richard Bartz, CC BY-SA 2.5](https://commons.wikimedia.org/wiki/File:Snipe_fly_Rhagio_scolopaceus_with_dew.jpg)

## Öteleme dönme ve titreşim

MEBİ fiziksel 28, basılı 26. sayfadaki tren, dönme dolap ve gitar teli aynı zaman kontrolüyle karşılaştırılır. Tren gövdesi düz çizgide ötelenir. Dönme dolabın merkezi sabitken kabinlerin konumu açıyla değişir. Telin uçları sabit, orta kısmı denge çevresinde hareket eder. Örnek sayılar öğretim modeli içindir. Yürüyen platform ve gerçek bağlam fotoğrafları ayrı maddelerdir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=28)

## Üç yol ve aynı yer değiştirme

MEBİ fiziksel 29, basılı 27. sayfadaki üç yörünge ve konum vektörleri öğretim sayılarıyla yeniden çizildi. O’dan A ve B’ye kesik vektörler konumları, A’dan B’ye sabit Δx yer değiştirmeyi gösterir. Güzergâh 7, 9 ve 11 m olurken yer değiştirme 4 m doğu ve 3 m kuzey bileşenleriyle 5 m kalır. Kapalı pisti ve birim zamandaki yer değiştirme grafiğini ayrıca işlemek gerekir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=29)

## Yürüyen platform ve gözlemci

MEBİ fiziksel 28, basılı 26. sayfadaki yürüyen platform için gerçek Brüksel Havalimanı fotoğrafı ve iki referanslı model bulunur. Fotoğraf aynı tür ortamın lisanslı örneğidir. 0,8 m/s ve 2 m aralık öğretim verileridir. 5 s sonunda yere göre 4 m ilerleme var. Yolcuların birbirlerine göre konumu 2 m ve yer değiştirmesi 0 m kalır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=28) · [Trougnouf, hareketli bant, CC BY 4.0](https://commons.wikimedia.org/wiki/File:Moving_walkway_through_the_A-gates_of_Brussels_Airport_(DSCF7310).jpg)

## Kapalı pist ve tam tur

MEBİ fiziksel 29, basılı 27. sayfadaki kapalı pistte A başlangıcına dönülür. İki 6 m doğru parçası, iki 2 m yarıçaplı yarım çember ve ölçülebilen tur payı öğretim modelidir. Yarım turda ok 4 m, tam turda yol 12 + 4π m ve yer değiştirme sıfırdır. Konum her karede aynı yol uzunluğu verisinden bulunur. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=29)

## Konum-zaman kirişinde ortalama hız

MEBİ fiziksel 30, basılı 28. sayfadaki A–B kirişi değişen bir konum eğrisi üzerinde yeniden kuruldu. A iki ve B dört farklı zamana yerleşebilir. İşaretli konum farkı geçen zamana bölündüğünde ortalama hız bulunur. 3 s’de 6 m ve 5 s’de 4 m ölçümlerinden −1 m/s çıkar. Eğri, eksenler, kiriş ve çözüm aynı modelden çizilir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=30)

## İki kollu rota ve iki ortalama

MEBİ fiziksel 31, basılı 29. sayfadaki iki dik koşu parçası ile A–C yer değiştirme oku yeniden çizildi. Birinci ayağın süresi değişince ortalama hız ve sürat değişir. Mesafeler 4, 3 ve 5 m, ikinci ayak 3 s. İlk ayak 2 s iken 1,4 m/s sürat ve 1 m/s ortalama hız büyüklüğü elde edilir. Anlık sürat ve anlık hız büyüklüğü aynı anda eşittir. Düzgün hareketin eşit zamanlı araç pozları ayrı kaynak maddesidir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=31)

## Eşit zaman aralıkları ve işaretli hız

MEBİ fiziksel 31–33, basılı 29–31. sayfalardaki eş aralıklı konumlar, konum ve hız tabloları, artı/eksi konum eğimleri ve işaretli hız alanı aynı sabit hızdan üretilir. Hız −2 ile +2 m/s arasında değişebilir. Dört saniyede −2 m/s için yer değiştirme −8 m ve yol 8 m. Yeşil dalga levhası ve uygulaması ayrı kaynak maddesidir. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=31)

## Yeşil dalga ve varış aralığı

MEBİ fiziksel 33, basılı 31. sayfadaki 70 levhası etiketleriyle yeniden çizildi. İdeal modelde 350 m arayla iki ışık bulunur. 70 km/sa ile 18 ve 36 s, 60 km/sa ile 21 ve 42 s hesaplanır. Model yeşilin başladığı anı dahil, bittiği anı dışarıda alır. 42 s üçüncü ışığın yeşil aralığının dışındadır. Görsel zamanlamayı karşılaştırır. İBB’de sinyal başlangıcı kaydırmaları trafik durumuna göre düzenlenebilir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=33) · [İBB sinyalizasyon](https://uym.ibb.gov.tr/hizmetler/sinyalizasyon)

## Yeşil dalga levhası ve kalan süre

OGM Dört Dörtlük Konu Pekiştirme TYT Fizik dijital 47, basılı 45. sayfadaki 22. sorunun levhası ve sayfada verilen çözüm incelendi. Uygulamadaki özgün ek soruda 72 km/sa levhası, 800 m yol ve ilk yarı için 18 s kullanılır. Öğrenci kökte levhayı, ipucunda yol tablosunu, çözümün açılan adımlarında dönüşümü, toplam zamanı ve kalan 22 saniyeyi görür. [OGM sayfası](https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/konu-pekistirme/tyt/fizik/files/basic-html/page47.html)

<a id="isaretli-ivme"></a>
<a id="sabit-hiz-konum-isaretleri"></a>

## Sabit hız konum işaretleri

MEBİ fiziksel 31–33, basılı 29–31. sayfalardaki eşit zaman aralıklarını temsil eden işaretler ortak konum ekseninde gösterilir. İki ayrı etiket yüksekliği ve kısa bağlantı çizgileri sayesinde saniye ve metre değerleri dar ekranda da kendi noktalarıyla eşlenir. Hız −2, −1, 0, +1 ve +2 m/s için aynı konum hesabı kullanılır. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=31)


## Hareket, dengelenen kuvvetler ve sürtünme

MEBİ fiziksel 34–46, basılı 32–44 arasındaki şu çizim ve tablolar ders ve Kopya Kâğıdı ekranında karşılaştırıldı.

- Fiziksel 34–37 incelendi. Ortalama ivme işaretleri, hızın büyüklüğü ile ivmenin yönü ve hız-zaman eğimi ayrı okundu.
- Fiziksel 38’de temas eden cisim ile aralıklı mıknatıs çifti ayrı durumlar olarak çizildi. Dört temel etkileşimin tablo başlıkları korundu.
- Fiziksel 39’da iki cisimde kütleçekim çiftinin eşit ve zıt okları ortak hesapla çizildi. Uzaklık iki katına çıkınca kuvvet dörtte bire iner. Eşit kuvvet, farklı kütlelerde farklı ivme doğurur.
- Fiziksel 39–40’ta aynı cisme uygulanan kuvvetlerin toplamı değiştirildi. Net kuvvet sıfırken örnekte kutu sabit +3 m/s ile gider.
- Fiziksel 41–42’de aynı 2 kg cisme eşit süreyle 2, 4 ve 6 N uygulanır. Hareket ve F–a grafiği aynı modelden gelir.
- Fiziksel 43’te 4 kg için aynı kütlenin farklı çekim alanında farklı ağırlığı karşılaştırılır. Sayfanın iki kişinin karşılıklı itişi, kaynak fotoğrafı gözlem olarak kopyalanmadan ayrı hedefli oklarla yeniden çizildi.
<a id="surtunme-yonu-ve-kayma"></a>

- Fiziksel 46’da hareket her denemede sağa kalır. Kaymadan dönen çekişli ve frenli tekerlek, itiş adımı ve durma adımı karşılaştırılır. Görseldeki sürtünme oku aynı temas durumundan hesaplanır.

Fiziksel 47’de işin işareti kavramı açı modeli ve kuvvet çizimli soru ile, fiziksel 48’de iş–güç ve sürtünmeyle ısıl enerji aktarımı aynı kutunun iki süreli örneğiyle mevcut anlatıma bağlıdır. Bu sayfalardaki diğer bağlam, soru ve görseller ayrıca denetlenir. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=34)

## İki grafikle yatay kuvvet dengesi

OGM Dört Dörtlük Konu Pekiştirme TYT Fizik dijital 64, basılı 62. sayfada 12. sorunun grafikleri görüldü. Uygulamadaki özgün sayılarla yokuşsuz yolun çekiş ve sürat grafikleri farklı ölçüleri taşır. Kök iki grafiği içerir. İpucu sabit sürat aralığını seçtirir, açılan çözüm iki grafiği karşılaştırır. [OGM sayfası](https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/konu-pekistirme/tyt/fizik/files/basic-html/page64.html)

<a id="elektroskopta-esit-sigali-temas"></a>

## Elektroskopta eşit sığalı temas

MEBİ fiziksel 94–95, basılı 92–93. sayfalardaki dokunma öncesi ve sonrası karşılaştırmaları ders ve ayrı Kopya Kâğıdı’nda aynı çizim ve tabloyla işlendi. Yalıtılmış, eşit sığalı iki iletken modelinde son yükler eşit, toplam yük korunur. Elektroskop +6 nC ile başlar. Cisim −6 nC ise iki iletken de 0 nC ile ayrılır, yapraklar kapanır. Cisim −18 nC ise elektroskop −6 nC olur. Yaprakların model açıklığı aynı kalırken son yükün işareti değişir. Açıklık çizgileri şematiktir. Temassız yaklaşma ayrı modelde kalır. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=94)

<a id="iki-iletken-kurede-etki"></a>

## İki iletken kürede etki

MEBİ fiziksel 92, basılı 90. sayfada ayrı yalıtkan ayaklardaki temas eden iki iletken küre incelendi. Negatif çubuk yakındayken elektronlar K’den L’ye gider. Küreler çubuk yerindeyken ayrılırsa K pozitif ve L negatif kalır. Çubuk önce uzaklaştırılırsa küreler temas üzerinden nötrleşir. Öğrenci pozitif çubukta elektron okunun ters yönünü de izleyebilir. Çizimdeki dört birim örnek aktarım miktarıdır. İki kürenin yük toplamı bütün adımlarda sıfırdır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=92) · [OpenStax, iletkenler ve yalıtkanlar](https://openstax.org/books/college-physics-2e/pages/18-2-conductors-and-insulators)

<a id="notr-kagidin-kutuplanmasi"></a>

## Nötr kâğıdın kutuplanması

MEBİ fiziksel 93, basılı 91. sayfada tarağa yakın pozitif bölge ve uzağındaki negatif bölgenin zıt kuvvet okları karşılaştırıldı. Kâğıt bir kutup çiftiyle temsil edilir. 4 ve 6 cm’de 0,1125 ve 0,0500 mN, net 0,0625 mN çekim elde edilir. Ok boyları ve tablo aynı Coulomb hesabına bağlıdır. Sayılar kaynak fotoğrafından alınan ölçümler değildir. Balon örneği metinde ilişkilendirilir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=93) · [OpenStax, kutuplanma](https://openstax.org/books/college-physics-2e/pages/18-2-conductors-and-insulators)

<a id="iletken-kabugun-yuzeyleri"></a>

## İletken kabuğun yüzeyleri

MEBİ fiziksel 97–98, basılı 95–96. sayfalardaki yalıtılmış metal boşluk ve iç yüzeye temas çizimleri karşılaştırıldı. İdeal kapalı kabuk örneğinde boşluğa değmeden konan +3 nC için iç yüzey −3 nC, dış yüzey +3 nC. Temastan sonra kabuktan ayrı yük kalmaz. Dış yüzey +3 nC ve iç yüzey nötr. Öğrenci negatif cisimle iki işareti tersine çevirebilir. Dış yüzeye temas ve kafesin elektromanyetik frekans sınırı başka kaynak maddeleridir. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=97)

<a id="kapali-kabukta-elektrostatik-ekranlama"></a>

## Kapalı kabukta elektrostatik ekranlama

MEBİ fiziksel 98, basılı 96. sayfanın Faraday kafesi çizimleri, yönü değiştirilebilen sabit alanla yeniden kuruldu. +5 veya −5 N/C uygulandığında boşlukta yüzey yüklerinin katkısı zıt işaretli ve toplam sıfırdır. Bu model kapalı, nötr ve iletken kabuğun yüksüz iç boşluğunu ele alır. Uçak, yapı ve anten fotoğrafları açık kaynak maddeleridir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=98) · [OpenStax, iletkenler ve elektrik alan](https://openstax.org/books/university-physics-volume-2/pages/5-7-conductors-and-electric-fields-in-static-equilibrium)

<a id="coulomb-kuvvet-cifti"></a>

## Coulomb kuvvet çifti

MEBİ fiziksel 101–102, basılı 99–100. sayfalarda aynı ve zıt işaretli yükler için eşit büyüklükte, zıt yönlü kuvvet çiftleri incelendi. Ders ve ayrı Kopya Kâğıdı’nda +2 μC ve −1 μC için 20 cm’de her kuvvet 0,45 N, 40 cm’de 0,1125 N. Çizimde oklar ilgili iki farklı cisme ayrılır. İşareti değiştirmek kuvvet yönünü, uzaklığı değiştirmek iki kuvvetin büyüklüğünü değiştirir. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=101)

<a id="kesitten-iki-yuk-tasiyicisi"></a>

## Kesitten geçen iki yük taşıyıcısı

MEBİ fiziksel 105–106, basılı 103–104. sayfalardaki tel kesiti ve iyon çözeltisi çizimleri ayrı taşıyıcı hareketleriyle karşılaştırılır. Sağa +4 μC ve sola −6 μC bu örnekte 2 saniyede 10 μC sağ yönlü net geçiş, 5 μA sağa akım verir. Süre değişince toplam yük artar, saniye başına geçiş sabit kalır. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=105)

<a id="vana-ve-potansiyel-farki"></a>

## Vana ve potansiyel farkı

MEBİ fiziksel 107 ve 110–111, basılı 105 ve 108–109. sayfalardaki su tankı, vana ve pompa benzetmesi yeniden kuruldu. Vana kapalıyken seviye farkı durur, su akmaz. Vana açılınca eşit tabanlı tankların toplam seviyesi 10 kalırken seviyeler 5’e yaklaşır. Dönüş pompası aynı debide suyu geri taşıyan kararlı bir durum gösterir. Akışın basit modelinde debi seviye farkıyla orantılıdır. Su seviyesi gerilim birimiyle ölçülmez. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=107)

<a id="on-devre-simgesi"></a>

## On devre simgesi

MEBİ fiziksel 108, basılı 106. sayfadaki tel, açık ve kapalı anahtar, ampul, pil, direnç, reosta, ampermetre, voltmetre ve batarya simgeleri seçilebilir çizim ve erişilebilir tabloya bağlıdır. Açık anahtar çizimindeki boşluk çözümlü örnekte devre yolunu izlemek için tekrar kullanılır. Çizgi uzunluğu pilin kutbunu, ölçücüdeki harf ise alet türünü gösterir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=108)

### Kısa devrede üç bağlantı

MEBİ fiziksel 112, basılı 110. sayfadaki alttan ve üstten tel köprüleri ile ampermetre yan kolu yeniden çizildi. Aynı iki düğüme bağlanan lamba kollarının gerilimi birlikte sıfıra iner. İç direnci 1 Ω olan 6 V kaynak modelinde ideal şönt kapandığında kaynak akımı 6 A, her lamba akımı 0 A olur. Üçüncü çizimde ideal voltmetreyle seri lamba kolu iki durumda da akım taşımaz. Ders, çözümlü örnek ve ayrı Kopya Kâğıdı aynı devre hesabını kullanır. Sayfanın Ohm grafiği ve ölçüm tablosu bu maddeye dahil değildir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=112)

### Gerilim ve akım değişirken tek direnç

MEBİ fiziksel 113, basılı 111. sayfanın üstündeki gerilim–direnç ve akım–direnç çizimleri, 112. sayfadaki dört ölçümle aynı veriyi kullanıyor. 2, 4, 6 ve 8 V ile 0,5, 1, 1,5 ve 2 A çiftlerinin V/I oranı 4 Ω. Düşeyde gerilim veya akım seçilebilir. Yatay konumu aynı olan dört nokta, direncin sabit tutulduğunu gösterir. Ders, çözüm ve ayrı Kopya Kâğıdı aynı V–I ölçümlerini kullanır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=113)

### Üç voltmetre ve tek eşdeğer direnç

MEBİ fiziksel 113–114, basılı 111–112. sayfalardaki üç dirençli seri yol, her direncin iki ucundaki voltmetreler ve eşdeğer gösterimi yeniden çizildi. Özgün 24 V örneğinde 2, 3 ve 7 Ω için ortak akım 2 A. İdeal voltmetreler 4, 6 ve 14 V, tek eşdeğer 12 Ω gösterir. Üçüncü direnç 1 Ω olunca ortak akım 4 A, düşümler 8, 12 ve 4 V olur. Öğrenci üç çizim arasında aynı hesabı ve aynı kaynağı izler. Reostanın fotoğrafı ve sürgü çizimi ayrı kaynak maddesidir. [MEBİ seri direnç çizimleri](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=113) · [Eşdeğer çizimi](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=114)

### Reostada sürgü ve bağlı uç

MEBİ fiziksel 114, basılı 112. sayfadaki reosta devresinde sağ tel ucu bağlı. Sürgünün 1 yönünde ilerlemesi etkin teli kısaltır. Özgün 20 cm modelinde, 0,5 Ω/cm reosta teli ile 4 Ω seri direnç ve 12 V kaynak kullanılır. Sürgü soldan 4 cm yerine 16 cm’ye alındığında etkin tel 16’dan 4 cm’ye, devre direnci 12’den 6 Ω’a düşer ve akım 1’den 2 A’ya çıkar. Telin sol ucunu seçmek hareketin etkisini tersine çevirir. Ders, çözüm ve Kopya Kâğıdı aynı devreyi gösterir. Kaynakta bulunan aygıt fotoğrafı ayrı bir görsel kaydıdır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=114)

### Paralel üç kolda ana akım

MEBİ fiziksel 115, basılı 113. sayfadaki üç yatay direnç kolu, voltmetre uçları ve düğümlere ayrılan akım yeniden çizildi. Özgün 12 V örneğinde alttan üste 12, 6 ve 4 Ω kollar 1, 2 ve 3 A taşır. Kaynak akımı 6 A, eşdeğer 2 Ω. Üst kol açıldığında kalan iki kol aynı gerilimi paylaşır, kaynak akımı 3 A ve eşdeğer 4 Ω olur. Açılan anahtar ile yalnız sağ düğüme bağlı kalan direncin gerilimleri ayrılır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=115)

## İdeal pil ve birim yük başına enerji

MEBİ fiziksel 116, basılı 114. sayfadaki üreteç–lamba devresi, dış akım ve elektron hareketi ve 1,5 J/C örneği yeniden çizildi. İdeal pilde açık anahtarla uç gerilimi 1,5 V, dış devreye aktarılan enerji 0 J. Kapalı devrede 3 C için 4,5 J elde edilir. Ders, çözümlü örnek ve ayrı Kopya Kâğıdı aynı modeli kullanır. Kuru pil kesiti ve şarj çizimleri ayrı kaynak maddeleridir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=116)

## Kuru pil kesiti ve akünün akım yönü

MEBİ fiziksel 116, basılı 114’teki çinko-karbon kuru pil kesiti ve şarj edilebilir akü karşılaştırması ayrı çizildi. Kuru pilin kaynak görüntüsündeki anot ve katot işaretleri deşarj etiketiyle uyuşmuyor. Çinko gövdenin eksi anodu ve artı uca bağlı grafit çubuk OpenStax’la karşılaştırıldı. Akü çiziminde aynı kutuplar sabit, şarj ve deşarjda dış akım ters yönlü. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=116) · [OpenStax pil türleri](https://openstax.org/books/chemistry-2e/pages/17-5-batteries-and-fuel-cells)

## Pil kapasitesi ve sabit akımda süre

MEBİ fiziksel 117, basılı 115. sayfadaki üç kapasite–akım–süre satırı semantik tabloya aktarıldı. 4.000/20 = 200, 6.000/100 = 60, 8.000/4.000 = 2 saat. Sayfa başındaki 8.000 mAh ve 800 mA örneğinde 10 saat bulunur. Kalan mAh ve geçen saat çizimde aynı hesaba bağlıdır. mAh yük kapasitesidir. Yaklaşık enerji için gerilim bilgisi gerekir. Süreler sabit akım ve tam kullanılabilir kapasite modeline aittir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=117)

## Üretecin iç direnci ve uç gerilimi

MEBİ fiziksel 117, basılı 115. sayfanın açık devre voltmetre ve iç direnç metni devrede karşılaştırıldı. Mevcut 9 V, 1 Ω iç direnç ve 8 Ω yük örneğine uç gerilimi adımında aynı çizim bağlandı. Açıkken 9 V, kapalıyken 1 A akım ve 8 V uç gerilimi. Öğrenci iç direnci 0 Ω seçerse kapalı devrede uç geriliminin yine 9 V olduğunu görür. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=117)

## Seri pillerde kutup ve akım

Fiziksel 117–118, basılı 115–116’daki bir ve birden çok seri pil ile ters bağlanan üçüncü pil özgün 6 Ω yükle karşılaştırıldı. İlk iki 1,5 V pil aynı yönde. Ters üçüncü pil 2, 3 veya 4 V olduğunda işaretli toplam +1, 0 veya −1 V. Oklar tek seri akımın yönünü izler. Açık yolda net EMK bulunabilir, akım geçmez. Lamba gücü sabit direnç modeliyle hesaplanır. [MEBİ seri pil karşılaştırması](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=117) · [Ters üçüncü pil](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=118)

## Özdeş paralel üreteçlerin akım payları

MEBİ fiziksel 118, basılı 116’daki üç kaynak kolu, ana ampermetre ve ortak voltmetre yeniden çizildi. Aynı 12 V EMK, pil başına 3 Ω ve dışarıda 3 Ω ile üç kol 1 A, ana akım 3 A, ortak uç gerilimi 9 V verir. Eşit paylaşım özdeş iç dirence sahip kolların simetrisidir. İç direnç ihmal edildiğinde ortak uç gerilimi EMK’ye yaklaşır. Gerçek piller için şema bir bağlantı yönergesi değildir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=118)

## Paralel pilde açık kol ve çalışma süresi

MEBİ fiziksel 119, basılı 117’deki üç ve dört pil kolu, ortak gerilim ve kol payları özgün yükle yeniden çizildi. 12 V ve 4 Ω yükte 3 A kalır. Dört çalışan kolun her biri 0,75 A, üç çalışan kolun her biri 1 A taşır. Açık kolun akımı sıfırdır. Özdeş küçük iç dirençlerin gerilim düşümü ihmal edildi. 1,5 Ah için ideal süre dört pilde 2 saat, başlangıçta bir kol açıkken 1,5 saat. Kaynaktaki yükseltgenme açıklaması, deşarjda anotta elektron verilmesiyle karşılaştırılarak düzeltildi. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=119) · [OpenStax pil türleri](https://openstax.org/books/chemistry-2e/pages/17-5-batteries-and-fuel-cells)

## Genleşme ve mıknatıslarda çözüm çizimleri

MEBİ fiziksel 85, basılı 83’teki ilk boy ve uzama ayrımı, mevcut 2,5 m çubuk örneğinin son adımına bağlandı. Gerçek uzama 2 mm ve son boy 2,502 m. Şemada uzunluk farkı büyütülerek işaretlenir. Fiziksel 127, basılı 125’teki iki ayrı cisme etkiyen eşit ve zıt kuvvetler, mevcut X ve Y mıknatıs örneğindeki S–S kutuplarıyla çizildi. İki örnek de kendi çözüm adımında ders ve Kopya Kağıdı’nda açılır. [Genleşme sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=85) · [Mıknatıslar sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=127)

## Elektrik enerjisi, güç ve süre

MEBİ fiziksel 120–121, basılı 118–119. sayfalardaki yük, gerilim, enerji ve güç bağıntıları ideal 12 V kaynak, 3 ve 6 Ω sabit dirençler ve 1–6 saniye ile yeniden çizildi. Akım ve elektron yönleri ayrı gösterilir. P = VI, E = VIt = I²Rt ve q = It aynı veriden hesaplanır. Enerji–zaman eğiminin birimi J/s, yani watt. Dört saniye ve 6 Ω için çözümlü örnek 8 C, 96 J ve 24 W verir. Ders ve Kopya Kağıdı aynı etkileşimi ve çözüm çizimini açar. [MEBİ elektrik enerjisi](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=120) · [MEBİ güç](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=121)

## Elektrikli aletlerde tüketim tablosu

MEBİ fiziksel 122, basılı 120. sayfadaki yedi elektrikli aletin güç, çalışma süresi ve enerji değerleri seçilebilir tablo ve bağlı grafiğe aktarıldı. Buzdolabı 0,3 kW × 24 saat = 7,2 kWh, fırın 2 kW × 1 saat = 2 kWh. Süre payı sıfır olunca alan sıfır olur. Aynı ölçekli iki ayrı çözüm çizimi alanları karşılaştırır. Bunlar sabit güç varsayımıyla alıştırma değerleridir. Alt yarıdaki lamba devreleri ayrı iş. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=122)

## Özdeş lambalarda bağlantı ve parlaklık

MEBİ fiziksel 122, basılı 120. sayfanın üç devresi ve Şekil I–II tablosu, 6 Ω özdeş lamba ve ideal kaynağın açıkça belirtildiği modelde yeniden çizildi. K ve L paralel, M seri ise birleşen akım M’den geçer ve M her paralel lambanın dört katı güç harcar. Şekil I’de K, L, M aynı gerilimi alır. Şekil II’de K tam gerilimde kalır, L ve M gerilimi paylaşır. 18 V örneğinde K 54 W, L ve M 13,5 W. Öğrenci kaynak değerini değiştirebilir. Bu oransal karşılaştırma özdeş ve sabit direnç modeli içindir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=122)

## Elektrik tehlikeleri ve koruma

MEBİ fiziksel 123, basılı 121. sayfadaki dört açıklayıcı görselin işlevi çarpılma akım yolu, aşırı ısınma, koruma iletkeni ve koruma cihazı şemalarıyla karşılandı. Kablo ısısı sabit dirençte I²R ile karşılaştırılır. Sigorta aşırı akıma, kaçak akım koruması giden ve dönen akım farkına tepki verir. Topraklama arıza akımı için koruyucu yol sağlar ve tasarlanan kesme düzenine yardım eder. Arıza şemaları tesisat kurma işlemi içermez. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=123) · [HSE kaçak akım koruması](https://www.hse.gov.uk/electricity/faq.htm#q10)

## Magnetit, kalıcı mıknatıs ve akımlı bobin

MEBİ fiziksel 124, basılı 122. sayfanın üst üç görseli doğal mıknatıs taşı, yapay kalıcı mıknatıs ve elektromıknatıs ayrımını öğretir. Aynı fotoğrafı taşımadan Rob Lavinsky / iRocks.com’un lisanslı özgün magnetit fotoğrafı ve çizimlerle karşılandı. Çubuk, U ve disk şekilleri, akım ters dönünce kutupları değişen demir çekirdekli ideal bobinden ayrılır. Alt bölgedeki çubuk alanı ve pusula modeli mevcut, U mıknatısın alanı ayrıca işlenecek. Bir fotoğraf mıknatıslanma derecesini veya çekme kuvvetini ölçmez. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=124) · [Fotoğraf ve yazar](https://commons.wikimedia.org/w/index.php?title=File:Magnetite-118736.jpg&oldid=1032752401) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

## U mıknatıs ve manyetik sapma

MEBİ fiziksel 124–125, basılı 122–123’teki U mıknatıs ve asılı çubuk karşılaştırıldı. U aralığının orta düzlemindeki alan oku iki ideal kutuptan türetilir. Aynı uzaklıkta kutupları çevirmek yönü ters çevirir, büyüklüğü korur. Şemada U çekirdeğindeki dönüş oku da gösterilir. Asılı mıknatısta N ucu yerel yatay B’ye bakar. Coğrafi kuzeye göre örnek sapma −30° ile +30° arasında değişir. Cam ve kartonda tozun farklı toplanması tek başına B’nin değişimini göstermez. Yüzey ve ölçüm koşulları ayrıca denetlenmelidir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=125)

## Karşılıklı kutupların ve çekilmenin soru şekilleri

MEBİ fiziksel 126, basılı 124. sayfadaki N–N düzeni ve her iki kutba çekilen asılı cisim, mevcut iki özgün sorunun verilenlerine bağlandı. Kök N uçlarını veya X cisminin iki gözlemini gösterir. İpucu verilenleri ayırır. İtme okları ve indüklenmiş kutup modeli yalnız ilgili çözüm adımında açılır. İki sorunun metni, cevap anahtarı ve seçeneği yerinde kalır. Demir tozu karşılaştırması ve ok işaretlenmeyen K/L çıkarımı ayrı öğelerdir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=126)

## Alan çizgisinde yön ve pusula soruları

MEBİ fiziksel 125, basılı 123. sayfadaki dış/iç alan yolu ve teğet pusula çizimi mevcut iki özgün karta bağlandı. Kökün dış yayı yönsüz. Yönler ve dönüş oku çözüm basamaklarında gösterilir. Diğer kökte verilen sağa B oku bulunur. Pusula iğnesi, önceki yardım adımları açıldıktan sonra görünür. Kaynak sayfası ve soru kimlikleri farklı, özgün kartın cevabı ve geçmişi korunur. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=125)

## Karşılıklı kutuplarda toplam alan

MEBİ fiziksel 126, basılı 124. sayfada yönsüz K/L çizgileri ve N/N, S/S, N/S düzenleri görülür. Her iki çubuk için iki ideal kutup katkısı toplanır. Ortadaki P’de simetri nedeniyle toplam B sıfır olabilir. Kuvvet okları iki ayrı mıknatıs üzerindedir ve aynı noktada toplanıp yok olmaz. Demir tozu görseli için yönsüz örüntü gösterilir, oklar belirlenmiş kutup durumunda eklenir. Model öğrenciye ölçülmemiş mutlak değer vermez. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=126)

## Akımlı tel sorularında yön, birim ve oran

MEBİ fiziksel 128, basılı 126. sayfadaki düz tel kesiti, dolanımın teğeti, I ve r ile değişim mevcut üç özgün karta bağlandı. q6’da dışarı akım noktayla verilir, saat yönünün tersi ve P’de yukarı teğet ayrı adımlarda. q7’de kesit akım yönü varsaymaz. 6 A, 3 cm, 0,03 m, 4 × 10⁻⁵ T ve 40 μT dönüşümü adım adım. q8 aynı ölçekli I ve 2I, r ve r/2 çizimleri ile her çarpanı ayrı gösterir. Kaynak MEBİ, kartlar özgün öğretim sorularıdır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=128)

## Uzun bobinde sarım yoğunluğu

MEBİ fiziksel 129, basılı 127. sayfanın altındaki uzun bobinde eksen boyunca yaklaşık düzgün alan, 250 veya 500 sarım, 0,20 veya 0,40 m ve 0–3 A hava çekirdekli modelle karşılaştırılır. Aynı yoğunluk 1.250 sarım/m ve 2 A için yaklaşık 3,14 mT. Ders, ayrı Kopya Kağıdı, mevcut soru kökü ve adımları bağlandı. AYT’nin önceki grafiğiyle aynı formül kullanılır. Sayfa üstündeki sağlık iddiaları bağımsız kanıtla karşılaştırılacak. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=129) · [OpenStax uzun bobin](https://openstax.org/books/university-physics-volume-2/pages/12-6-solenoids-and-toroids)

## İletim hattı, trafo ve alan kanıtı

MEBİ fiziksel 129, basılı 127. sayfanın üst iki fotoğrafının rolü, incelenen iki ayrı CC0 1.0 kaynak fotoğrafla karşılandı. Öğrenci taşıyıcı direk ile trafo merkezindeki farklı parçaları inceleyebilir. Fotoğraf ölçüm noktası ya da maruziyet değeri vermez. Kaynak metindeki beyin tümörü ve bağışıklık sistemi hakkındaki geniş genellemeler doğrulanmış neden olarak taşınmadı. Düşük frekanslı manyetik alan üzerine bazı nüfus çalışmalarındaki çocukluk çağı lösemisi ilişkisi, kanıtlanmış nedensellikten ayrıldı. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=129) · [WHO](https://www.who.int/news-room/questions-and-answers/item/radiation-electromagnetic-fields) · [ARPANSA](https://www.arpansa.gov.au/understanding-radiation/radiation-sources/more-radiation-sources/electricity) · [IARC araştırma özeti](https://www.iarc.who.int/reference/exposure-to-extremely-low-frequency-magnetic-fields-and-the-risk-of-childhood-cancer-update-of-the-epidemiological-evidence/) · [İletim hattı fotoğrafı](https://commons.wikimedia.org/w/index.php?title=File:Electric_transmission_power_tower.jpg&oldid=1227292171) · [Trafo fotoğrafı](https://commons.wikimedia.org/w/index.php?title=File:Transformer_at_substation.jpg&oldid=957454383)

## Elektromıknatıs uygulamaları

MEBİ fiziksel 130, basılı 128. sayfanın üstündeki altı düzenek, ders ve ayrı Kopya Kağıdı'nda giriş–çıkış tablosu ile özgün çalışma şemalarına bağlandı. Fotoğraftaki dijital ölçü aletinin iç yapısı bilinmediği için ölçmeye ayrı bir hareketli bobinli ibre örneği verildi. Maglev'in seçili elektromanyetik askı örneği denetlenen çekim modelidir. Zilde seri kontak, bobin akımı ve kol birlikte değişir. Hoparlör ve dinamik mikrofonun aktarım yönleri değiştirilebilir. Fiziksel 130'un altındaki Dünya alanı ayrı kaynak maddesidir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=130) · [OpenStax ölçü aleti ve motor](https://openstax.org/books/college-physics-2e/pages/22-8-torque-on-a-current-loop-motors-and-meters) · [OpenStax jeneratör](https://openstax.org/books/college-physics-2e/pages/23-5-electric-generators) · [ABD Enerji Bakanlığı Maglev](https://www.energy.gov/articles/how-maglev-works) · [CERN hızlandırıcı](https://home.cern/science/accelerators/how-accelerator-works)

## Dünya alanı ve kutup ışıkları

MEBİ fiziksel 130 alt ve 131 üst, basılı 128–129. sayfalardaki Dünya alanı, güneş rüzgârı, atmosfer ve kutup ışığı görselleri ders ve ayrı Kopya Kağıdı'nda işlendi. Katı iç çekirdek ile iletken sıvı dış çekirdek şemada ayrıldı. Gündüz ve gece manyetosfer geometrisi, atmosferin ışık yayması ve ozonun morötesi ışığı soğurması için farklı çizimler kullanıldı. 4 Ocak 2025, ISS072-E-451060 gerçek aurora fotoğrafının 960 px eğitim kopyası yerel pakette. Hayvan yön bulma örnekleri ve pusula düzeltmesi ayrı sırada. [MEBİ 130](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=130) · [MEBİ 131](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=131) · [NASA çekirdek](https://science.nasa.gov/earth/facts/) · [NASA manyetosfer](https://science.nasa.gov/science-research/planetary-science/earths-magnetosphere/) · [NOAA aurora](https://www.spaceweather.gov/phenomena/aurora) · [NASA ozon](https://science.nasa.gov/earth/earth-observatory/ozone/) · [NASA fotoğrafı](https://images.nasa.gov/details/iss072e451060)

## Pusulada yerel sapma ve doğu

MEBİ fiziksel 131, basılı 129. sayfanın altındaki pusula görselinin yön bulma işlevi, iğne/kapsül/harita doğrultuları olan etkileşimle karşılandı. Yerel manyetik sapma, her konum ve zaman için tek bir eksen farkı varsayımından ayrıldı. 12° doğu sapmasında kapsüldeki 90° haritada 102°'ye, haritadaki coğrafi doğu pusulada 78°'ye karşılık gelir. Var olan 10. özgün kutup sorusuna nötr kök, ipucu ve üç çözüm görseli bağlandı. Sayfanın hayvan davranışı örnekleri ayrı kaynak paketi. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=131) · [NOAA yerel sapma tanımı](https://www.ngdc.noaa.gov/geomag/declination.shtml) · [World Magnetic Model](https://www.ncei.noaa.gov/products/world-magnetic-model)

## Hayvanlarda yön bulma kanıtları

MEBİ fiziksel 131, basılı 129. sayfanın tür tanıtan altı fotoğrafı, özgün ve lisanslı gözlem fotoğraflarıyla karşılandı. Kızılgerdan, iribaş deniz kaplumbağası, bal arısı, kral kelebeği, kaya güvercini ve ak leylek ayrı tür adıyla, fotoğraf sahibine ve lisansına bağlantıyla açılır. Ders ve ayrı Kopya Kağıdı'nda fotoğraf, GPS rota kaydı ve kontrol edilen alan koşulu farklı kanıt türleri olarak incelenir. Ak leylek rotası çalışmasından manyetik algı sonucu çıkarılmaz. Dikenli ıstakoz ve Alp semenderi ayrı deneylerle desteklendi. Kar kazı için kaynak listesi deney yöntemi veya sonuç vermiyor. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=131) · [Kızılgerdan](https://europepmc.org/article/MED/22933375) · [Kaplumbağa](https://europepmc.org/article/MED/39939776) · [Bal arısı](https://europepmc.org/article/MED/2665751) · [Kral kelebeği](https://europepmc.org/article/MED/24960099) · [Güvercin](https://europepmc.org/article/MED/24039812) · [Leylek](https://europepmc.org/article/MED/35725653) · [Istakoz](https://europepmc.org/article/MED/12511953) · [Alp semenderi](https://europepmc.org/article/MED/34114002)

## Ayak temas alanı ve basınç

MEBİ fiziksel 132, basılı 130. sayfanın tek ve çift ayak çizimi, toplam yükü koruyan etkileşimli modelle karşılandı. Bir taban 120 cm² ve ağırlık 600 N iken iki ayakta 25.000 Pa, tek ayakta 50.000 Pa. Ördek ile tavuğun temas biçimleri için gerçek örnek fotoğraflar kredi ve lisansıyla çevrimdışı açılır. Görüntüden eşit ağırlık veya kalibre edilmiş iz derinliği çıkarılmaz. Aynı sayfadaki tuğla yerleşimi, daha önce denetlenen tuğla ve temas alanı modelinde kalır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=132) · [Ördek fotoğrafı](https://commons.wikimedia.org/w/index.php?title=File:Anas_platyrhynchos_male_female_quadrat.jpg&oldid=1163590537) · [Tavuk fotoğrafı](https://commons.wikimedia.org/w/index.php?title=File:Chicken_foot.jpg&oldid=855994465)

## Desteğin genişliği, kar ayakkabısı ve basınç

MEBİ fiziksel 133, basılı 131. sayfanın çivi ve ekmek bıçağındaki küçük temas, geniş kar ayakkabısı, kamyon tekeri ve palet örnekleri özgün ölçü şemaları ve lisanslı fotoğraflarla işlendi. Kar ayakkabısı modelinde aynı 500 N, 0,025 ve 0,1 m² alanda 20.000 ve 5.000 Pa. Araç örneğinde 10.000 N yük, 0,20 ve 0,50 m² alanda 50.000 ve 20.000 Pa. Model verilen koşullar için ortalama basınç hesaplar. Kumdaki tuğla karşılaştırması önceki temas çizimine bağlandı. Araç fotoğrafındaki boyutlardan gerçek basınç ölçümü çıkarılmadı. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=133) · [Kar ayakkabısı](https://commons.wikimedia.org/w/index.php?title=File:Atlas_snowshoes.jpg&oldid=806683779) · [Yük kamyonu](https://commons.wikimedia.org/w/index.php?title=File:Liebherr_t282_1.jpg&oldid=1084555762) · [Paletli kar aracı](https://commons.wikimedia.org/w/index.php?title=File:LMC1500.jpg&oldid=1145795623)

## Taban desteği, içi boş silindir ve yükseklik

MEBİ fiziksel 134, basılı 132. sayfada L tuğlası üç duruştayken K'nin tabanı aynı kalır. Eğik durum için yükü K'ye aktaran küçük bir dayanak çizildi. Toplam 60 N ve 0,02 m² her durumda 3.000 Pa. Düşey kesitte çıkarılan çekirdek ile kalan halka, aynı malzeme ve yükseklikle aynı ortalama basıncı yapar. Halka yalnız kendi halka biçimli tabanından destek alır. Aynı malzemede sağ prizmanın yüksekliği 0,25 m'den 0,50 m'ye çıkınca 6.000 Pa iki katına çıkar. Ders, Kopya Kağıdı ve çözümlü örnekte görsel karşılıkları var. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=134)

## Sıvının K, L ve M noktalarındaki basıncı

MEBİ fiziksel 135, basılı 133. sayfadaki üç derinlik, aynı yüzey referansıyla çizildi. Su için 0,20, 0,50 ve 0,80 m'de 2, 5 ve 8 kPa hesaplanır. Yana ve aşağı bakan oklar, 0,01 m²'lik küçük yüzeylere dik kuvveti temsil eder. Nokta basıncı yönlü bir büyüklük diye sunulmaz. İkinci model aynı derinlikte karşılıklı eş alanlara eşit büyüklükte zıt kuvveti gösterir. Aynı derinlikte üç farklı kap ve dolarken basınç grafiği mevcut ayrı modellerde sürer. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=135)

## Dört yüzeye ve araba pistonuna basınç iletimi

MEBİ fiziksel 136, basılı 134. sayfada yandaki piston K, L, M ve N'ye aynı ΔP artışını verir. Yükün doğrultusu çizilir ve basınç artışları ayrı etiketlenir. İkinci sahnede 10.000 N araba ağırlığı, 0,20 m² pistonla 50 kPa ekler. Su katkıları piston seviyesinden hesaplanınca duvarda 4 kPa ve tabanda 6 kPa, araba ile 54 ve 56 kPa olur. Ölçüler özgün örneğe ait. Araba çizimi çözümün ilgili adımında doğrudan açılır. Aynı sayfadaki üç dolum grafiği, h ve P eksenlerini aynı veriyle gösteren mevcut kap modelinde kalır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=136)

## M musluğu ile bağlanan pistonlar

MEBİ fiziksel 137, basılı 135. sayfanın iki farklı alanlı piston ve M musluğu, üç adımlı çizime bağlandı. Kolların başlangıç yükleri 150 ve 1200 N olduğunda eş seviyedeki iki taban basıncı 23 kPa. Sol yük 200 N olursa açılışta 28 ve 23 kPa görülen kollarda su ilk anda sağa gider. İdeal son denge aynı taban basıncı ve hacim korunumu ile hesaplanır. Piston alanları ve yükler özgün örnek değerleri. Aynı sayfanın 2h K katmanlı mevcut modeli korunur. Makine uygulamaları sıradaki görsel kapsamdır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=137)

## Şırınga ve disk fren

MEBİ fiziksel 137, basılı 135. sayfanın şırınga ve disk fren çizimleri kursun dersine, Kopya Kağıdı’na ve frenin kuvvet hesabına bağlandı. Açık uçta pistonun süpürdüğü hacim ile çıkan sıvı eşit. Kapalı fren hattında 200 N, 4 cm² ana pistonda 500 kPa artış oluşturur. İki 25 cm² pistonun her biri diske dik 1250 N aktarır. Tekerleği yavaşlatan sürtünme disk yüzeyine paraleldir. Ölçüler örnek modelindir. Kaldırma ve damper görselleri sıradaki kapsamdır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=137)

## Dört hidrolik makinenin hareketi

MEBİ fiziksel 137, basılı 135. sayfadaki araç lifti, makaslı platform, forklift ve damper, özgün mekanizma çizimleriyle işlendi. Makas kolu sabit uzunlukta kalır. Açısı 30°'den 60°'ye çıkınca tek katta 1 m'den yaklaşık 1,73 m'ye yükselir. Forkliftin yükü kılavuz boyunca kalkar. Damper arka mafsalının çevresinde döner ve piston uzunluğu bağlantı noktalarından hesaplanır. Çizim ölçüleri sadeleştirilmiş modelindir. Fotoğraflardan makine ölçüsü veya kapasitesi çıkarılmadı. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=137)

## Aynı kapta dönen sağ duvar

MEBİ fiziksel 138, basılı 136. sayfadaki K tabanı ve L yan yüzeyi, tek mafsallı kaptaki üç konum olarak yeniden çizildi. Taban alanı 4 m², sıvı 6 m³ ve suyun ağırlığı 60 kN sabit. Dik, dışa ve içe konumların taban kuvveti sırasıyla 60, yaklaşık 51,66 ve 80 kN. Sağ duvarın gerçek uzunluğu ve su hacmi konumlar arasında korunur. Aynı sayfadaki 2S, S ve 3S kuvvetleri mevcut yüzey çiziminde kalır. Basınca ait özgün taban sorusunun verilenleri ve çözümü korunur. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=138)

## Dış basınç ve yükselen esnek balon

MEBİ fiziksel 139, basılı 137. sayfanın esnek balon gözlemi, 760 ve 650 mmHg örnek ölçümlerine bağlanan iki aşamalı bir çizimle açıklandı. Gaz miktarı ve sıcaklık sabit, zarın ek basıncı ihmal edilen küresel modelde 3 L yaklaşık 3,51 L olur. Çap, hacim oranının küp köküyle değişir. Başka hava koşullarına sabit yükseklik-basınç değeri atanmaz. Hava tanecikleri ile Torriçelli sütunları ayrı modellerde kalır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=139)

## Sıvı su, buhar ve kuru hava

MEBİ fiziksel 140, basılı 138. sayfanın üstündeki sıvı ve su buharlı kap, iki durumlu ölçümle ders ve Kopya Kağıdı’na bağlandı. MEBİ TYT Kimya fiziksel 50, basılı 48. sayfadan aktarılan 25 ve 50 °C su buharı tablosu kullanıldı. Hava bulunan durumda üst boşluğun hacmi ve kuru hava miktarı modelde sabit. 50 °C'de 12,33 kPa su buharı ve 86,71 kPa kuru hava yaklaşık 99,04 kPa toplam verir. Kuru hava başlangıç basıncı özgün örnek değeridir. Üç rijit gaz deneyi mevcut bölümlerinde kalır. [MEBİ Fizik sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=140)

## Isıtma ve gaz ekleme yolu

MEBİ fiziksel 141, basılı 139. sayfanın ısıtılan ya da musluktan gaz eklenen serbest piston çizimi ayrı girişleri gösterecek biçimde genişletildi. Isı alırken gaz miktarı aynı kalır. Gaz eklenirken M açılır, ekleme tamamlanınca kapatılır. Dış hava ve piston yükü iki son dengede de aynıysa toplam basınç aynı, hacim daha büyük. Yük ve atmosfer değişiklikleri ile X–Y zar ve esnek balonun denge modelleri aynı sayfaya bağlı mevcut örneklerde kalır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=141)

## Altimetre ve derinlik göstergesinin okuduğu basınç

MEBİ fiziksel 142, basılı 140. sayfanın üç araç fotoğrafına karşılık olarak kamu malı uçak altimetresi ve dalış derinlik göstergesiyle CC BY-SA 3.0 bilek altimetresi kullanıldı. Aynı bölümde su derinliği ayarlanır. 12 m örneğinde 120 kPa su katkısı ve 100 kPa yüzey basıncıyla toplam 220 kPa okunur. Havada kaynak rakım/basınç değerleri örnek olarak kalır. Manometrenin açık ve vakumlu kolu mevcut karşılaştırmada işlenir. Dalış görselindeki rakamlar model girdisi değildir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=142) · [Uçak altimetresi](https://commons.wikimedia.org/w/index.php?title=File:Aircraft_altimeter.JPG&oldid=1051600068) · [Bilek altimetresi](https://commons.wikimedia.org/w/index.php?title=File:748px-Suunto-hoogtemeter.jpg&oldid=1258092115) · [Derinlik göstergesi](https://commons.wikimedia.org/w/index.php?title=File:Depth_gauge.jpg&oldid=1201322572)

## Ek basınç ve buzun erime eşiği

MEBİ fiziksel 143, basılı 141. sayfanın dağ karı ve kar izi gözlemleri, lisanslı iki gerçek fotoğrafla işlendi. Küçük basınç farkı için saf buz ve sıvı su dengesi ile karın gözlenen durumu ayrı incelenir. IAPWS R14-08 denklem 1 çevresinde 50 kPa ek basınç yaklaşık 0,0037 °C düşüş verir. Basınç kaydırıcısı aynı hesabı grafiğe uygular. Düdüklü tencere ve kaynama koşulları ilgili mevcut çizimde yer alır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=143) · [IAPWS erime bağıntısı](https://iapws.org/relguide/MeltSub.html) · [Matterhorn](https://commons.wikimedia.org/w/index.php?title=File:Peak_of_Matterhorn.jpg&oldid=1209450041) · [Kar izi](https://commons.wikimedia.org/w/index.php?title=File:Hiking_boots_and_foot_print_in_fresh_snow.jpeg&oldid=1095883892)

## Yelken ve çatı gözlemleri

MEBİ fiziksel 148, basılı 146. sayfanın yelken ve çatı fotoğrafları, aynı gözlem işlevini taşıyan iki lisanslı fotoğrafla ders ve Kopya Kağıdı’nda işlendi. Yelkenlinin yana yatışı gözlenebilir. Kuvvet yönleri ve sayısal büyüklükler ayrı model çiziminde incelenir. Floyd Kasırgası sonrası çekilen fotoğraf, çatının açılan kısmını gösterir. Çatının hareketini yorumlarken basınç farkı, ağırlık ve bağlantı dayanımı birlikte ele alınır. Aynı sayfadaki K ve L balonlarının sorusu ve sonuç görselleri kendi kartında kalır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=148) · [Yelkenli](https://commons.wikimedia.org/w/index.php?title=File:Heeling_sailboat.jpg&oldid=1295774783) · [Çatı](https://commons.wikimedia.org/w/index.php?title=File:FEMA_-_24_-_Photograph_by_Dave_Saville_taken_on_10-12-1999_in_North_Carolina.jpg&oldid=1107763071)

## Açık kanal ve havanın ilk hareketi

MEBİ fiziksel 148, basılı 146. sayfadaki aspiratör açıklaması, iki statik basınç değeri ve ilk hareketi gösteren açık kanal çizimine bağlandı. Aynı yükseklikte, hava başlangıçta durgunsa 100.000 Pa oda ve 99.990 Pa kanal ilk hareketi odayı terk edecek yönde başlatır. Basınçlar eşitken modelde ok yok. Gerçek aspiratörde fanın verdiği enerji ve kanalın kayıpları da etkili. Sayılar model örneği. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=148)

## Gitar telinin titreşimi

MEBİ fiziksel 149, basılı 147. sayfanın gitar teli fotoğrafı, Nataev’in CC BY-SA 4.0 lisanslı çalma anı fotoğrafıyla karşılandı. Fotoğraf tele dokunulan yer ve perdeyi gösterir. Titreşimin yönü ve yarım periyottaki konumu, mevcut cetvel–tel–sarkaç çizimiyle ayrı incelenir. Anlatım ve Kopya Kağıdı aynı fotoğrafı ve kaynak atfını açar. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=149) · [Gitar fotoğrafı](https://commons.wikimedia.org/w/index.php?title=File:Close_up_of_an_acoustic_guitar_being_played.jpg&oldid=1304294315)

## Mikrodalga fırının gerçek görünümü

MEBİ fiziksel 151, basılı 149. sayfadaki fırın gözlemi MichalPL’nin CC BY-SA 4.0 lisanslı fotoğrafıyla işlendi. Kapıdaki ağ ve iç boşluk fotoğraftan okunur. Kaynak, iç duvar ve yiyecekte enerji aktarımı mevcut üç aşamalı kesitte incelenir. Aynı sayfadaki yan ayna gözlemi mevcut Jake Weirick fotoğrafı ve normalle açı çözümüyle karşılandı. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=151) · [Fırın fotoğrafı](https://commons.wikimedia.org/w/index.php?title=File:Open_microwave_oven.jpg&oldid=1307849751)

## Yansıyan atmada K ve L işaretleri

MEBİ fiziksel 155, basılı 153. sayfadaki iki yansıma çiziminde, K ve L’nin sıra ve düşey hareket ilişkileri uygulamaya bağlandı. Gelen tepede K sağdaki ön yamaçta yukarı, L soldaki arka yamaçta aşağı hareket eder. Yansıyan çukurda K solda aşağı, L sağda yukarı. Serbest uçta K solda yukarı, L sağda aşağı. Yayın her parçası kendi yatay konumunda düşey titreşir. Uçtaki üst üste binme, mevcut orta adımda hesaplanır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=155)

## Parabolik engelde ortak odak

MEBİ fiziksel 160, basılı 158. sayfanın parabolik engel notu, ideal yansıma yasasıyla incelendi. Su derinliği sabit, gelen yollar simetri eksenine paralel. Parabolde yansıyan yollar ortak F odağına yönelir. Örnek geometride 5 + 2 ve 4,5 + 2,5 cm yolları aynı süratle aynı anda odağa varır. Oklar yüzeyin normalinden hesaplanır. Kıyı örneği ve dairesel engeller mevcut ayrı bölümlerindedir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=160) · [OpenStax parabolün yansıtma özelliği](https://openstax.org/books/precalculus-2e/pages/10-3-the-parabola)

## Eş sürede pes ve tiz ses

MEBİ fiziksel 164, basılı 162. sayfadaki aslan ve kanarya örnekleri lisanslı gerçek fotoğraflarla işlendi. İki genliği eşit ve zaman ölçeği 20 ms olan grafik, 200 ve 400 Hz örneklerinde 4 ve 8 tam titreşim gösterir. Frekans değiştirilince periyot aynı hesapla güncellenir. Sayısal frekanslar özgün model değerleridir. Şişe ve tel modelleri kendi bölümlerindedir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=164) · [Aslan](https://commons.wikimedia.org/w/index.php?title=File:Male_Lion.jpg&oldid=1175398789) · [Kanarya](https://commons.wikimedia.org/w/index.php?title=File:A_yellow_domestic_canary_on_a_stick.jpg&oldid=779149706)

## Desibel cetvelinde akustik şiddet

MEBİ fiziksel 165, basılı 163. sayfadaki cetvel 0–140 dB aralığında 15 işareti gösterir. Ders ve Kopya Kağıdı aynı değerleri kullanır. Bir işaret seçildiğinde yaklaşık çevre örneği, W/m² birimindeki şiddet ve referansa oran görünür. Örnek düzeyleri uzaklık ve ölçüm koşulları etkiler. Çözümlü 50–70 dB örneği iki 10 dB adımı ve 100 kat şiddet farkını aynı ölçekte gösterir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=165)

## Tacoma burulması ve salon yansıması

MEBİ fiziksel 166, basılı 164. sayfanın köprü ve iç mekân görselleri arşiv kareleri ve lisanslı Selimiye Camii fotoğrafıyla işlendi. Köprü tabliyesinin burulması, verilen dış frekansla sürülen diyapazon deneyinden ayrı incelenir. WSDOT burulma kararsızlığını başlıca açıklama olarak verir. Düz duvarlı akustik örneği doğrudan ve bir kez yansıyan yolları aynı geometriyle hesaplar. Örnek mesafeler Selimiye Camii ölçümü değildir. Sonar ve ultrason kendi mevcut bölümlerinde açılır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=166) · [WSDOT incelemesi](https://apps.wsdot.wa.gov/TNBhistory/bridges-failure.htm) · [Selimiye fotoğrafı](https://commons.wikimedia.org/w/index.php?title=File:Interior_of_dome,_Selimiye_Mosque,_Edirne_-_Tarik_Kaan_Muslu.jpg&oldid=1221141315)

## Bir deprem, üç yerel şiddet

MEBİ fiziksel 167, basılı 165. sayfadaki odak, dış merkez, büyüklük ve şiddet ayrımı işlendi. Kaynağın rolündeki kesit mevcut fay ve istasyon çiziminde görülür. Yerel şiddet için USGS’nin 14 Nisan 2023 PAGER şehir tahminlerinden Adana VI, Gaziantep VII ve Antakya IX sınıfları karşılaştırılır. Kaynak, 6 Şubat 04.17 TSİ Pazarcık depremi için USGS Mw 7,8 olarak sabit kalır. Sınıflar yaklaşık yerel tahminlerdir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=167) · [USGS olay kaydı](https://earthquake.usgs.gov/earthquakes/eventpage/us6000jllz) · [PAGER şehir verisi](https://earthquake.usgs.gov/product/losspager/us6000jllz/us/1681496036124/json/cities.json)

## Işık akısında birim alanın payını ölç

MEBİ fiziksel 170, basılı 168. sayfadaki küre ve 1 m² parça aynı geometriden çizilir. Yarıçap 1, 2 ve 3 m olduğunda parçanın seçtiği katı açı 1, 1/4 ve 1/9 sr. Her yönde 15 cd örnek kaynağında parçanın akısı sırasıyla 15, 3,75 ve yaklaşık 1,67 lm. Tam küre her durumda 60π lm. Aydınlanma değerleri lüks olarak ayrı okunur. Temsili ışınlar enerji paketlerinin sayımı değildir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=170) · [NIST candela açıklaması](https://www.nist.gov/si-redefinition/candela) · [CIE lümen tanımı](https://cie.co.at/eilvterm/17-21-084)

## Perdeye önden bakınca iki gölge

MEBİ fiziksel 173, basılı 171. sayfanın ikinci şekli altlı üstlü iki kaynağın gölgelerini gösterir. Uygulamadaki mevcut yandan görünüşe aynı modelin önden görünüşü eklendi. 0,6 m yarıçaplı ince opak disk için kaynak düzlemi 3 m, perde 8 m konumunda. Her gölgenin yarıçapı 1,6 m. Kaynaklar 1,92 m ayrıldığında perdedeki daireler tek noktada değiyor. Ortak alana iki kaynak da ulaşmaz. Tek dairenin içinde yalnız öteki kaynak görünür. Ölçüler özgün örnektir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=173)

## Eş boyutlu kaynak ve engelde gölge

MEBİ fiziksel 173, basılı 171. sayfanın son çiziminde ışıklı kaynak ve opak cisim eş büyüklüktedir. Ortak eksendeki disk modeli iç sınırı paralel, dış sınırı açılarak gösterir. Yarıçapları 2 m ve araları 8 m olan iki diskte, perde 4 m’den 10 m’ye taşınınca dış yarıçap 4 m’den 7 m’ye çıkar. Tam gölge 2 m kalır. Sayısal ölçüler özgün örnektir. Kaynağın engelden büyük olduğu sayfa 174’ün koni ucu kendi bölümünde açılır. [MEBİ 173](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=173) · [MEBİ 174](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=174)

## Tek kaynakta perdenin ön görünüşü

MEBİ fiziksel 172, basılı 170. sayfanın noktasal kaynak ve disk çiziminde gölge perdeye önden bakıldığında dairedir. Mevcut sınır ışınları ile önden koyu daire aynı benzerlik oranını kullanır. Çözümlü örnekte kaynak–disk 30 cm, disk–perde 60 cm, disk çapı 10 cm. Kaynak–perde 90 cm ve gölge çapı 30 cm. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=172)

### Küresel aynaların günlük kullanımı

MEBİ fiziksel 184, basılı 182. sayfadaki el aynası ve diş aynası özgün çizimlerle ele alındı. Araç yan aynası için aynı olguyu gösteren CC0 fotoğraf yeniden kullanıldı. Karşılaştırmadaki çukur ve tümsek aynalar 10 cm odak büyüklüğüyle modelleniyor. Model aynaları gerçek ürün özelliklerini varsaymadan karşılaştırır. Odak içindeki çukur ayna ile tümsek ayna, görüntüyü aynı ölçekte çizerek boy ve konum farkını gösterir. Çözümlü diş aynası örneğinde 1 cm’lik cisim 2 cm görünür. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=184) · [Fotoğraf](https://commons.wikimedia.org/w/index.php?title=File:Our_Past_is_Behind_Us._%28Unsplash%29.jpg&oldid=914430380) · [Çevrimdışı denetim](../tests/e2e/mirror-uses-roles.spec.ts)

### Periskopta iki kez tam yansıma

MEBİ fiziksel 197, basılı 195. sayfadaki soldaki periskop çiziminde her cam sınırında ışın yeniden izlenir. Cam indisi 1,50, hava indisi 1,00. İki kısa yüze dik giriş ve çıkış, iki hipotenüste 45° tam yansıma hesaplandı. Giriş açıklığındaki farklı konumlarda ışın göze doğru aynı yönde çıkar. Fotoğraf makinesi vizörü ve dürbün/mikroskop çizimleri ayrı kaynak maddeleridir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=197) · [Çevrimdışı test](../tests/e2e/prism-periscope-roles.spec.ts)

### Refleks fotoğraf makinesinde vizör ve çekim

MEBİ fiziksel 197, basılı 195. sayfadaki fotoğraf makinesi kesiti iki aşamada yeniden çizilir. Optik vizörde merkez ışın eğik aynadan ve iki kaplı prizma yüzeyinden döner. Camdaki geliş her kaplı yüzeyde 22,5° olduğu için kaplamanın etkisi periskoptaki 45° tam yansımadan ayrı açıklanır. Çekim konumunda ayna kalkar ve algılayıcı perdesi açılır. Gösterilen ışın, objektifin görüntü oluşturan demetinin merkez ışınıdır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=197) · [Çevrimdışı test](../tests/e2e/prism-camera-roles.spec.ts)

### İki Porro prizmasında dört yön değişimi

MEBİ fiziksel 197, basılı 195. sayfanın altındaki birbirine dik prizma çifti bağımsız iki düzlemde hesaplanır ve ortak bir izdüşümde çizilir. İlk prizmanın çıkışı ikinciye giriş olur. Bir düzlemde yatay bileşen, ona dik düzlemde öbür bileşen ters döner. Dört tam yansımadan sonra ışın, başlangıç yönüne paralel ve onunla aynı yönde ilerler. Giriş ve çıkış çizgileri aynı konumda değildir. Şekil bir Porro bloğunu öğretir. Mikroskop ve yol reflektörü uygulamaları açık kaynak maddeleridir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=197) · [Çevrimdışı test](../tests/e2e/porro-prism-roles.spec.ts)

### Gölge alıştırmalarında verilen ve çözüm çizimleri

MEBİ fiziksel 172–174, basılı 170–172. sayfalardaki nokta kaynağı, iki gölgenin birleşmesi ve gözlemcinin kaynağa bakışı dört mevcut özgün soruda uygulanır. İlk çizim yalnız verilenleri taşır. İlk ipucunda yön veya aralık düzeni gösterilir. Sayısal sonuç ve aydınlanma sınıfı yalnız ilgili çözüm adımında görünür. Eski soru gövdesiyle uyumsuz çizim ve eski çözüme ait olmayan yardım görseli bağlanmaz. [MEBİ sayfaları](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=172) · [Çevrimdışı soru denetimi](../tests/e2e/shadow-question-roles.spec.ts)

### Su dolu bardakta kaşığın görünür ucu

MEBİ fiziksel 187, basılı 185. sayfadaki kaşık örneği Sudzie’nin bardak fotoğrafıyla gözlenir. Wikimedia Commons’un 960 px sürümü CC BY-SA 4.0 ile sunulur. Düz su yüzeyinin ayrı modelinde görünen konum, havaya kırılan ışının geri uzantısından ölçülür. Gerçek derinlik 8 cm. Yüzeye dike yakın bakışta görünen değer yaklaşık 6 cm. Sürgü, su içindeki geliş açısını değiştirir. Fotoğraftaki eğri cam sınırının katkısı ayrı açıklanır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=187) · [Fotoğraf ve lisans](https://commons.wikimedia.org/w/index.php?title=File:Light_refraction_in_glass_with_spoon.jpg&oldid=857013103) · [Çevrimdışı test](../tests/e2e/spoon-refraction-roles.spec.ts)

### Birincil gökkuşağında iki kırılma ve bir yansıma

MEBİ fiziksel 187, basılı 185. sayfadaki gökkuşağı örneği Eric Rolph’un CC BY-SA 2.5 fotoğrafı ve küresel damla modeliyle işlenir. Giriş ve çıkışta Snell bağıntısı, iç sınırda yansıma yasası kullanılır. Kırmızı 1,331 ve mor 1,343 örnek indisleriyle bakış açısı sınırları 42,37° ve 40,65°. Bu açılar Güneş’in tam karşısındaki doğrultudan ölçülür. Fotoğraftaki soluk ikincil yayın iki yansıması ayrı açıklanır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=187) · [Fotoğraf ve lisans](https://commons.wikimedia.org/w/index.php?title=File:Double-alaskan-rainbow.jpg&oldid=1211658109) · [Çevrimdışı test](../tests/e2e/rainbow-ray-roles.spec.ts)

### Sıcak yoldaki serapta ışığın eğri yolu

MEBİ fiziksel 187, basılı 185. sayfadaki serap örneği Yuri Khristich’in CC0 yol fotoğrafıyla gözlenir. Doğrusal indis gradyanlı örnekte `n(y) cos θ` korunur ve gerçek ışının yükseklikleri bu ilişkiden hesaplanır. Işın yolun 0,25 m üstünde döner. Gözden çizilen düz kesikli uzantı yol düzeyine iner. Yükseklik ölçeği okunurluk için büyütülür. Uzaklıklar bu modelin örnek değerleridir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=187) · [Fotoğraf](https://commons.wikimedia.org/w/index.php?title=File:Mirage_over_a_hot_road.jpg&oldid=1166620646) · [Çevrimdışı test](../tests/e2e/road-mirage-roles.spec.ts)

### Dört yüzeyin döndürdüğü renk kanalları

MEBİ fiziksel 198, basılı 196. sayfanın üstündeki beyaz ve siyah yüzey, yaprak ve elma örnekleri aynı üç kanallı güç modeline bağlanır. Yüzde ve güç değerleri öğretim için seçilmiştir. Yüzeyin geri verdiği pay kanal bazında çarpılır. Yaprak ve elma örnekleri için biyoloji dersindeki iki lisanslı fotoğraf yeniden kullanılır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=198) · [Yaprak, UdenVH, CC BY-SA 3.0](https://commons.wikimedia.org/wiki/File:Vitis_vinifera_Rondo_leaf.jpg) · [Elma, Chen ve arkadaşları, CC BY 4.0](https://link.springer.com/article/10.1186/s12870-019-2018-1/figures/1) · [Çevrimdışı test](../tests/e2e/material-color-roles.spec.ts)

### Köşe prizmasında ışığın dönüşü

MEBİ fiziksel 197, basılı 195. sayfada anlatılan bisiklet ve yol reflektörlerine karşılık üç dik yüzlü özgün köşe prizması modeli. Giriş yüzü `x + y + z = 1`. Örnek cam indisi 1,50. İçeride her bacağın geliş açısı 54,7°, sınır açısı 41,8°. Üç yüzün her biri yalnız kendi normalindeki yön bileşenini çevirir. Çizim, birim köşenin düzleme izdüşümüdür. Aynı model ders, Kopya Kağıdı ve çözümde çalışır. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=197) · [Geometri denetimi](../tests/corner-reflector.test.ts) · [Çevrimdışı test](../tests/e2e/corner-reflector-roles.spec.ts)

### İki gözlü mikroskopta ışık ayırıcı

MEBİ fiziksel 197, basılı 195. sayfadaki mikroskop uygulamasının özgün ışın şeması. FSU optik laboratuvarının iki gözlü başlık açıklamasına göre bir ayırıcı ve yön değiştiren prizma iki kolu besler. Sürgü kayıpsız modelde `Psol = 100 − Psağ` bağıntısını kullanır. Yansıma payı varsayımsal öğretim değeridir. Fotoğraftaki aygıt gerçek bir örnektir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=197) · [FSU optik laboratuvarı](https://micro.magnet.fsu.edu/primer/lightandcolor/prismsandbeamsplitters.html) · [Confidence24, CC BY-SA 4.0](https://commons.wikimedia.org/w/index.php?oldid=1250814001&title=File:Binocular_compound_microscope.jpg) · [Çevrimdışı test](../tests/e2e/binocular-microscope-roles.spec.ts)

### Aynalı teleskobun yan odağı

MEBİ fiziksel 180, basılı 178. sayfadaki çukur ayna uygulamalarından teleskop. İdeal Newton tipi çizimde birincil ayna paraboldür. Örnek iki asal eksene paralel ışının 45° eğimli düz aynada yansıması, ana odağı yandaki gerçek odağa taşır. Müze fotoğrafı 1924 tarihli Newton teleskobu kopyasına aittir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=180) · [Science Museum Group, 1924-209](https://collection.sciencemuseumgroup.org.uk/objects/co56834) · [Fotoğraf, CC BY 4.0](https://commons.wikimedia.org/w/index.php?title=File:Large_1924_0209_0005_.jpg&oldid=869422002) · [Çevrimdışı test](../tests/e2e/reflecting-telescope-roles.spec.ts)

### Tümsek yol aynasında görülen aralık

MEBİ fiziksel 180, basılı 178. sayfanın güvenlik ve kavşak aynası örneği. Düz ve tümsek ayna 2 m genişlikte, göz 4 m ve yol 6 m uzakta. Sınır ışınları yüzey normaliyle eşit geliş ve yansıma açısıyla hesaplanır. Düz aynada 5 m, R = 8 m örneğinde yaklaşık 8,50 m yol görünür. Örnek boyutları ve 3,5 m araç konumu öğretim modeline aittir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=180) · [Fotoğraf, PattayaPatrol, CC BY-SA 4.0](https://commons.wikimedia.org/w/index.php?oldid=1249905226&title=File:DFC_4509_A_convex_traffic_mirror_reflecting_a_quiet_neighborhood_street_under_a_clear_blue_sky.jpg) · [Çevrimdışı test](../tests/e2e/traffic-mirror-roles.spec.ts)

### Dalgalı suda yerel normal

MEBİ fiziksel 176, basılı 174. sayfada deniz yüzeyi ve yansıma birlikte tanıtılır. Aynı gelen ışın yönü, sinüs kesitindeki beş konumda yüzeyin anlık eğimine göre ayrı yansır. Çizimde beş normalin ve ışınların yönü aynı hesapla güncellenir. Kıyı fotoğrafı gerçek bir gözlem örneğidir. [MEBİ sayfası](https://ogm-large-cdn.eba.gov.tr/materyal/Etkilesimlikitap/a9ec5005-1c27-40c1-a956-945e59380bfc/pdf.pdf#page=176) · [NASA, su yüzeyindeki Güneş parıltısı](https://science.nasa.gov/earth/earth-observatory/the-science-of-sunglint-84333/) · [Mingiki, CC0 1.0](https://commons.wikimedia.org/w/index.php?oldid=1094844187&title=File:Sunset_rolling_waves.jpg) · [Çevrimdışı test](../tests/e2e/water-glint-roles.spec.ts)

### İki aynada ışığın kaynağa dönüşü

2023 TYT Fen Bilimleri 7. soru, fiziksel 37 ve basılı 35. sayfa, üç ayrı düzenekte ışının geri dönüşünü karşılaştırır. Fiziksel 42. sayfadaki anahtar kontrol edildi. Özgün optik masa sorusunda aynı beceri iki düzlem aynada tek açıyı bulmak için kullanılır. Kök, yerel normal ipucu ve üç çözüm resmi ayrı görünür. [ÖSYM sorusu](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf#page=37) · [Cevap anahtarı](https://dokuman.osym.gov.tr/pdfdokuman/2023/YKS/TSK/yks_tyt_2023_kitapcik_T23ky.pdf#page=42) · [Çevrimdışı test](../tests/e2e/double-mirror-return-roles.spec.ts)
