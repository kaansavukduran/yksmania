# Anatomy ile ünite geliştirme planı

## 0.1115.30 · Salgı proteininin yolu

- [#80](https://github.com/kaansavukduran/yksmania/pull/80) üzerinde `aaf2316804458af32293d7ec92663638f81a89c0` için [Kesir Terazisi](https://56b52e39.yksmania.pages.dev/#/academy?id=kesir-terazisi) önizlemesi, ardından bağlantı kapalıyken [Türkçe görevinde](https://56b52e39.yksmania.pages.dev/#/academy?id=sahap-gumrugunde-sesin-yeri) iki seçenek ve hücre dersinde DNA denetlendi.
- TYT-BIO-08, `detail-11` üzerinde ikinci atölye. Yıldız aynı salgı proteinini gösterir. Son kaynaşmayı engellemek ilk dört basamağı değiştirmez. Beşinci basamakta yıldız kapalı salgı keseciğinde kalır. [Ders ve kağıt](anatomy/atolyeler.csv) toplamı 134 farklı çalışma konusunda 142 bağlantıya çıktı. Hücre Organelleri dersinde 11 bölüm ve 8 çözümlü örnek var.
- TYT-BIO-09 için `hucre-zarinda-madde-alisverisleri` dersindeki zar kesiti ve ozmoz düzeneğini koru. İki ortam arasında geçebilen ve geçemeyen tanecikleri ayırt ettir. Denge durumunda net akış ile iki yönlü hareketi ayır.
- #78, #79 ve #80 ana dal ve iki üretim onayını bekliyor. PDF revizyonu veya tamamlanma kararı değişmedi.

## 0.1115.29 · Hikâye görevlerinde yardım

- [#78](https://github.com/kaansavukduran/yksmania/pull/78) kaynak kodu `d097bcfbb374553f2564414d83363e381c7134e4`. [#79](https://github.com/kaansavukduran/yksmania/pull/79) kaynak kodu `584443d5fdc641566c3c36dc235d119c87e64237`. [Hücre önizlemesinde](https://3491c36b.yksmania.pages.dev/#/lesson?id=hucre-organelleri&workshop=DNA%E2%80%99y%C4%B1%20hangi%20s%C4%B1n%C4%B1r%20%C3%A7evreliyor%3F) DNA konumu, kesitlerin ayrılması, çevrimdışı ders açılışı ve kağıt doğrulandı.
- Altı görevde özel çizimli veya işlem adımlı yardım var. Bu turda `bodrumun-eksi-kati` ve `kesir-terazisi` eklendi. Diğer 529 görevde ipucu iki seçeneğin farklı sözcüklerini gösterir. Öğrenci çözümü açınca yöntem, seçeneklere özgü gerekçeler ve doğru seçenek sırasıyla görünür. Bu 529 görev için özel çizim kabulü açık.
- [535 görevde](../tests/story-reasoning.test.ts) seçenek sırası ters çevrildiğinde de gerekçe bağı doğrulandı. Yerel denetim, derleme, 14 hedefli birim testi ve 10 tarayıcı akışı geçti. [Üç çevrimdışı örnekte](../tests/e2e/story-reasoning.spec.ts) 320 piksel, klavye, yardım kaydı, seçili şık ve XP kontrol edildi. Bu testler tüm gerekçelerin bağımsız ders denetimi anlamına gelmez.
- Ana dal, Pages ve Cloudflare üretim kabulleri bekliyor. Özel PDF kaydı değişmedi. TYT-BIO-08 için salgı yolunu hücre kesiti ve kağıt üzerinde adım adım göster.

## 0.1115.28 · Hücre kesitleri

- [Önceki adayın](https://github.com/kaansavukduran/yksmania/pull/78) GitHub doğrulaması ve derlemesi geçti. [Önizlemede](https://46bb887c.yksmania.pages.dev/#/academy?id=parantez-isyani) dört işlem, çevrimdışı yeniden açılış ve üçgen alıştırması doğrulandı. Temiz profilde sayfa sayfa okuma açık. Sorulara geçmek için önce “Tümünü gör” seçildi. Önizleme üretimden ayrı.
- TYT-BIO-07, çalışma konusu `detail-11`. [Ders ve kağıt adresleri](anatomy/atolyeler.csv). Bakteri ve tipik hayvan hücresini aynı açıda incele. Ribozom, hücre zarı, DNA ve çekirdek zarını sırayla seç. Ayrıştırılmış görünüm temsilî bir kesit. Ölçek, sayı ve hareket canlı hücre ölçümü sunmuyor.
- İlk denetimde DNA dönüş sırasında çekirdek sınırına taşıyordu. Çizgi yeniden boyutlandırıldı. [Kesit testi](../tests/cell-section.test.ts) iki örnekte 73 açı ve 21 ayrılma kademesini tarıyor. Eski organel tablosunun üzerine yazma hatası düzeltildi. [Önceki içeriğin korunması](../tests/depth212.test.ts) ve [ders akışı](../tests/e2e/cell-section.spec.ts) ayrı kontrol edilir.
- Hücre Organelleri dersinin ilk iki özgün sorusunda amino asit zinciri ve salgı yolu çizimleri. Soru, ipucu ve üç işlem adımı ayrı. Kaynak PDF kapanışı yok. Sonraki hedef TYT-BIO-08.

## 0.1115.27 · Kümeler, alan ve hikâyede yardım

[Alan](https://yksmania.pages.dev/#/lesson?id=alan-donusumleri) ve [kümeler](https://yksmania.pages.dev/#/lesson?id=kumeler) derslerinin soru bölümünde sırasıyla 1–5 ile 5, 6 ve 9. kartlar. Bu adresler ders rotasıdır. Yeni içeriğin canlı kabulü bekliyor.

- Sekiz özgün kartta soru, ipucu ve çözüm adımları ayrı şekillere bağlandı. [Envanter](KONU_KAPSAMI.md) 6.864 kartta 147 soru şekli, 149 soruya özel ipucu şekli ve 131 görsel çözüm gösteriyor. Bunlar PDF aktarım sayıları değildir.
- Alanın ilk ve kümelerin beşinci sorusunda çözümden sonra tepeyi veya ortak eleman sayısını değiştir. Asıl soru sabit kalır. Dışarı düşen dikme örneğinde sağ kenar kadrajdan çıkıyordu. Sekiz şeklin sınırlarını [birim testi](../tests/area-set-figures.test.ts) denetliyor.
- [Hikâye ve ders testi](../tests/e2e/visual-transfer.spec.ts) dört görevde çevrimdışı yardımı, Parantez İsyanı’nda başarısız kayıt sonrası yeniden denemeyi ve iki derste puansız keşfi denetliyor. Bu yardım 535 bölümün dördünde var. Diğer bölümler ayrı içerik incelemesi bekliyor.
- Önceki adayda Kopya Kağıdı çözümü kapalıyken yüklenen büret çizimi artık çözüm açılınca yükleniyor. İyonlaşma enerjisi dersinde yeni bölümün başlığı ve dokuz bölüm doğrulanıyor. Arama denetimi aynı adla açılan ikinci arama alanına yazmadan önce Sorular başlığını bekliyor. Uzak arama hatası yerelde yeniden üretilemedi.

## Başlangıç

PR #45 ders oynatıcısını, Akademi yolunu ve üç yeni AYT konusunu getiriyor. Adayı gerçek ders sayfasında doğrula, gerekli denetimlerden geçen sürümü ana dala al, sonra iki üretim adresinde dersin açıldığını ve beklenen sürümün geldiğini ayrı ayrı kaydet. Yeni sahneleri bu yayını izleyen küçük içerik gruplarında geliştir. [PR #45](https://github.com/kaansavukduran/yksmania/pull/45) · [Yayın düzeni](../LORE/OPS.md)

## Kapsamın ölçümü

Ana başlıkları müfredat kimliğiyle, ayrıntılı başlıkları çalışma planındaki kimlikle, öğrenciye açılacak içeriği ders kimliğiyle izle. Aynı derste birden çok kazanım, aynı kazanımda birden çok sahne olabilir. Her bağlantıya öğrencinin gözlemleyeceği sonucu ve o sonucu sınayan görevi yaz. 25 ön derste yeniden kullanılabilecek modelleri ayrıca incele. Dersin sayfada açılması, belirli bir alt kazanımın öğretim kabulünden önceki adımdır. [Konu ve ders dökümü](KONU_KAPSAMI.csv) · [Öğretim kazanımları](TTKB2026_KAPSAM.md)

Her alt hedef için kaynak yılı ve sayfası, ders ve kağıt rotası, mevcut figürün işlevi, eksik etkileşim, kaynak doğrulaması, dersteki kabul testi, çevrimdışı ve erişilebilirlik kanıtı, sürüm ve iki hostun sonucu tutulur. Yıl güncellendiğinde kaynağı tekrar kontrol et. 7 Aralık 2026 incelemesinde 2027 sınav takvimine ulaşıldı. Kazanımlar için doğrulanmış başlangıç kaynağı 2026 belgesidir. [ÖSYM takvimi](https://www.osym.gov.tr/yks-19-20-haziran-2027de-yapilacak) · [TTKB 2026 kazanımları](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf)

## İlk altı sahne

| Sıra ve hedef | Ders ve Kopya Kağıdı | Öğrenci eylemi, beklenen sonuç ve sınır durumu |
|---|---|---|
| 1 · TYT Türkçe · TYT-TUR-07 | Ders `paragrafta-siralama` · kağıt `detail-274` | “Bu değişiklik” diyen cümleyi sebebini açıklayan cümlenin önüne taşı. Öğrenci iki ifadeyi seçer, sonra cümleyi geri alır. Yalnız seçilen bağın durumu değişir. İki bağımsız örneğin yer değişimi geçerli kalabilir. Kağıtta iki cümle ve çözümlenmiş gönderim birlikte okunur. |
| 2 · AYT Edebiyat · Şiir bilgisi | Edebiyat ders girişi ve kağıt kimliği açılacak | Özgün dörtlükte hece ve durakları işaretle, dize sonlarını hizala. Aynı görevli ekin redifini ayırdıktan sonra kalan ortak sesi ve kafiye türünü gerekçelendir. Harfleri eşleşen ancak görevleri farklı iki eki de dene. Kağıtta bir çözülmüş dize çifti yer alır. |
| 3 · AYT Biyoloji · AYT-BIO-10 | Ders `nefron-isleyisi` · kağıt `detail-320` | Süzülme, geri emilim ve salgılamayı aynı maddenin mg/dk akışıyla izle. 100 − 80 + 5 = 25. Geri emilimi 90'a çıkarınca 15. Kan ve tüp tarafları, ok yönü ve yazılı bilanço birlikte güncellenir. Negatif atıma götüren giriş sınırını açıkla. |
| 4 · AYT Kimya · AYT-KIM-20 | Ders `ayt-titrasyon` · kağıt `detail-435` | Mevcut 20 mL eşdeğerlik örneğini koru. İkinci deneyde 25,0 mL 0,100 M HCl ile 0,100 M NaOH kullan. 25 °C'de 25,0 mL eklenince kuvvetli asit ve bazın eşdeğerlik pH'ı yaklaşık 7 olur. Musluk, menisküs, eklenen miktar ve eğri aynı anda okunur. Zayıf asit örneğinde eşdeğerlik pH'ının neden farklı olduğunu açıkla. Tampon ve hidrolizin kendi hedefleri açık kalır. |
| 5 · TYT Fizik · TYT-FIZ-19 | Ders `mercekler` · kağıt `detail-136` | Odak uzaklığı 10 cm iken cismi 20, 10 ve 5 cm'ye taşı. Görüntü karşı tarafta 20 cm'de ters ve eş boyda, odakta sonsuzda, son durumda cisim tarafında 10 cm'de düz ve iki kat olur. Paralel çıkan ışınları ve sanal uzantıları aynı geometriden çiz. |
| 6 · TYT Coğrafya · TYT-COG-05 | Ders `harita-bilgisi` · kağıt `detail-76` | Aynı arazi üzerinde A–B kesitini seç. İmlecin konumu, haritanın yüksekliği ve profildeki değer aynı olsun. B–A'ya geçince uçların yüksekliği yer değiştirir. Dik ve yatık yamaçta aynı izohips aralığıyla çizgi sıklığını karşılaştır. Kağıtta yatay ölçek ve düşey abartı yazılı olsun. |

Mevcut beş ders bağlantısının tabanı `#/lesson?id=<ders>`, kağıdın tabanı `#/cheatsheets?topic=<konu>`. Şiirde ders kimliğini, kaynak kazanımı ile rota uygulamada tanımlandıktan sonra kayda geçir.

Beş mevcut ders ve bağlı kağıtları, Chromium’da 320, 375, 430 ve 1280 piksel genişlikte ölçüldü. Standart görünüm ve arayüz %200 / yazı %150 birlikte denendi. Azaltılmış hareket açıkken 80 görünümde sayfada yatay taşma, ekran dışına çıkan şekil kabı ve SVG çerçevesinin dışına çıkan metin bulunmadı. Etiketlerin birbirine değmesi ve öğretim doğruluğu ayrı görsel inceleme gerektirir. Bu ölçümler mevcut sahnelere aittir; yeni altı sahnenin kabulü açık. Firefox ve WebKit bu Linux ortamında çalışan öğrenci akışına kadar açılamadı. [Görünüm ölçümleri](anatomy/pilot-ekranlari.csv)

### Altı pilotun resmî kaynak dayanağı

7 Aralık 2026'da TTKB'nin 2026 YKS konu ve kazanımlar belgesi yeniden indirildi. Dosya 581 fiziksel sayfa ve 21.896.317 bayt. SHA-256 değeri `f52502743b6372e5df7de42d741b02a0b18eec087eac785b50a1fe3dd4a6d536`. Aşağıdaki sayfalar pilot tasarımına dayanak sağlar. 2027 kapsamı ayrıca izlenecek. [Resmî belge](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf)

| Pilot | Fiziksel sayfa | Öğrenciye yansıması |
|---|---:|---|
| Paragraf | 12–13 | Yazma ve düzeltmede paragraf ve bölümlerin ilişkisi üzerinde durulur. Okuma etkinliğinde bunun karşılığını iki ifadeyi seçerek gerekçelendirme sağlar. Tek geçerli sırayı yalnız metnin zorunlu tuttuğu yerde kullan. |
| Şiir | 5 | A.1.3 ahengi sağlayan unsurları ve içerikle ilişkilerini kapsar. Şiirin sesini, tekrarları, ölçüyü ve dizelerin anlamını birlikte okut. İkinci örnekte serbest şiir kullanarak ölçü bulmayı her şiirde şart koşma. |
| Nefron | 219 | 11.1.6.1 ve 11.1.6.2 yapı, işleyiş ve iç dengeyi ilişkilendirir. Tek madde bilançosunu tüp ve damar arasında göster. Modelde hangi sıvının ve hangi maddenin izlendiğini belirt. |
| Titrasyon | 199 | 11.6.3.8 kuvvetli asit/baz derişiminin titrasyonla belirlenmesi ve grafiğin yorumlanmasıdır. Eşdeğerliğin kimyasal tanımını indikatörün renk değişiminden ayır. Tampon ve hidrolizi kendi çalışmalarıyla izle. |
| İnce kenarlı mercek | 167 | 10.4.7.2 deney veya simülasyonla görüntü özelliklerinin incelenmesini ister. Öğrenci cismi taşıyıp taraf, yön ve büyüklüğü karşılaştırsın. Sayısal mercek bağıntısı yazılımın çizim ve testinde kullanılır. TYT görevinde denklem çözme veya ışınları elle çizme şartı koyma. |
| İzohips | 112 | 9.1.8 eş yükselti eğrileriyle yer şeklini ayırt etmeyi içerir. Harita ve kabartmayı aynı araziden üret. Kesit profili seçilen iki noktayı karşılaştırmayı kolaylaştırır. |

## Bir sahnenin teslimi

1. Gerçek üniteyi aç. Öğrencinin ilk kez karşılaştığı terimi, verilenleri, tipik hatayı ve beklenen çıkarımı belirle. Kaynaktaki gereken şekli sorunun köküne, görselli şıkkı kendi şıkkına bağla. İpucu yalnız ilk düşünme adımını gösterir.
2. Öğretim nesnesini tasarla. Fiziksel sistemde kesiti, bağlantıları, hareketli sınırları ve derinlik sırasını çiz. Önce bütününü, 4× yakınlaştırmada bağlantı noktalarını incele. Türkçede seçilebilir cümleler, tarihte kaynağı belirtilen belge ve harita, mantıkta hücresi seçilebilen doğruluk tablosu kullan.
3. Girdi, evre, ölçüm, grafik, yazılı açıklama ve ekran okuyucu karşılığı aynı modelden türesin. Varsayılan elle ilerlesin. Oynatma açılırsa model zamanı, gösterim süresi ve okuma arası ayrı olsun. Durdurulan kare ve geri sarılan ölçüm sabit kalsın. Azaltılmış harekette aynı bilgi adım seçimiyle okunabilsin.
4. Aynı girdiyi 30, 60 ve 120 Hz akışında, düzensiz karelerle ve 120 ms gecikmeyle sına. 0,5×, 1× ve 2× hızlara geçişte konumu, her evrenin iki yanını ve sınır anını denetle. Sekmeden dönüş, sahnenin ekran dışına çıkması, son kare ve geri sarma ayrı test edilir.
5. Normal derste tahmin, müdahale, gerekçelendirme ve yeni örnekte bağımsız çözümü dene. Kopya Kağıdı'ndaki sabit anın değerlerini ders modeliyle karşılaştır. 320 px, büyük yazı, klavye, ekran okuyucu ve çevrimdışı yeniden açılışı denetle. Salt keşif veya izleme öğrenme ödülü üretmez.
6. Sürüm numarası, kaynak commit ve PR eşleşsin. Ana dalın tam denetimini izle. Pages ve Cloudflare'da sürüm kaydı, gerçek ders ve kağıt rotaları ile önceki kullanıcı kaydının güncelleme sonrası açılışını ayrı sına. Tek host geçtiğinde yalnız o hostun durumunu güncelle.

## Öğrencinin gördüğü dersler ve kağıtlar

`03e3f319` üretim derlemesinde 375 piksel genişlikte 513 gerçek ders rotasının “Tümünü gör” görünümü ve aynı 513 konunun Kopya Kağıdı açıldı. Dersin anlatım bölümleriyle kağıdın içerik bölümlerinde yükleme tamamlandıktan sonra görülen öğeler sayıldı. Çözümlü örneklerin açılır adımları ve soru şıkları bu ölçümün dışında tutuldu. Bir görsel birden fazla yerde kullanılıyorsa her kullanım ayrı sayılır.

| Öğrenci ekranı | Rota | Bölüm | Şekil veya fotoğraf alanı | Şekil dışında semantik tablo | İçinde kontrol bulunan görsel veya tablo |
|---|---:|---:|---:|---:|---:|
| Konu anlatımı | 513 | 8.122 | 3.920 | 765 | 3.199 |
| Kopya Kağıdı | 513 | 7.877 | 1.706 | 596 | 1.577 |

İlk hızlı taramada tarayıcı işlemi çöktü. Yükleme tamamlanmasını bekleyen taramada dört ders ilk sekiz saniyede okuma seçicisini açamadı. Aynı dört rota ayrı tarayıcıda tekrar açıldı ve şekilleri okundu. Sonuçta 1.026 rotanın her birinde bölüm içeriği alındı. Ardından her kayıtlı şeklin konu ve bölüm başlığı ile ekrandaki karşılığı tek tek eşleştirildi. İlk okumada 16 rotadaki 49 eşleşme eksikti. O rotalar aynı kaynak ağacının önizlemesinde her şeklin kendi bölümünde görünmesi beklenerek tekrar açıldı. Plazma-serum tablosu başlığı ve fibrinojen seçicisiyle doğrulandı. Son ölçüm 5.122 kayıtlı bölüm figürünün hepsini ilgili ekranda buldu. Yukarıdaki tablo son ölçümü içerir. Bu sayım bir şeklin doğru ilişkiyi öğrettiğini veya kontrolünün doğru çalıştığını tek başına kanıtlamaz. Her yeni sahnede öğrenci görevi, hesap ve geri alma ayrıca sınanır. [Konu başına iki ekranın ölçümleri](anatomy/ogrenci-ekrani.csv)

## İki referansın zaman davranışı

Kalp ve litografi HTML'leri Chromium'da açıldı. Aynı saniyeyi 30, 60 ve 120 zaman damgasıyla oynatınca kalbin sürgüsü üçünde de 125'e, litografininki 390'a geldi. İlk yarım saniyeden sonra tek kare 500 ms gecikince sonuçlar sırasıyla 68 ve 210 oldu. İki örnek de bir karede en fazla 40 ms hesaba katıyor. Yeni derslerde bu sınır geçen zamanı kaybettirir. Oynatılan sahne görünür olduğu sürece gösterim saatini gerçek geçen zamandan hesapla. Ara hesap gerekiyorsa bu süreyi küçük adımlara böl.

Örneklerde olağan hareket tercihinde oynatma kendiliğinden başlıyor. Derste ilk kareyi öğrencinin seçimine kadar tut. İki referansta 1× hızdan 2× hıza geçiş, duraklatılan konumun korunması ve sürgünün başa dönmesi de denendi. Bunlar sanal zaman damgalarıyla yapılan oynatıcı ölçümleridir. Gerçek 120 Hz ekrandaki akıcılık ayrıca denenir.

## Temel İnşa ile bağlantı

25 ön dersin her biri 375 piksel genişlikte 0.1114.0 adayının kendi ders sayfasından açıldı. Bu derslerin anlatımlarındaki 57 şeklin 55'inde klavyeyle bir seçim veya değer değiştirince hem çizim hem ekrandaki metin değişti. Kesir çarpma ve kesir bölme sayfalarında iki sabit çizim var. Her dersin Akademi hikâyesine açtığı bağlantı ve her şekilde denenen eylem kayıtlı. Bunlar yeniden kullanılacak adayları gösterir. Alt kazanımın akademik kabulü ayrıca yapılır. [57 şeklin sonuçları](anatomy/temel-insa.csv) · [Denetlenen kaynak](https://github.com/kaansavukduran/yksmania/commit/03e3f3198a9b80b8a728f2a241d414c06d5a030d)

Paragraf pilotunda “Paragraf bir düşüncedir” ön dersini, izohipste “Ölçek” ön dersini başlangıç olarak kullan. Titrasyonda derişim ile toplam miktarı ayırt etmek için “Birimler de sadeleşir” örneği, mercekte konum ve işaret için “Sayı doğrusu ve yön” örneği açılabilir. Nefronda “Hücreden organizmaya” böbreğin hangi ölçekte incelendiğine hazırlık sağlar. Şiirde “Kök ve ekler” sözcük çözümlemesini hazırlar. Dize sonundaki görevi belirleme ve ses benzerliğini yorumlama AYT dersinde ayrıca öğretilir.

## İlk altı sahneden sonraki sıra

| Grup | Sıra | Üretim örneği ve sınır |
|---|---|---|
| TYT | Türkçe, Matematik, Geometri, Fizik, Kimya, Biyoloji, Tarih, Coğrafya, Felsefe, Din Kültürü | Her derste ana tablonun kimlik sırasını izle. Tek kimlikteki bağımsız ilişkiler ayrı kabul alır. Örneğin basınçta katı temas alanı, sıvı derinliği ve gaz için ayrı ölçüm gerekir. |
| AYT Sayısal | Matematik, Geometri, Fizik, Kimya, Biyoloji | Türevde değişim oranı ile ekstremumu, organlarda yapı ile madde akışını, kimyada miktar ile derişimi ayrı gözlemlerle sınat. Pilotlarda doğrulanan modelleri yalnız aynı varsayımlar geçerliyse kullan. |
| AYT Eşit Ağırlık ve Sözel | Edebiyat, Tarih-1/2, Coğrafya-1/2, Felsefe Grubu, Din Kültürü ve alternatif yol | Şiir pilotuyla ders ve kağıt girişini kur. Ardından metin, tarihli belge, ölçekli harita, örnek olay veya mantık tablosuna en uygun etkileşimi ata. Paylaşılan konuda testin derinliğini ve öğrencinin vereceği kanıtı ayrı tut. |

Her yayından sonra bir sonraki ünite kimliğini ve açık alt hedefi kaydet. Geliştirme kuyruğunun toplamı çalışma planındaki öğrenci ilerlemesinden bağımsızdır.

[Ünite kimlikleri ve öğrenci eylemleri](ANATOMY_UNITELER.md) · [513 çalışma konusunun ders ve kağıt bağlantıları](anatomy/calisma-konulari.csv) · [Önceki 165 tasarımın ünite karşılıkları](anatomy/onceki-katalog.csv)


## 7 Aralık 2026 devir kaydı

PR #45 için kaynak `cb8b62710a578db1b693e2356f61b87eb80cae5a`. Ders oynatıcısı, Akademi ve integral için 11 yerel tarayıcı senaryosu geçti. Akademi'de yeniden deneme senaryosu ayrıca üç ardışık çalışmada geçti. Test düzeltmesi seçenekler çizilinceye kadar bekliyor ve integral kitapçık listesini klavyeyle açıyor. PR'ın tam uzaktaki denetimi ayrıca izlenir. [GitHub denetimi](https://github.com/kaansavukduran/yksmania/actions/runs/47702347798)

İlk aday önizlemesinde üç yeni AYT dersi açıldı. Üretimdeki iki sitede Oran Orantı dersi ve sürüm kaydı okundu, her ikisi 0.1095.3 gösterdi. Yeni Anatomy sahnesi için iki hostta kapanan ünite sayısı 0. İlk öğrenci işi TYT-TUR-07, çalışma konusu detail-274 ve ders paragrafta-siralama.

Kalp referansında beş evreden pasif dolum ve kulakçık kasılması, litografi referansında altı evreden damlanın yayılması ve plazma oluşumu tarayıcıda açıldı. Her ikisinde elle evre seçimi, oynatıp duraklatma ve sürgüyü başlangıca alma doğrulandı. Fiziksel konuların ölçümleri ile metin derslerinin anlam ilişkileri kendi kabul örnekleriyle sınanacak.

### Ders oynatıcısının paket kabulü

PR kaynağı `e94db5cde1e81d9a695b7a90db08fb690f5af97e`. Pages için yerel çevrimdışı test önce Sayı Problemleri dersinin ilk sayfasında ikinci sayfadaki laboratuvarı arayıp durdu. Paket testleri artık varsayılan okuma biçimini doğruluyor, öğrenci düğmesiyle ikinci sayfayı açıyor ve bütün laboratuvarları incelemek için “Tümünü gör” seçimini yapıyor. Masaüstünde üç yeni konuyla çalışma planının paydası 513. Yeni kaynak üzerinde uzak tarayıcı ve yerel paket işleri tamamlanınca durumu yeniden oku. [PR](https://github.com/kaansavukduran/yksmania/pull/45) · [Tam denetim](https://github.com/kaansavukduran/yksmania/actions/runs/47703258238)

Bu kaynağın Cloudflare önizlemesinde Oran Orantı dersinin ilk iki sayfası ve üç yeni AYT konusunun ders başlıkları tarayıcıda doğrulandı. 0.1095.3 üretim sürümünde her iki host için ayrı temiz profilde Sayı Basamakları dersine not yazıldı. Bağlantı kapatılıp sayfa yeniden yüklenince ders ve not iki profilde de açıldı. [Adaydaki türev dersi](https://fe7645dc.yksmania.pages.dev/#/lesson?id=ayt-mat-turev-uygulamalari-f5c) · [Üretim Pages](https://kaansavukduran.github.io/yksmania/#/lesson?id=sayi-basamaklari) · [Üretim Cloudflare](https://yksmania.pages.dev/#/lesson?id=sayi-basamaklari)

### Geometri çizimleri ve kaynak soru setleri

Son PR kaynağı `6d8e3188214f4b14a9048be98fc9532d57a25478`. Küre kesitinde uzaklık sıfırsa merkez ve izdüşüm tek noktada gösteriliyor. Silindirin yükseklik ölçüsü şeklin dışında okunuyor. Üç yeni AYT konusunun şekilleri 320, 375 ve 1280 pikselde kaydırıcı ve evre seçenekleri boyunca denetlendi. Kürenin dolu kesiti daire, sınırı çember olarak açıklandı. [Kaynak değişikliği](https://github.com/kaansavukduran/yksmania/commit/6d8e3188214f4b14a9048be98fc9532d57a25478)

Genişleyen soru setlerinin 24 kaynak ve dokunmatik ekran senaryosu geçti. Ötelemede 19 yanıtın tamamının kaydedilmesi, iki yeni geometri kağıdında sekiz çizimin kendi bölümlerinde okunabilmesi ve çevrimdışı notların korunması sınandı. Önceki paket kabulü 118 çevrimdışı konu grubu ve 535 Akademi bölümünü geçti. Son kaynak için tam CI'yı, masaüstü paketlerini ve iki canlı hedefi ayrı doğrula. Önceki PR kayıtları yeni kaynağın yayın kanıtı değildir. [Son kaynak CI](https://github.com/kaansavukduran/yksmania/actions/runs/47704875816)

Sonraki öğrenci sahnesi TYT-TUR-07 · detail-274 · paragrafta-siralama. Claude sürümü iki hostta kabul alınca yeni ana dalı temel al. O sırada plan dosyalarını bu daldan al. Bu devirde iki hedefte yayımlanmış yeni Anatomy ünitesi sayısı 0.

### Paket doğrulaması ve pilotların mevcut davranışı

`6d8e3188` için tam birim paketi yerelde ve GitHub'da 897 dosya ve 8.806 testle geçti. Linux paketini çevrimdışı yeniden açarken gerçek profil 513 konudan birinde bağımsız çalışma ve ayrı bir konuda elle işaretleme gösterdi. Paket testi eski grafiğin erişilebilir adını aradığı için burada durdu. `7d713a0eed5369c37f229896b482ac967caf826d` üzerindeki test yeni “Genel ustalık ilerlemesi” grafiğinde iki sayıyı ayrı doğrular. Bu commit yalnız masaüstü kabul betiğini değiştirir. [PR doğrulaması](https://github.com/kaansavukduran/yksmania/actions/runs/47706819710) · [0.1114.0 aday ders sayfası](https://f6044cd4.yksmania.pages.dev/#/lesson?id=ayt-geo-kati-kesit-yerlesim-f5c)

Son adayın 375 piksel önizlemesinde paragraf, nefron, titrasyon, mercek ve harita dersleriyle bunların beş Kopya Kağıdı açıldı. Özgün dörtlükle çalışılacak AYT Edebiyat dersinin rotası açık. Mevcut derslerin öğrenciye ne yaptırdığı, yeni sahnenin kabulünden önce kaydedilir.

| Mevcut ders | Önizlemede öğrenci eylemi ve gözlem | Sonraki geliştirmede korunacak veya eklenecek davranış |
|---|---|---|
| Paragrafta sıralama | İleri ile “Bu depo” bağı eklendiğinde uygun diziliş sayısı 120'den 60'a indi. Geri ile 120 döndü. | Dizilişleri denetleyen mevcut modeli kullan. Öğrenci cümleyi yukarı/aşağı taşıdığında bozulan bağı ve o bağın sözcüklerini seçebilsin. |
| Nefronun işleyişi | 100 birim süzülme ve 10 birim salgılamada geri emilim 80'den 90'a çıkınca atım 30'dan 20'ye indi. | Bu örneğin temsilî birimlerini koru. mg/dk ile çalışılan yeni örnekte filtratın ve kanın yerini, geçişin yönünü ve ölçümü aynı kesitte göster. |
| Titrasyon | 19 mL NaOH'de pH yaklaşık 2,64. 20 mL'de iki madde miktarı da 2 mmol ve pH 7. | Mevcut 20 mL deneyinin verilerini koru. Yeni 25 mL deneyinde büret okumasını, eklenen hacmi ve eşdeğerliği ayırt ettir. |
| İnce kenarlı mercek | f=4 iken u=8'de v=8 ve ters, eş boylu görüntü. u=4'te ışınlar paralel, sonlu görüntü yok. | Mevcut modeli temel al. Odak geçişinin iki yanını seçilebilir yap. Sanal uzantıları çizimde ve erişilebilir açıklamada ayırt ettir. |
| İzohips | Birinci aralıkta 100'den 180 m'ye çıkış %8. İkinci aralıkta 180'den 120 m'ye iniş %6. İki aralığın yatay uzunluğu da 1 km. | Aynı yükseklik alanından izohipslerle birlikte profil üret. A–B kesitinin tersinde aynı fiziksel nokta aynı yüksekliği vermeli. |

Dört sayısal örnekte sürgü klavyeyle değiştirildi. SVG ve yazılı ölçüm değişti, önceki ayara dönünce ölçüm birebir geri geldi. Ünite tablosunda bu gözlemler başlangıç kanıtıdır. Yeni grupta ilk iş hâlâ TYT-TUR-07'de cümleyi taşıma ve anlam bağını gösterme etkileşimidir.

### Çevrimdışı paket kanıtı

Son PR commit'inde GitHub 897 dosyadaki 8.806 testi ve üretim derlemesini tamamladı. Yerel Linux paketinde 118 çevrimdışı konu grubu, kapatıp yeniden açma, çözülen paragrafın yanıtı ve notu, deneme taslağı ve süre kaydı geçti. Görüntüleyici işleminde hata sayısı 0. İlk çalıştırmada fermantasyon dersinin sonuç alanı yeniden yüklemeden sonra beş saniyede görünmedi. Aynı commit'in tam tekrarında önceki sonuç ve kayıt geri geldi. Ardından altı bağımsız temiz profilde altı derslik Forge022 grubu tam olarak denendi. 36 ders denemesinin her birinde işlem, sayfa yenileme ve uygulama yeniden başlatılınca sonucun korunması doğrulandı. İlk bekleme hatasının nedeni kesinleşmedi. [Birim testleri ve derleme](https://github.com/kaansavukduran/yksmania/actions/runs/47706819710/job/146263149002)

Yerel Pages kurulumunda 118 konu grubu ve 535 Akademi bölümüyle çevrimdışı kabul geçti. Eksik kaynak ve görüntüleyici hatası 0. Bu çalışmanın kaynağı `6d8e3188`. Sonraki `7d713a0e` yalnız masaüstü kabul betiğini değiştirdi. Üretim adresleri son kontrolde 0.1095.3 gösteriyordu. 0.1114.0 için PR'ın tam CI sonucunu ve ardından iki üretim adresini doğrula. Sıradaki eğitim işi TYT-TUR-07 / detail-274 / paragrafta-siralama.

### Dokunma sırasında yer değiştiren ders kontrolü

İkinci adayın uzak tarayıcı denetiminde Zamirler dersinde “Açık adı getir” düğmesine dokununca açık ad geri gelmedi. Aynı akış normal bağlantıda on ardışık denemede geçti. Şekil dosyasının gelişini parmak ekrana değene kadar geciktirince sorun yeniden oluştu. Düğmenin üst kenarı 386 pikselden 1.259 piksele kaydı. Parmağın altına kişi zamirleri çizimi geldi.

`03e3f3198a9b80b8a728f2a241d414c06d5a030d` ders çizimini ve onu izleyen kontrolü aynı anda gösterir. Gecikmeli yükleme testi önceki kaynakta kontrolün üstünde şekil görmeden hata verdi. Düzeltilmiş kaynakta aynı test, 320 piksel dokunma ve çevrimdışı ders senaryoları dörder kez olmak üzere 12 deneme geçti. Ders oynatıcısının altı senaryosu da geçti. Sonraki işlem bu commit'in PR, paket ve iki üretim adresindeki sonuçlarını okumaktır. [Değişiklik](https://github.com/kaansavukduran/yksmania/commit/03e3f3198a9b80b8a728f2a241d414c06d5a030d) · [Tam CI](https://github.com/kaansavukduran/yksmania/actions/runs/47711620296)

### Son adayın çevrimdışı doğrulaması

`03e3f319` Linux paketinde 118 konu grubunun işlemleri ve uygulama yeniden açıldığında kayıtlarının korunması geçti. Yerel Pages kurulumunda ilk denemede “Yerel saat” sonucu çevrimdışı yeniden yüklemeden sonraki beş saniye içinde görünmedi. Aynı kaynakla üç temiz tarayıcı profilinde iki boylam, saat ve dakika, saat dilimleri ve yolculuk süresi değiştirildi. Çevrimdışı yeniden açılışta her üçünde de sonuç ve kaydedilen değerler geri geldi. İlk gecikmenin nedeni kesinleşmedi.

Aynı commit'in temiz Pages kurulumu tam akışı ikinci denemede geçti. 118 konu grubu tamamlandı, 535 Akademi bölümünün çevrimdışı denetimi geçti. Eksik kaynak ve görüntüleyici hatası 0. İlk hata kaydının SHA-256 değeri `14ff844d5bdc2e62787affe69ad435626bd5a99981ee0a57605a89e6b669381e`, başarılı Pages kaydınınki `b54bd23c874b196621d2013b8a3cbd6fc9448cb77b5dc605d85625d75afc0c75`, Linux paket denetimininki `775a90b0f3c24a190f9cf3d833dd7991b2e1058a5a0b82716b1f2c650bcee230`. GitHub'ın tam uzak çalışmasında birim testleri, derleme ve önceki dokunma hatasını içeren sekizinci işlev grubu geçti. Birleştirme için diğer işlerin ve paketlerin sonucunu aynı çalışmadan oku. [GitHub Actions](https://github.com/kaansavukduran/yksmania/actions/runs/47711620296)

### PR #45 ana dala alındı

7 Aralık 2026 02.35 Türkiye saatiyle PR #45 birleştirildi. Birleşim commit'i `2a4c32296e814393d5441905e4a50c6ff885880b`. Git ağacı `18b93cf42d1ffef1a44ef8ba4a6ca3690cc75f1d` hem son PR kaydında hem birleşimde aynı. PR'ın 11 tarayıcı grubu, Windows ve Linux paketleri geçti. GitHub'dan Windows ve Linux paketlerinin oluştuğu doğrulandı. Android paket işi bu çalışmada atlandı.

Birleşimden hemen sonra iki üretim adresinin de sürüm kaydı 0.1095.3 alpha gösteriyordu. Ana dal denetimi `47717128543` başlatıldı. Bu çalışmadan sonra Pages yayını, aynı commit'in Cloudflare üretimi, ders ve kağıt sayfaları, eski öğrenci kaydının çevrimdışı yeniden açılması ayrı ayrı doğrulanacak. Yeni Anatomy ünitesi kabulü 0. İlk iş TYT-TUR-07 / detail-274 / paragrafta-siralama. [Birleşim](https://github.com/kaansavukduran/yksmania/pull/45) · [Ana dal denetimi](https://github.com/kaansavukduran/yksmania/actions/runs/47717128543)

### Çalışma konusundan kaynak satırına

0.1114.0 birleşimindeki 513 çalışma konusunun 510’unda ders kimliği ve Kopya Kağıdı kimliği aynı eski kaynak satırında bulunuyor. Çizelge her satıra kalıcı bağlantı verir ve önceki incelemenin kapsam sınırlamasını korur. Üç yeni AYT dersinde 2026 belgesinin fiziksel 138, 143 ve 147. sayfaları ayrıca açılıp okundu. Türevde artma, azalma, ekstremum ve optimizasyon açık kazanımlardır. Geometride dik prizma, piramit, küre, dik silindir ve dik koninin bağıntıları açık kazanımlardır. İç teğet küre yerleşimi ve kesik koniyi parçalara ayırma bunların uygulamalarıdır. Bu kaynak kaydı 2027 kapsam onayı veya yeni Anatomy ünitesi kabulü vermez. [513 konu için kaynak satırları](anatomy/kazanim-kaynaklari.csv) · [TTKB 2026](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf)

0.1114.0 Cloudflare önizlemesinde 390 piksel genişlikte her yeni AYT dersinin doğru başlığı açıldı. Her birinde öğrencinin “Sonraki sayfa” seçimi konumu 1’den 2’ye taşıdı. “Tümünü gör” ile üç derste on birer anlatım bölümü, üç ayrı Kopya Kağıdı’nda dörder bölüm okundu. Ana dalın yayın sonrası kabulünde aynı altı rota iki üretim adresinde tekrar açılır. [Önizlemede katı cisimler](https://3964882b.yksmania.pages.dev/#/lesson?id=ayt-geo-kati-kesit-yerlesim-f5c) · [Önizlemede Kopya Kağıdı](https://3964882b.yksmania.pages.dev/#/cheatsheets?topic=topic-ayt-geo-kati-kesit-yerlesim-f5c)

### İki yayındaki sonuç

PR #45’in ana dal denetimi ve Pages’in yayın sonrası denetimi başarılı. 0.1114.0 alpha sürüm kaydı GitHub Pages ve Cloudflare üretim adreslerinden ayrı ayrı okundu. İki sitede de türev uygulamaları ve iki katı cisim dersinde sayfa 1’den 2’ye geçildi. Üç dersin üç Kopya Kağıdı da doğru başlıkla açıldı. Her sitede eski 0.1095.3 sürümünde kaydedilen bir öğrenci notu, 0.1114.0 güncellemesinden sonra aynı tarayıcı profilinde ve çevrimdışı yeniden yüklemede geri geldi. Her iki profil de kendi kökeninde yksmania veritabanının 2. sürümünü kullandı. [GitHub Pages](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-geo-kati-kesit-yerlesim-f5c) · [Cloudflare](https://yksmania.pages.dev/#/lesson?id=ayt-geo-kati-kesit-yerlesim-f5c) · [Pages denetimi](https://github.com/kaansavukduran/yksmania/actions/runs/47723124569)

Cloudflare ilk üretim denemesini CI tamamlanmadan durdurdu. Başarılı ana dal çalışmasından sonra aynı commit için yeniden başlatılan üretim dağıtımı 003004d8-3656-40a5-ad42-a234e1c1a198 başarıyla bitti. GitHub Release etiketi v0.1114.0-alpha.1 aynı ana dal commit’ine gider. Dört Windows/Linux paketi, SHA256SUMS.txt ve verified-run.json yayımlandı. Sağlama listesindeki beş özet GitHub’ın sürüm varlığı özetleriyle ve verified-run.json ana dalın başarılı denetimiyle eşleşti. [Sürüm](https://github.com/kaansavukduran/yksmania/releases/tag/v0.1114.0-alpha.1)

İlk yeni sahnenin hedefi TYT-TUR-07, çalışma kimliği detail-274, ders paragrafta-siralama. Adayda iki özgün parçada cümle sırasını değiştirme, gönderim kanıtını seçme, iki farklı geçerli sırayı karşılaştırma, geri alma ve Kopya Kağıdı üzerinde çözümlenmiş örnek bulunur. İki üretim hedefinin kabulüne kadar bu yeni Anatomy sahnesi açık kalır. Sonraki hedef AYT Edebiyat şiir bilgisidir.

### Paragraf sahnesinin yerel kabulü

İki özgün paragrafın her birindeki 24 olası sıranın altısında iki gönderim de öncülünden sonra geldi. On ikisinde yalnız bir gönderim, altısında hiçbir gönderim bu koşulu sağlamadı. Öğrenci bağın kaynağını seçmeden çözüm gösterilmiyor. Kopya Kağıdı aynı verinin çözümlenmiş sırasını açıyor. Model elle çalışır ve süreye bağlı bir evresi yoktur.

İlk klavye denemesi ders oynatıcısının kapalı araç çekmecesinde hedef bölüme ulaşamadı. Çekmece ve içindekiler sırayla açılınca 320 piksel, %200 arayüz ve %150 yazıda gönderim seçimi, cümle taşıma, alternatif sıra, geri alma ve ikinci parçada bağımsız deneme çevrimdışı geçti. Kağıt internet kapalıyken yeniden açıldı. Denetim öncesi ve sonrasında öğrenme kaydı eşleşti.

İlk görsel denetim düğmelerde yetersiz kontrast buldu. Tema renkleri uygulandığında aynı kontrol tekrarlandı. Ders ve kağıt 320, 375, 390, 430 ve 1280 pikselde hem varsayılan hem büyük görünümde yatay taşma yapmadı. İki görünümde iki yüzeyin otomatik erişilebilirlik taramasında ciddi veya kritik bulgu kalmadı. Bir ekran okuyucu ile sesli kullanım ayrıca denetlenecek. [Paragraf adayı](https://github.com/kaansavukduran/yksmania/pull/46)

### AYT Edebiyat adayı · Şiirde ahenk

Öneri-01'in kalıcı kimliği AYT-EDE-01, ders yolu `#/lesson?id=ayt-siirde-ahenk`, kağıt yolu `#/cheatsheets?topic=topic-ayt-siirde-ahenk`. Aday 0.1114.2, önceki 513 çalışma konusundan sonra gelir. Hece, durak, kafiye, redif ve serbest ölçü açıklamaları fiziksel sayfa 1'de incelendi. Dizeler bu ders için yazıldı. [OGM Ahenk Unsurları](https://ogmmateryal.eba.gov.tr/panel/upload/fasikul/qed5epchmrd.pdf)

Durak yerini değiştiren öğrenci aynı yedi hecenin iki gruba nasıl dağıldığını görür. “Taşlarda / kaşlarda” çiftinde aynı görevli çoğul ve bulunma eklerinden önce iki ortak ses kalır. “Avluda / kapıda” çiftinde bulunma ekinden önce ortak ses yoktur. “Yazma” çiftinde sözcüğün görevi ve anlamı değişir. Çözümde sesleri görünür kılmak için önce ek sınırı ve gerekçe birlikte seçilir. Serbest dizeler ile dörtlüğü karşılaştıran ikinci çizimde bir çizgi bir hecedir.

Sahne, beş özgün alıştırma ve çözümlü kağıt ayrı sınanır. Video ve hikâye eşleşmesi açık. Diğer edebiyat kazanımları kendi satırlarında izlenir. Sonraki pilot AYT-BIO-10, `nefron-isleyisi`, `detail-320`. Yeni sürüm için ana dal denetimi ve iki web yayını ayrı izlenir.

## Altı pilotun geliştirme devri, 7 Aralık 2026

| Sıra | Aday | Gerçek ders / Kopya Kağıdı | Kabul durumu |
| --- | --- | --- | --- |
| 1 | 0.1114.1 | paragrafta-siralama / detail-274 | PR #46. Tarayıcı denetiminde dört AYT dersinin erişilebilirlik taraması ayrı senaryolara ayrıldı. Aynı öğrenci profilindeki dört geçiş ve taslak onayları ayrıca korunuyor. |
| 2 | 0.1114.2 | ayt-siirde-ahenk / topic-ayt-siirde-ahenk | Hece, durak, ek ve ses benzerliği gerçek öğrenci akışında denendi. Kaynak sayımı bilinmeyen edebiyat satırı ilerleme tablosuna eklendi. |
| 3 | 0.1114.3 | nefron-isleyisi / detail-320 | Süzülme, geri emilim ve salgılama aynı kesite, mg/dk tablosuna ve açıklamaya bağlı. |
| 4 | 0.1114.3 | ayt-titrasyon / detail-435 | Menisküs, mol farkı ve pH eğrisi 24,9 / 25,0 / 25,1 mL sınırlarının iki yanında denendi. |
| 5 | 0.1114.3 | mercekler / detail-136 | F, 2F ve F/2 konumlarında yön, görüntü yeri ve gerçek/sanal ışın çizimi karşılaştırıldı. |
| 6 | 0.1114.3 | harita-bilgisi / detail-76 | Aynı yükseklik alanı izohipsleri, kabartmayı ve kesiti besler. Uçlar sürüklenebilir, klavyeden ayarlanabilir ve ters çevrilebilir. |

Dört sahnenin ortak derlemesi ve sayısal modeller geçti. İlk denetimde dört dersin düğmelerinde kontrast hatası görüldü. Uygulamanın tema düğmeleri kullanıldı, dört ders ve dört kağıt tekrar açıldı. 320, 375, 430 ve 1280 pikselde 32 ölçümde taşma yok. Sekiz yüzeyin axe taramasında ciddi veya kritik bulgu kalmadı. Önceki iki çalıştırmada çevrimdışı tekrar açılış sırasında tablonun görünmesi gecikti. Aynı süre ve beklentilerle son iki tam turda dört kağıt da geçti. Ek süre verilmedi.

Büret varsayılan olarak elle ayarlanır. İsteğe bağlı gösterim tek monoton saatten örnek alır. Hacim, menisküs, eğrideki nokta ve açıklama aynı hacim değerini kullanır. 24,9 / 25,0 / 25,1 mL durakları, 30/60/120 Hz ve gecikmiş kareler, üç hız, ileri–geri seçme ve duraklama sayısal testten geçti. Gerçek tarayıcıda duraklatıp hız değiştirdikten sonra pH ve menisküs birlikte denetlendi. Hareketi azaltınca aynı sabit hacimler elle seçilebiliyor. Sonuç: 6 odaklı birim denetimi ve 5 tarayıcı senaryosu geçti. Biyoloji, kimya, fizik ve coğrafya için 584 dosyalı çevrimdışı aday paketi sınandı. Yazılımlar ve tarayıcı testi `dbd2fc19` kaydında. Şiir adayının önceki tam test kaydı `deb0e3b4` üzerinde 898 dosyada 8.814 başarılı testtir. İlerleme tablosundaki sonraki edebiyat düzeltmesi ayrıca üç testte sınandı. Açık denetimler tamamlanmadan pilotu yayında sayma. PR #46 için [CI](https://github.com/kaansavukduran/yksmania/actions/runs/47733554648), ardından ana dal CI, Pages ve Cloudflare beklenir. Her sürümde iki gerçek ders ve kağıt bağlantısını ilgili host üzerinde doğrula. İlk altı kabul edildikten sonra ünite tablosunun başına dön: TYT-TUR-01, detail-266, sozcukte-anlam. İlk iş gerçek/mecaz/terim anlamını belirleyen iki bağlamı karşılaştırmak.

### 0.1114.3 adayının son doğrulaması

`1b7dda3cbbf6530f86171b9541604599c466b92b` kaydında 901 test dosyasındaki 8.822 test geçti. Önceki tam çalıştırmadaki üç hata giderildi. Harita kesitinin yönü klavye ve ekran okuyucuya seçili durum olarak iletilir. Optik ve coğrafya denetimleri yeni bölümlerin eski örnek, şekil ve tabloların arkasına eklendiğini doğrular. Üretim derlemesi, dört sahne için 4.205 odaklı denetim ve beş öğrenci akışı geçti. A–B yönü değiştirilirken ve düşey abartı ayarlanırken öğrencinin seçtiği yerin yüksekliği korundu.

Küçük çizgi aralığı 0,1 mL olan büretin yakın okuması eklendi. Tarayıcıda 0,5× gösterim hızında alınan üç ayrı karede menisküs, eğri ve pH açıklaması 24,9 / 25,0 / 25,1 mL’ye birlikte geldi. Dört ders ve kağıt dört ekran genişliğinde açıldı. Altı pilot kağıdında tarayıcının yazdırma görünümünde çizimler ve tablolar göründü. Bunlar önizleme kabul sonuçlarıdır. [Nefron](https://07208ff8.yksmania.pages.dev/#/lesson?id=nefron-isleyisi) · [Titrasyon](https://07208ff8.yksmania.pages.dev/#/lesson?id=ayt-titrasyon) · [Mercek](https://07208ff8.yksmania.pages.dev/#/lesson?id=mercekler) · [İzohips](https://07208ff8.yksmania.pages.dev/#/lesson?id=harita-bilgisi)

### İlk altı pilot sonrasında TYT-TUR-01

Sözcükte Anlam dersi `sozcukte-anlam`, kağıdı `detail-266`. 2026 TTKB belgesinin aynı SHA-256 ile indirilen 581 sayfalık sürümünde fiziksel 7. sayfa ve A.2.1 açıklaması görsel olarak incelendi. Kazanım, öyküleyici metindeki bir sözün anlamını bağlamdan tahmin etmeyi ve kaynaktan denetlemeyi kapsıyor. Diğer metin türleri ve 2027 kapsamı kendi kanıtını gerektiriyor. [TTKB 2026, s. 7](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=7)

Öğrenci *kök* sözcüğünü fidan, anlaşmazlık ve denklem bağlamlarında okuyor. Metinsel kanıt ve anlam tahmini ayrı seçiliyor. Yanıt denetlendiğinde geri bildirim seçilen cümleyi açıklıyor. Kopya Kağıdı aynı üç bağı, kanıtlarıyla birlikte çizim ve tablo olarak veriyor. Başka bir sözcüğe aktarım örneği “açı” ile kuruluyor.

### 7 Aralık 2026 · yayın ve devam kaydı

| Grup | Kaynak ve durum | Öğrenci kabulü |
| --- | --- | --- |
| Claude · 0.1114.0 | PR #45, ana dal `2a4c32296e814393d5441905e4a50c6ff885880b`, [Release](https://github.com/kaansavukduran/yksmania/releases/tag/v0.1114.0-alpha.1) | Üç AYT dersi ve kağıtları her iki asıl sitede açıldı. Önceki sürümden kalan notlar iki origin üzerinde ayrı ayrı korundu. |
| Paragraf · 0.1114.1 | [PR #46](https://github.com/kaansavukduran/yksmania/pull/46) birleşti. Ana dal `d792ef48672eaf941515a7b5700a984ca159e339`. [Ana dal CI](https://github.com/kaansavukduran/yksmania/actions/runs/47740488584). | Önizlemede kabul edildi. Bu kayıt yazılırken iki üretim sunucusunun sürüm kaydı 0.1114.0 gösteriyordu. |
| Şiir · 0.1114.2 | [PR #47](https://github.com/kaansavukduran/yksmania/pull/47) · `12856e86b99f2d2ae4c0214b07ad7a69fffc70bc` | Öğrenci önizlemesi ve çevrimdışı kabul geçti. Ana dal ve iki site açık. |
| Nefron, titrasyon, mercek, izohips · 0.1114.3 | `forge/anatomy-nefron-madde` · `b732056ec73e3074cbb5a512e563772ec562628c` | Dört ders ve dört kağıt önizlemede açıldı. Şiirin yayınından sonra PR ve üretim kabulü yapılacak. |
| Sözcükte Anlam · 0.1114.4 | `forge/anatomy-tyt-soz-baglami` · ilk uygulama ve tarayıcı testi `c16eabba` | 27 anlam/kanıt birleşimi, 320 px ekranda klavye, yanlış seçimden dönüş, çevrimdışı kağıt ve eski öğrenme kaydının korunması sınandı. Sekiz genişlik/yüzey ölçümünde taşma görülmedi. İki yüzeyde ciddi veya kritik axe bulgusu çıkmadı. Üretim kabulü açık. |

**Önce yayın.** PR #46'nın ana dal CI sonucunu ve aynı SHA için Pages, Cloudflare ve Release kayıtlarını oku. İki üretim adresinde `#/lesson?id=paragrafta-siralama` ve `#/cheatsheets?topic=detail-274` içinde yeni atölyeyi aç. Eski kullanıcı notunu aynı site adresinde yeniden denetle. Açık PR #47 için kendi sürümünün CI sonucuyla devam et.

**Sıradaki içerik** TYT-TUR-02, `detail-267`, `deyimler-ve-atasozleri`. Önceki sekiz kalıplık ders korunur. Yeni işlemde öğrenci bir deyimi aynı anlamdaki yalın ifadeyle aynı cümlede değiştirip olaya ve anlatım etkisine bakacak. Kullanım ve anlamları dersin doğrulanmış örnekleriyle denetle. TYT-TUR-03 için çok anlamlılık ve anlam ilişkileri ayrıca izlenecek. Bu turdaki sahne sayısı bütün kazanımların tamamlanma sayısından ayrı tutulur.

### Deyimin anlamı ve anlatım etkisi · TYT-TUR-02

`deyimler-ve-atasozleri` dersinde ve `detail-267` kağıdında **Aynı olayı iki söyleyişle oku** bölümünü aç. Olay sabit kalırken öğrencinin seçtiği söz cümleyi, anlam ilişkisindeki kişileri ve açıklamayı birlikte değiştirir. İki deyim ve bir atasözü üzerinden anlamı koruyan bir karşılığı ve anlamı değiştiren yakın bir sözü karşılaştır. Deyimler önceki sekiz örneğin üzerine eklenir. TTKB 2026 belgesinin fiziksel ve basılı 8. sayfasındaki A.2.10 kazanımı, üslubu incelerken deyimlere ve söz seçimine dikkat edilmesini istiyor. Üç öğretim örneği özgündür. 2027 için yıl bazında resmî kapsam kapanışı ayrıca beklenir. [TTKB, s. 8](https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=8)

Paragraf sürümü 0.1114.1, iki canlı sitede gerçek derste ve Kopya Kağıdı'nda kabul edildi. Önceki test notu her iki kökende çevrimdışı okunabildi. Şiir PR'ı #47 doğrulanmış aday `934df0ae` ile birleşti. Ana dal `f81dd6e65147d7d541dbfafe0148e2c2550e3834` için [CI ve yayın sırası](https://github.com/kaansavukduran/yksmania/actions/runs/47752500489) izlenir. Dört fen/coğrafya atölyesi #48, Sözcükte Anlam #49, ardından bu ders yayımlanır. [Paragraf kabulü](https://github.com/kaansavukduran/yksmania/pull/46) · [Dar ekran ve temalar](https://github.com/kaansavukduran/yksmania/pull/49)

Bu grubun ardından **TYT-TUR-03** için çok anlamlılık ve eş seslilik örneklerinin gerçek ders kimlikleri karşılaştırılacak. Bir sözcüğün üç bağlamda okunması ve kalıbın yalın karşılığıyla sınanması o ayrı üniteye otomatik kapsam kazandırmaz.

### Kadıköy ders yerleşimi

13 Aralık 2026. 0.1115.0 arayüz adayı, #50 üzerindeki `a7939d0938016f287b90ed50fe8392520000fe68` kaydından ilerler. Yeni ders veya ünite sayılmaz. Koyu temada ana işlem turuncu, düşünme sorusu mavi çizgili. Diğer temalar kendi işlem renklerini korur. [Kaynaklar](../CREDITS.md)

- **Ders**. [Nefron](https://kaansavukduran.github.io/yksmania/#/lesson?id=nefron-isleyisi) dersinin ilk sayfasında 1360 pikselde metin solda ve şekil sağda. 430, 375 ve 320 pikselde aynı şekil metni izler. Anlatım sayfasının kendi genişliği belirleyicidir. “Tümünü gör” ve baskı tek sütunda kalır.
- **Gezinme**. Kayıt ve bağlantı simgeleri ile Ayarlar telefonda üstte. Tek menü, arayüz ve yazı boyutlarına göre daralır. Menüden F ile odağa geçerken içerik kilitli kalıyordu. Menü artık kapanır. Escape menü düğmesine döner. Ders seçicisinde TYT ve AYT yan yana kalır. Yüksek ölçekte satır değiştiren zamanlayıcının açılır paneli ekranın solundan taşıyordu. 770, 851, 1024, 1280 ve 1366 pikselde panel yeniden ölçüldü.
- **Sürüm ayrımı**. 0.1114.2 `f81dd6e65147d7d541dbfafe0148e2c2550e3834` için [CI](https://github.com/kaansavukduran/yksmania/actions/runs/47752500489), [Pages](https://github.com/kaansavukduran/yksmania/actions/runs/47761049390) ve [altı masaüstü dosyası](https://github.com/kaansavukduran/yksmania/releases/tag/v0.1114.2-alpha.1) doğrulandı. Cloudflare dağıtımı aynı kayıtta yeniden çalıştı. İki adreste 4 + 3 hece, ortak “aş” sesi, çözümlü kağıt, önceki sürümün notu ve yeni not çevrimdışı denetlendi.
- **Dört sahne**. #48 ana dal kaydı `6787ce7b3580dd8b9fcf911c341cd0df2d0bfc5d`. 0.1114.3 önizlemesinde nefron bilançosu 25’ten 15 mg/dk’ya indi. Bürette 24,9 / 25 / 25,1 mL için pH 3,70 / 7,00 / 10,30 okundu. Mercekte 2F, F ve F/2 denendi. Kesit tersine çevrildiğinde aynı noktanın yüksekliği değişmedi. Dört ders ve kağıt çevrimdışı açıldı. İki canlı adresin kabulü ayrıca kaydedilecek.
- **Arayüz kabulü**. 0.1115.0 için içerik denetimi ve üretim derlemesi geçti. Çevrimdışı önbellekte 584 varlık ve 80.324.496 bayt ölçüldü. Chromium’da ders, zamanlayıcı, çevrimdışı kayıt, puan, yazı tipi, odak ve menü için 27 senaryo geçti. [Gezinme ve okuma testleri](../tests/e2e/lesson-player-f3.spec.ts)

### Türkçe anlam atölyeleri

0.1115.1 adayı, [arayüz çalışmasının](https://github.com/kaansavukduran/yksmania/pull/51) `30c3e9ecb89b13d56176fa85c6e270748ea0f0c9` kaydına dayanır. **Konu Anlatımı → TYT → Türkçe** yolunu izle, konuyu aç ve **Atölye** menüsünden etkinliği seç. Sözcükte Anlam’da iki seçenek var. Menü başlığın güncel konumunu bulur. Okuma biçimin ve önceki ders kayıtların korunur.

| Etkinlik | Ders | Kağıt | Karşılaştırma |
| --- | --- | --- | --- |
| [TYT-TUR-03](anatomy/tyt-tur-03.md) | `sozcukte-anlam` | detail-266 | İkinci cümle değişince “çay” aynı anlamı koruyor mu? |
| [TYT-TUR-04](anatomy/tyt-tur-04.md) | `cumlede-anlam` | detail-268 | Hangi sayı kesin, hangisi yalnızca mümkün? |
| [TYT-TUR-05](anatomy/tyt-tur-05.md) | `paragrafta-konu` | detail-281 | Başlık, paragrafın hangi bölümünü dışarıda bırakıyor? |
| [TYT-TUR-06](anatomy/tyt-tur-06.md) | `yardimci-dusunce` | detail-271 | Son kanıt da çıkarıldığında hangi düşünce desteksiz kalıyor? |

13 Aralık 2026 yerel üretim denetimi

- İçerik denetimi ve derleme geçti. 584 çevrimdışı varlık 80.378.676 bayt tuttu. Dokuz dosyada 147 birim testi ve beş Chromium senaryosu geçti. [Ders ve kağıt bağlantıları](../tests/workshop-navigation.test.ts) · [Klavye ve çevrimdışı okuma](../tests/e2e/sense-pairs.spec.ts)
- Dört çizim 320, 375, 430 ve 1360 pikselde yatay sayfa taşması olmadan açıldı. İkinci tarayıcı kontrolünde TYT-TUR-01–06 etkinlikleri ve altı çözümlü kağıt çevrimiçi ve çevrimdışı yeniden açıldı. Bir ölçümde kağıt beş saniyede hazır olmadı. Aynı derlemede yeniden yükleme ve notu okuma geçti. Uzak CI ve her iki canlı site için ayrı kabul gerekiyor.
- Bağımsız incelemede bir teknenin denize açıldıktan sonra geri dönebileceği görüldü. Çizim artık yola çıkış anını açıklıyor. Çoğunluk yargısı, o an gerçekleşen olaya dayanıyor. Sözlükte ayraçlar iki yaprakta da okuma sırasına göre yer değiştiriyor. İki durum ilk denetimdeki testlere eklenip aynı girişlerden yeniden sınandı.

### Anlatım, ses ve yapı

[Arayüz](https://github.com/kaansavukduran/yksmania/pull/51) `0b2271e392b9e342ea6e988e28dc9efe89923d7f` ile [ilk dört etkinlik](https://github.com/kaansavukduran/yksmania/pull/52) `4512780e8fa1dd742723943e2b656633fd3543c1` bir arada sınandı. İkinci derlemede 80.379.207 bayt ve 584 önbellek varlığı ölçüldü. Menü, altı temada marka, kayıtlı konu konumu, yardım ve atölyeler için 10 Chromium senaryosu geçti.

0.1115.2 adayında **Konu Anlatımı → TYT → Türkçe** altında şu üç konuya girip **Atölye** bölümünü aç.

| Ders ve dayanak | Kopya Kağıdı | Etkileşim |
| --- | --- | --- |
| [Paragrafta anlatım biçimleri](anatomy/tyt-tur-08.md) | detail-277 | Örneği karşılaştırmayla değiştir. Yazarın amacının hangi cümlelerden anlaşıldığını bul. |
| [Ses bilgisi](anatomy/tyt-tur-09.md) | detail-250 | “Kitabı” ve “kitapta” biçimlerinde değişen harfin ekin mi, sözcüğün mü parçası olduğunu gör. |
| [Sözcükte yapı](anatomy/tyt-tur-10.md) | detail-251 | Davuldan davulcuya geç. “Davulcuları” biçimini iki cümlede karşılaştır. |

13 Aralık 2026 yerel üretim denetiminde üç ders ve kağıt çevrimdışı yeniden açıldı. İçerik denetimi, 13 dosyada 327 birim testi, ilerleme tablosu ve üç Chromium senaryosu geçti. Çizimlerde 320, 375, 430 ve 1360 pikselde yatay taşma görülmedi. Derlemede 584 varlık ve 80.413.829 bayt ölçüldü. Bu üç etkinliğin iki canlı adreste doğrulanması ve ilgili kazanımların kalan çalışmaları açık.

### Atölyeli konuları bul

0.1115.3 adayında **Konu Anlatımı → Atölyeli konular → Türkçe** yolunu izle. Sınavı değiştirdiğinde seçim korunur. Ders ve atölye adıyla arayabilirsin. Örneğin “davulcuya” yazınca Sözcükte Yapı dersi gelir. Soru setleri kendi bölümünde kalır.

| Konu | Ders ve kağıt | Öğrenci neyi deniyor? |
| --- | --- | --- |
| [TYT-TUR-11](anatomy/tyt-tur-11.md) | `isimler-isim-tamlamasi`, detail-252 ve `sifatlar`, detail-253 | Tamlayan değişince kapak hangi nesneye ait oluyor? Sıfatın yeri değişince hangi parça renkleniyor? |
| [TYT-TUR-12](anatomy/tyt-tur-12.md) | `zamirler`, detail-254 ve `zarflar`, detail-255 | “Ne” sorusuna karşılık olarak ad mı, neden mi gerekiyor? |
| [TYT-TUR-13](anatomy/tyt-tur-13.md) | `edat-baglac-unlem`, detail-256 | “İle” iki özneyi mi bağlıyor, kullanılan aracı mı belirtiyor? Ünlem değişince anlatıcının tepkisi ne oluyor? |

13 Aralık 2026 kontrolü

- [İlk dört atölyenin CI sonuçları](https://github.com/kaansavukduran/yksmania/actions/runs/49054042401) dört çizimin etkileşimli tablo olarak kaydedildiğini gösterdi. Tablolarda başlık ve hücre denetimleri korundu. Çizimlere ders, kağıt, etiket ve kontrol denetimi eklendi. [#52](https://github.com/kaansavukduran/yksmania/pull/52) `247f5b6dba830d1719b4da48ebc5d83493a19602` için aynı iki dosyada 4.198 test geçti.
- [#53](https://github.com/kaansavukduran/yksmania/pull/53) `8c1a374004a257cc5a59e9eb4b83fd1532a8fdc0` ile çizimlerin hem derste hem kağıtta sayılması korundu. Ses bilgisinde ilk denemenin cevabını gösteren “kitap” örneği girişte “kalem” olarak değişti. Çözümlü kağıtta kitap örneği korunuyor. Çevrimdışı akış yeniden geçti.
- 0.1115.3 uygulama ağacı `33b4e4fb` için dokuz dosyada 4.270 birim testi, içerik denetimi ve üretim derlemesi geçti. 584 varlık 80.450.224 bayt. Beş yeni dersin 320, 375, 430 ve 1360 pikselde toplam 20 ölçümünde yatay taşma görülmedi. Altı Chromium senaryosu filtreyi, iki sınavın atölye listesini, çevrimdışı dersleri, kağıtları ve öğrenme kayıtlarını denetledi.
- Toplam 19 ders adresinde 20 etkinlik bağlantısı var. İki ders aynı “ne” alıştırmasını paylaşır. Etkinlik bağlantıları, güncel PDF veya tamamlanmış ünite sayısı olarak sayılmaz. Adayların tam CI ve iki üretim kabulü ayrı izlenir.

### 0.1114.3 yayın kabulü · 13 Aralık 2026

[PR #48](https://github.com/kaansavukduran/yksmania/pull/48) ana dal kaydı `6787ce7b3580dd8b9fcf911c341cd0df2d0bfc5d`. [CI](https://github.com/kaansavukduran/yksmania/actions/runs/49051513831) ve [masaüstü yayını](https://github.com/kaansavukduran/yksmania/actions/runs/49055903675) geçti. Etikette altı dosya var. Cloudflare üretiminde dört ders ve dört Kopya Kağıdı çevrimiçi açıldı, 0.1114.2 deneme notu çevrimdışı korundu. [Pages işlemini](https://github.com/kaansavukduran/yksmania/actions/runs/49055894916) ve canlı dersleri ayrıca doğrula.

### Fiil atölyeleri · 0.1115.4 adayı

| Konu | Derste ve kağıtta | Deneme |
| --- | --- | --- |
| [TYT-TUR-14](anatomy/tyt-tur-14.md) | `fiiller`, detail-257 | İki halkada altı kip ve altı kişiyi eşleştir. Aynı çekimi zaman sözüyle yeniden yorumla. |
| [TYT-TUR-15](anatomy/tyt-tur-15.md) | `ek-fiil`, detail-259 ve `fiilimsiler`, detail-260 | Perdenin durumunu hareketinden ayır. Fiilimsinin cümlede bağlandığı sözü izle. |
| [TYT-TUR-16](anatomy/tyt-tur-16.md) | `fiilde-cati`, detail-258 | Uçurtma onarımını etken ve edilgen cümlelerle anlat. Özneyle işi yapanı karşılaştır. |

Dört ders ve karşılık gelen kağıtlar çevrimdışı sınandı. İçerik denetimi, dokuz dosyada 4.275 test, ilerleme üretimi ve dört Chromium senaryosu geçti. 320, 375, 430 ve 1360 pikselde 16 ölçümde yatay taşma görülmedi. Üretim derlemesi 584 varlık, 80.485.531 bayt. Atölyeler öğrencinin bağımsız başarı kaydını değiştirmez. Bu sayılar dört dersin etkinliklerine ait. Ana dalın ve iki üretim adresinin kabulü ayrıca gerekir.

### Cümle atölyeleri · 0.1115.5 adayı

| Konu | Derste ve kağıtta | Deneme |
| --- | --- | --- |
| [TYT-TUR-17](anatomy/tyt-tur-17.md) | `cumlenin-ogeleri`, detail-261 | Tepsinin kimden kime geçtiğini takip et. Her iki cümledeki beş ögenin sınırlarını bul. |
| [TYT-TUR-18](anatomy/tyt-tur-18.md) | `cumle-turleri`, detail-262 | Vapur biletinde yüklemi taşı. Yer, tür ve olumluluk değişimlerinde hangi sınıflandırma sabit kalıyor? |
| [TYT-TUR-19](anatomy/tyt-tur-19.md) | `anlatim-bozukluklari`, detail-265 | Sulama kaydını değiştirmeden “sadece” sözcüğünü kişiyle ya da çiçekle ilişkilendir. |

13 Aralık 2026 yerel denetimi. İçerik denetimi, dokuz dosyada 4.283 test, ilerleme üretimi ve dört çevrimdışı Chromium senaryosu geçti. Üç ders ve çözümlü kağıt aynı modelleri kullanıyor. 320, 375, 430 ve 1360 pikselde 12 ölçümde yatay taşma görülmedi. Çevrimdışı paket 584 varlık, 80.521.178 bayt. CI ve iki canlı yayını ayrıca doğrula.

### Yazım, noktalama ve veri okuma · 0.1115.6 adayı

| Konu | Derste ve kağıtta | Deneme |
| --- | --- | --- |
| [TYT-TUR-20](anatomy/tyt-tur-20.md) | `yazim-kurallari`, detail-263 | Daldaki çiçekle kumaşın rengini karşılaştır. Ayrı ve bitişik yazımın gerekçesini bul. |
| [TYT-TUR-21](anatomy/tyt-tur-21.md) | `noktalama-isaretleri`, detail-264 | Virgülü taşı. İşi yapan kişi ve söz grupları nasıl değişiyor? |
| [TYT-TUR-22](anatomy/tyt-tur-22.md) | `metin-tablo-gorsel-yorumlama`, detail-282 | Gazetedeki iddiaya karşılık gelen iki hücreyi seç. Veri eksikliğiyle sıfırı ayır. |

Konu Anlatımı → Atölyeli konular → “davulcuya” yolunda ders başlığı dersi, altındaki bağlantı doğrudan atölyeyi açar. Geri döndüğünde sınav, arama, açık ders ve klavye odağı korunur. Atölye bağlantısını açmak son okunan sayfayı değiştirmez. Büyük yazıda menü sözcüklerini bölen iç boşluk ve dar ekranda tek başına satıra düşen ok düzeltildi. Tablo etkinliğinde 270 piksele sığmayan 295 piksellik seçim kutusu yerini satıra uyabilen üç düğmeye bıraktı.

13 Aralık 2026 üretim derlemesinde 584 çevrimdışı varlık, 80.547.404 bayt. İçerik ve tip denetimleri, dokuz dosyada 4.277 test ve 15 Chromium senaryosu geçti. 320 pikselde %200 arayüz ve %150 yazıyla menüde bölünen sözcük kalmadı. Üç yeni atölye 320, 375, 430 ve 1360 pikselde yatay taşma olmadan açıldı.

[Atölye çizelgesi](anatomy/atolyeler.csv) her kayıtta ders, etkinlik ve kağıt adresini birlikte verir. 29 dersin 30 bağlantısından 25’i TYT Türkçededir. İki ders aynı çalışmayı paylaşır. TYT-TUR-01 ile TYT-TUR-22 arasındaki her başlığın bir etkinliği var. Bütün kazanımların, PDF sayfalarının ve yayınların tamamı için ayrı kanıt gerekir. Önceki ekran ölçümleri tarihsel olarak korunur.

### İki canlı yayının kontrolü · 0.1114.3

13 Aralık 2026. [#48](https://github.com/kaansavukduran/yksmania/pull/48) · `6787ce7b3580dd8b9fcf911c341cd0df2d0bfc5d` · [CI](https://github.com/kaansavukduran/yksmania/actions/runs/49051513831) · [Masaüstü paketleri](https://github.com/kaansavukduran/yksmania/actions/runs/49055903675)

| Ders ve Kopya Kağıdı | GitHub Pages | Cloudflare Pages | Ölçüm |
| --- | --- | --- | --- |
| Nefron, detail-320 | [Açıldı](https://kaansavukduran.github.io/yksmania/#/lesson?id=nefron-isleyisi) | [Açıldı](https://yksmania.pages.dev/#/lesson?id=nefron-isleyisi) | Geri emilim 80’den 90 mg/dk’ya çıkınca atım 25’ten 15 mg/dk’ya indi. |
| Titrasyon, detail-435 | [Açıldı](https://kaansavukduran.github.io/yksmania/#/lesson?id=ayt-titrasyon) | [Açıldı](https://yksmania.pages.dev/#/lesson?id=ayt-titrasyon) | 24,9 / 25 / 25,1 mL ile eşdeğerlik noktasının iki yanı karşılaştırıldı. |
| İnce kenarlı mercek, detail-136 | [Açıldı](https://kaansavukduran.github.io/yksmania/#/lesson?id=mercekler) | [Açıldı](https://yksmania.pages.dev/#/lesson?id=mercekler) | Cisim 2F, F ve F/2 konumlarına taşındı. |
| İzohips, detail-76 | [Açıldı](https://kaansavukduran.github.io/yksmania/#/lesson?id=harita-bilgisi) | [Açıldı](https://yksmania.pages.dev/#/lesson?id=harita-bilgisi) | A ve B yükseklikleri yer değiştirdi. |

Her alan adında sürüm dosyası ayrı okundu. Chromium’da her ders ve kağıt aynı adreste ağ kapalıyken yeniden açıldı. Bir önceki sürümde o sitede saklanan deneme notları korundu. İki sitenin kayıtları birbirinden bağımsız.

### Sayı atölyeleri · 0.1115.7 adayı

| Başlık | Derste ve kağıtta | Sınanacak ayrım |
| --- | --- | --- |
| [TYT-MAT-01](anatomy/tyt-mat-01.md) | `temel-kavramlar`, 194 | Kesri ve kökü aynı eksene taşı. Tanımsız bir ifadeye nokta çizilmez. |
| [TYT-MAT-02](anatomy/tyt-mat-02.md) | `tek-cift-isaret`, 195 ve `ardisik-sayilar`, 196 | Zıt işaretli birimleri eşleştir. Ardışık toplama bir blok ekle. |
| [TYT-MAT-03](anatomy/tyt-mat-03.md) | `sayi-basamaklari`, 199 | Bir boncuğu taşımakla 10 birliği bir onluğa çevirmeyi ayır. |
| [TYT-MAT-04](anatomy/tyt-mat-04.md) | `asal-sayilar`, 197 ve `bolme-bolunebilme`, 200 | Aynı sayıda karoyla dikdörtgen kur, artanları say. |
| [TYT-MAT-05](anatomy/tyt-mat-05.md) | `ebob-ekok`, 201 | İki şeridi kalansız kes. 6 ve 9 saniyelik ritimlerde başlangıçtan sonraki ilk ortak vuruş 18. saniyededir. |
| [TYT-MAT-06](anatomy/tyt-mat-06.md) | `rasyonel-sayilar`, 202 | Şeridi üç kez katlayıp bir bölü sekizi 0,125 ile eşleştir. |

13 Aralık 2026. 14 dosyada 4.299 test, içerik ve tip denetimleri, 584 varlıklı üretim derlemesi (80.610.601 bayt) ve 18 Chromium senaryosu geçti. Sekiz derste 320, 375, 430 ve 1360 pikselde 32 ölçümde taşma yok. İlk denemede kesir sürgüsü iki piksel taşıyordu. Tarayıcının varsayılan kenar boşluğu kaldırıldı. Büyük yazıda “Çalışmaya başla” düğmesinde ilk sözcüğün bölünmesi iç boşluk daraltılarak düzeltildi. Aynı plan sayfası 320 pikselde %200 arayüz ve %150 yazıyla tekrar sınandı. Çalışma dalındaki bu ölçümler iki canlı adresin kabulünden ayrı tutulur.

### Denge, aralık ve uzaklık · 0.1115.8 adayı

| Başlık | Ders ve kağıt | Kontrol |
| --- | --- | --- |
| [TYT-MAT-07](anatomy/tyt-mat-07.md) | `birinci-dereceden-denklemler`, 203 | İki kefeden aynı ağırlığı çıkar. Yalnız bir kefeden alırsan denge bozulur. Bir kefede yalnız kutular, ötekinde yalnız ağırlıklar kalınca böl. |
| [TYT-MAT-08](anatomy/tyt-mat-08.md) | `basit-esitsizlikler`, 204 | Sınırları sürükle. Bir noktayı, boş kümeyi ve tam sayı içermeyen aralığı ayır. |
| [TYT-MAT-09](anatomy/tyt-mat-09.md) | `mutlak-deger`, 205 | Cetvelin sıfırını kaydır. İşaretlerin koordinatları değişir, aralarındaki uzaklık sabit kalır. |

13 Aralık 2026. 9 dosyada 4.294 test ve beş Chromium senaryosu geçti. Derleme 584 çevrimdışı varlık ve 80.640.169 bayt içeriyor. Üç ders ve kağıdı çevrimdışıyken sınandı. 320, 375, 430 ve 1360 pikselde sayfada yatay taşma yok. Cetvelin hareket payı için çizilen dış rakamların görünür alanın dışında kaldığı ölçüldü. Görünür cetvel SVG kesitiyle sınırlı. Kayıtlar, yayın ve konu kapsamı ayrı izleniyor.

### Kuvvet ve alan · 0.1115.9 adayı

- [TYT-MAT-10](anatomy/tyt-mat-10.md) · Üslü sayılar (206) ve bilimsel gösterim (207) ortak basamak cetvelini kullanır. Üs −1’den 1’e geçerken fark 2 olur. Değeri sabit tutmak için katsayı 100’e bölünür. Çözümlü kağıtta iki deney karşılaştırılır.
- [TYT-MAT-11](anatomy/tyt-mat-11.md) · Köklü sayılarda (208) 10 cm²’lik tek karenin kenarı 31 ile 32 mm arasındadır. Dört tanesini kare oluşturacak şekilde birleştir. Yeni kenar 63 ile 64 mm arasındadır.
- [TYT-MAT-12](anatomy/tyt-mat-12.md) · Çarpanlara ayırma (221) çalışmasında 8 uzun karo iki kenara dağıtılır. 15 birim kare 3 × 5 köşeyi, 16 birim kare 4 × 4 köşeyi doldurur. Şekilde x bir uzunluktur. Özdeşlik her gerçek x için geçerlidir.

13 Aralık 2026. 9 dosyada 4.305 test ve beş Chromium senaryosu geçti. 584 çevrimdışı varlık, 80.667.781 bayt. Dört derste 320, 375, 430 ve 1360 pikselde 16 ölçüm yapıldı. Yatay taşma görülmedi. Üç atölyenin çevrimdışı işlemleri ve kağıtları sınandı. Arşiv ve iki canlı yayının kabulü ayrı izlenir.

### Atölye ile Kopya Kağıdı arasında · 0.1115.10 adayı

Konu Anlatımı → Atölyeli konular → Birinci dereceden denklemler → Terazide kutuyu yalnız bırak. Yalnız soldan bir kutu al. **Kopya Kağıdı ile karşılaştır** başlığının altındaki dört denge resmini incele. Paneli kapatınca terazinin denemeden kalan dengesizliği ve seçimin korunur. Tam kağıdı açmak ayrı bir sayfaya götürür. Kağıtta **Atölyede dene** aynı başlığa döner ve yeni bir deneme başlatır. Kendini sına modunda örnek ve bağlantısı gizlenir.

| Başlık | Ders ve kağıt | Öğrenme kontrolü |
| --- | --- | --- |
| [TYT-MAT-13](anatomy/tyt-mat-13.md) | `oran-oranti`, 209 | 12 L öz ve 20 L suya yalnız 8 L su eklemekle 3 L öz ve 5 L su eklemeyi karşılaştır. |
| [TYT-MAT-14](anatomy/tyt-mat-14.md) | `sayi-problemleri`, 210 ve `kesir-problemleri`, 211 | Kalandan bütünü bul. Eşit kasalarla tam 12 fide göndermenin mümkün olup olmadığını denetle. |
| [TYT-MAT-15](anatomy/tyt-mat-15.md) | `yas-problemleri`, 212 | Tamamlanmış yaşlar arasındaki fark 4 ile 5 arasında değişirken gerçek fark 54 ay kalır. |

13 Aralık 2026. Dokuz dosyadaki 4.314 test ve yedi Chromium senaryosu geçti. 320, 375, 430 ve 1360 pikselde dört yeni dersi ölçtük. Dersin içindeki deneme, kağıt çizimleri, klavye, çevrimdışı açılış ve eski öğrenme kayıtlarını kontrol ettik. İlk eşzamanlı tip denetimi bellek sınırına takıldı. Ayrı tekrarda içerik ve tür denetimi geçti.

İlk görsel taramada yedi bağlantıda kenar veya çizgi sorunu çıktı. Fiil çarkında 36 çekimi 320, 375 ve 1280 pikselde ayrı denedik. Uzun ekler için dış halkadaki yazıların merkezini değiştirdik. Ayrık çizgileri tek yol olarak veren diyagramlarda ölçüm bu parçaların arasını birleştiriyordu. Bunun için sınırları ayrı çizdik. Cetvelde görünür pencereye sığan 13 etiket kaldı. Aynı SVG denetimi, çalışma ve karşılaştırma açıkken 49 bağlantının üçer genişliğinde geçti. Dar ölçekte aralık etiketlerinin kenar payı ayrıca artırıldı.

### Değişen taban, şeker miktarı ve konum · 0.1115.11 adayı

TYT-MAT-16–18 için yüzde, kâr ve zarar, faiz, karışım ve hız dersleri aynı veriden şekli ve açıklamayı üretir. Öğrenci zamdan sonra hangi tutarın esas alındığını, şeker oranına hangi kütlenin katkı yaptığını ve gecikmeli kalkan aracın buluşma noktasını görür. Her sahnede ayrı çözümlü kağıt var.

Yerel üretim derlemesi, denetim ve 4.343 birim testi geçti. Şeker oranı yazımı ve başlangıçta konum ile grafik arasında fark yaratan geçiş düzeltildi. Dört genişlikte 20 düzen kontrolü yapıldı. Dar ekranda konum eksenindeki etiket aralığı düzeltildikten sonra altı dersin üç genişlikte açık karşılaştırması geçti. İlk tarayıcı turunda çevrimdışı yenilemede Türkçe çizimi bir kez beş saniyede görünmedi. Beklenti değişmeden dört izole tekrar ve aynı dokuz test birlikte geçti. İlk gecikmenin nedeni kesinleşmedi. Uzak doğrulama ve ana dal yayını ayrı izleniyor.

### İş, debi, grafik ve bağlaçlar · 0.1115.12 adayı

TYT-MAT-19–21. Dört derste duvar alanını, depodaki suyu, yağmur grafiğini ve doğruluk tablosunu dene. Havuz uygulaması ek bir modeldir. [Program kapsamı](anatomy/tyt-mat-19.md) bu ayrımı açıklar. İlk açılışta B kapalı. Öğrenci ikinci boyacıyı çalıştırarak veya ikinci girişi açarak farkı ölçer.

Üretim derlemesi 587 dosya ve 80.759.116 bayt. İlk uygulamada tahmin satırı sabit çizim dizinini de istiyordu. Düzeltme sonrası Sözcükte Yapı doğrudan atölye bağlantısında üç çevrimdışı yenilemede etkileşimli bileşen yüklendi, sabit dizin istenmedi. Önceki sürümde üç denemenin her birinde 4.979.668 baytlık dizin de istenmişti. Toplam çevrimdışı önbellek ayrı ölçülür.

İlk denetim iki sahnede tüm düğmelerin seçili başladığını, büyük yazıda bağlaç sütununun 3 piksel taştığını, iki grafikte etiketlerin yaklaştığını buldu. Başlangıç durumu, sütunlar ve etiketler düzeltildi. Aynı kontroller, 4.346 birim testi ve beş tarayıcı senaryosu geçti. Açık karşılaştırma paneliyle 12 yerleşim kontrolü geçti.

### Kümelerden ters işleme · 0.1115.13 adayı

TYT-MAT-22–25 için beş ders ve altı bağlantı. İki ders önceki atölyesini koruyor. Fonksiyonlar dersinde hem girdi grafiği hem iki işlemi ters sırayla geri alma var. [Mevcut ders köprüsü](anatomy/tyt-mat-25.md) yeni bir TYT konu kaydı sayılmıyor.

İlk derlemede küme anahtarları geniş bir dizge tipine dönüşüyordu. İkililerin tipleri korundu. İşaretli hücrede yeni bir görsel rolü iki çizimi dört gibi gösterdi. Sembolü ekran okuyucuya metinle verdik, iki çizim ve iki adlandırılmış hücreyi ayrı ayrı denetledik. Denetim, üretim derlemesi, 4.334 birim testi, 6 tarayıcı senaryosu ve üç genişlikte sekiz bağlantının 24 açık karşılaştırması geçti. 587 çevrimdışı dosya ve 80.794.801 bayt.

### Sayma, veri ve cebir · 0.1115.14 adayı

TYT-MAT-26–31 önerileri 11 ayrı derste. Dördü kukla dizileri, diğerleri baskı seçimleri, binom katsayıları, vitray olasılığı, ortanca, polinom, ikinci derece denklem ve parabol. Polinom ve son iki grafik mevcut AYT kayıtlarına bağlı. Parabolde 21 ayarın 2.121 örnek noktası bağımsız hesapla karşılaştırıldı. Öğretim sınırları ve kaynaklar her başlığın dosyasında.

İlk denetimde eksik örnek başlığı, dört kukla sahnesinde seçim karşılaştırmasının eksikliği ve dar ekrandaki numara boşluğu bulundu. Başlangıç ile kalan seçenek sayısını karşılaştıran kontrol eklendi. Doğrudan atölye yeniden açılırken bu kez dersin kendisi yükleniyordu. Profilin okunmasını beklemeden ilgili ders ve atölyenin yüklenmesi başlatıldı. Denetim, üretim, 4.384 birim testi, aynı 9 tarayıcı senaryosu, 44 düzen ve 33 açık karşılaştırma geçti. 587 çevrimdışı dosya, 80.847.982 bayt.

[#52 uzak denetiminde](https://github.com/kaansavukduran/yksmania/actions/runs/49059005546/job/150908810830) İslam ve Bilim dersine çevrimdışı dönüşte geri bildirim zaman aşımı görüldü. 63b1655b08d67bd14570a9ce322c523d7e035cb2 kaynak arşiviyle üç yerel tekrarın üçü geçti. Uzak başarısızlık henüz kapanmadı.

### TYT-GEO-01–06 · 0.1115.15 adayı

Beş ders ve Kopya Kağıdı’nda altı deney var. Öğrenci önce ışının yönünü değiştirir, sonra paralellik koşulunu bozup açıların neden değiştiğini görür. İç açıları bir doğruya taşır, iki çemberin kesişmesi için gerekli kenar sınırlarını bulur. Dik üçgen dersinde yüksekliği sürükleyip 7–24–25 üçgenini kurabilir. İkinci deneyde gönye büyürken kenar oranını izler. [Çizelge](anatomy/atolyeler.csv) 76 derste 81 bağlantıyı listeliyor. Bu sayılar PDF kapanışı veya canlı ders sayısı vermiyor.

İlk denetimde yükseklik cetvelinde seçili ölçünün erişilebilir durumu eksikti. Ölçüyü hem çerçeve hem de aria-pressed ile gösterdik. Yerelde check, 4.376 hedef testi, üretim derlemesi (587 dosya), 8 tarayıcı senaryosu, 5 derste 20 genişlik ölçümü ve 6 çizimin 18 karşılaştırma görünümü geçti. Dar ekranda klavye, sürükleme, çevrimdışı çözüm ve kayıt koruması sınandı.

[Önceki adayda](https://ef77a9fb.yksmania.pages.dev/#/lesson?id=ayt-ikinci-dereceden-denklemler&workshop=%C4%B0ki%20k%C3%B6k%20hangi%20anda%20birle%C5%9Fir%3F) 375 pikselde menüden AYT aramasına, parabolün iki, bir ve sıfır gerçek köküne ve çevrimdışı kağıda kadar erişim doğrulandı. Türkçe atölyeleri eklendikten sonra eski tarayıcı testi hâlâ dört soru bekliyordu. İki derste eski dördü ve yeni beşinciyi ayrı ayrı, metin ve sırayla denetleyen senaryo 0.1115.2, 0.1115.3 ve bu adayda yerelde geçti. 0.1115.2–14 arasındaki dallar birleşmeden önce aynı testi ve kendi CI sonuçlarını doğrula.

### TYT-GEO-07–10 · 0.1115.16 adayı

Aydıngerde çakışma, dört üçgen merkezi, direk ve gergi telinde açıya göre kenar seçimi, sabit tabanda alan. Her derste etkileşimli deney ve çözümlü kağıt mevcut. Alan deneyinde önceki ölçümün kesikli çizimini aç, tepeyi hareket ettir ve iki şekli karşılaştır. Taban 8 cm iken yüksekliği 4 cm’den 6 cm’ye değiştirince alan 16 cm²’den 24 cm²’ye çıkar.

İlk derlemede gergi telindeki kenar adlarının türü genişliyordu. Okuma modeli artık kenar bilgisini koruyor. 1280 pikselde tepenin x = 4, h = 2 konumunda C harfine ilk üçgenin kenarı değdi. Etiketi her iki tepenin üstüne aldık, aynı konuma klavyeyle dönüş ve iki ayrı karşılaştırma çiziminin koordinat denetimini ekledik. 4.378 test geçti. Etiket düzeltmesinin ardından ilgili 4.344 test, check, üretim derlemesi, altı tarayıcı akışı ve 12 karşılaştırma görünümü geçti. [Çizelge](anatomy/atolyeler.csv) 80 derste 85 giriş gösteriyor. Fiziksel PDF ve sunucu kabulü ayrı izleniyor.

### Atölye araması · 0.1115.17 adayı

0.1115.14 önizlemesinde TYT seçiliyken “İki kök hangi” yazıldığında hiç eşleşme görünmüyordu. AYT’yi elle seçince ders açılıyordu. Artık seçili sınavda eşleşme yoksa diğer sınavdaki gerçek atölye adı, ders ve bağlantısı birlikte sunuluyor. Uygulama öğrencinin sınav seçimini değiştirmiyor. Aynı sınavda başlık eşleşince de doğrudan bağlantı çıkıyor. Soru listesi aramaları ayrı kalıyor.

320 pikselde çevrimdışı klavye ile ders açma ve geri dönüş denendi. Arama, sınav, atölye filtresi ve odak korundu. Olmayan başlık için boş durum, öğrenme verisine dokunmama ve kağıtla karşılaştırma doğrulandı. Check, 89 hedef testi, 3 tarayıcı akışı ve 587 dosyalı derleme geçti. Bu değişiklik ders veya PDF sayısını artırmıyor.

### TYT-GEO-11–16 · 0.1115.18 adayı

Çokgeni elle üçgenlere ayır. Mafsallı dörtgende paralellik, diklik ve kenar eşitliği koşullarını üç derste değiştir. Çemberde açının gördüğü yayı belirle. Daireyi dilimlere ayırıp yeniden diz. Kare piramidi katlayıp iki kesiti karşılaştır. İki durağın arasındaki eğimi ve uzaklığı ölç. Sekiz dersin sekiz Kopya Kağıdı’na çözümlü çizimler eklendi. Eski dilim çiziminde dilimler arasında kalan aralık gerçek kiriş uzunluğu ve merkez uzaklığıyla düzeltildi.

Yerel check, 4.402 hedef testi, 9 tarayıcı akışı, 32 ekran genişliği ölçümü ve 24 karşılaştırma görünümü geçti. Üretim derlemesinde 587 dosya 80.986.875 bayt. 88 ders, 93 atölye bağlantısı var. Geometride 16 kimliğin her birinde en az bir atölye çalışıyor. Bir üniteye bir atölye eklenmesi tam kapsam kanıtı sayılmaz. Özellikle [dilimlerde](anatomy/tyt-geo-14.md) Arşimet yöntemi ve [cisimlerde](anatomy/tyt-geo-15.md) diğer tabanlar, prizmalar ve dönel cisimler açık.

[#66 önizlemesinde](https://febf41dd.yksmania.pages.dev/#/lesson?id=tyt-geo-dik-ucgen-031&workshop=Y%C3%BCkseklik%20aya%C4%9F%C4%B1%20kay%C4%B1nca%20dik%20kenarlar%20nas%C4%B1l%20de%C4%9Fi%C5%9Fir%3F) mobil menü, klavye, 7–24–25 ve 15–20–25 karşılaştırması, çevrimdışı yeniden açılış ve kağıt geçti. Bu, 0.1115.15 önizlemesinin kanıtıdır. #53–65 adaylarındaki Türkçe hatırlama denetimleri güncellendi. Yeni kodlara ait doğrulamalar geçmeden bu dalları birleşmiş sayma.

### TYT-GEO-15 · Yarım küre ve oyuk silindir · 0.1115.19 adayı

[Kesit çalışması](anatomy/tyt-geo-15-kesit.md) altı seviyeyi tek hesapla çiziyor. Bağımsız denetimin ardından kesikli çemberin taban izi olduğunu açıkladık. Gerçek tarayıcıda yalnız yazıya bakmadan her seviyede dairenin yarıçapı, beş seviyede halkanın iç ve dış sınırları arasında 56’şar örnek noktanın dolgu durumu ve son seviyede çemberin dolgusuz oluşu sınandı. Kağıtta 250π/3 cm³ ve küre hacmine geçiş var.

Yerel check, 4.381 test, üretim derlemesi, dört çevrimdışı senaryo ve üç genişlikte karşılaştırma denetimi geçti. 89 derste 94 bağlantı. Katı cisimlerin yüzey alanları ve diğer piramit tabanları açık. TYT-GEO-15’in önceki notundaki dönel cisimler artık bu örneği içeriyor.

### TYT-FIZ-01–06 · 0.1115.20 adayı

- [01](anatomy/tyt-fiz-01.md) cetvel, [02](anatomy/tyt-fiz-02.md) yön, [03](anatomy/tyt-fiz-03.md) özkütle, [04](anatomy/tyt-fiz-04.md) kılcallık, [05](anatomy/tyt-fiz-05.md) konum ve hız grafikleri, [06](anatomy/tyt-fiz-06.md) sürtünme. Dört ders ve kağıda altı bağlantı eklendi. Çizelge 93 derste 100 bağlantı gösteriyor.
- Hareket denemesinde 30, 60 ve 120 Hz, gecikme, gizli sekmeden dönüş ve hız değişimi sınandı. Deneme saati başlangıçtan önce ilerleyip 1 saniye yerine 1,5 saniye gösterince Playwright saati girişten önce sabitlendi. Aynı beklentilerle üç saat denemesi ve on tarayıcı testi geçti.
- #63–70 adaylarında yeni atölyeler eski sıraları etkiledi. Eski konumları korumak için kümülatif ekler sona taşındı. Dört AYT matematik örneğine sekiz gerekçeli seçenek eklendi. Faktöriyel kağıdında önceki metin korunup yeni örnek ayrı başlığa alındı. Yeni sayfa, tablo ve örnek sırası denetimleri eklendi. Kümeler ve üç fizik dersinde eski adımlardan geri dönüş sınandı.
- İlk check, son derleme (587 çevrimdışı dosya), son konum denetimi 4.577, faktöriyel sırası dahil 4.574 birim testi ve 12 tarayıcı senaryosu geçti. Birim kümeleri örtüşür. Adayın uzak kabulü açık.
- 0.1114.4 ana dal CI 49059586964, Release 49069170886 ve Cloudflare kabulü geçti. Önceki sürüm notu korundu. Kökün anlamı dersi ve kağıdı çevrimiçi ve çevrimdışı doğrulandı. 13 Aralık 05.15 UTC itibarıyla Pages 49069154114 kuyrukta.

### TYT-FIZ-07–12 · 0.1115.21 adayı

- [İş ve güç](anatomy/tyt-fiz-07.md), [ısı alışverişi](anatomy/tyt-fiz-08.md), [hâl değişimi ve genleşme](anatomy/tyt-fiz-09.md), [yük dağılımı](anatomy/tyt-fiz-10.md), [elektrik ölçümü](anatomy/tyt-fiz-11.md) ve [pusula](anatomy/tyt-fiz-12.md). Yedi ders ve kağıt. Yeni durgun elektrik örneği eski yedi örneğin arkasında.
- Önceki adayın [Cloudflare önizlemesinde](https://6ee2e716.yksmania.pages.dev/#/courses) 3668126e kaynağıyla ana menüden hareket kaydı arandı. 3 s anında aynı konumda +2 ve −2 m/s görüldü. Ağ kesilince yeniden açılan ders ve kağıt aynı ölçümü korudu.
- İlk tam test 9.654 geçti, 2 kaldı. Pusula ve genleşme eklerini ve faktöriyel kağıdındaki ayrı kukla başlığını önceki tablo ve örneklerle birlikte sıralı doğruladık. Bu iki dosya dahil 22 dosyada 4.610 test, yeni derleme ve 10 çevrimdışı tarayıcı akışı geçti. Bu sonuç tam paketin yeniden geçtiği anlamına gelmez.
- #60 üzerindeki ek fiil testinde ekran okuyucu adı görünen yüzdeyi içermiyordu. 320 pikselde arayüz %200 ve metin %150 ile aynı hata yeniden üretildi. Dört düğmede ad görünen kare ve yüzdeyle başlıyor. Aynı senaryo ile çevrimdışı dört kare denetimi geçti. #55 ve sonrasına aynı iki dosya taşındı.
- 0.1114.4 Pages işi 13 Aralık 05.26 UTC itibarıyla çalışıyor. Bu adayın üretim kabulü açık.

### TYT-FIZ-13–20 · 0.1115.22 adayı

- Basınç, taşırma kabı, yay, su ve ses dalgaları, gölge, düzlem ayna, mercek ve prizma dersleri ayrı ayrı açılabiliyor. TTKB fiziksel sayfa 166 sınırına göre ayna sabit, öğrencinin göz konumu değişiyor. Ders ile kağıt aynı hesapları kullanıyor. 20 ana fizik başlığında en az bir bağlantı var. Alt konuların ve PDF’lerin tamlık kararı ayrı.
- Prizma sürgüsü 270 pikselde 2 piksel taşıyordu. Kenar payı düzeltildi. Dört kukla düğmesinin erişilebilir adı görünür metniyle eşleştirildi. 115 bağlantı, koyu normal ve açık büyük yazı koşullarında tekrar tarandı. 230 görünümde aynı denetimler temiz. Beş dosyada 4.437 odaklı test ve 14 tarayıcı senaryosu geçti. 587 dosyalık web paketi üretildi. Uzak CI ve iki üretim yayını bekliyor.

- Tam yerel koşuda 9.695 test geçti. İki eski test örnek ve grafik sırasının sonuna yeni etkinlikleri katmıyordu. Önceki bütün örnek, çözüm adımı ve grafik denetimlerini koruyarak son sıralarına yeni kayıtları ekledik. Aynı iki dosyayla iki ilgili atölye yeniden sınandı, 10 test geçti. Bu tekrar tam koşu yerine sayılmaz.

### TYT-KIM-01–06 · 0.1115.23 adayı

- Bugün ekranında **Atölye bul** doğrudan filtrelenmiş ders listesine gider. Normal giriş ayrı kalır. Çevrimdışı arayıp bir derse girme, geri dönüşte seçimi koruma ve filtreyi kaldırma sınandı. Yeni ana ekranın 320, 375, 430 ve 1280 piksel, yedi görünüm ve iki ölçek birleşiminde 56 yerleşim kontrolü geçti.
- Altı konuya gözlem kayıtları, tehlike simgeleri, hidrojen çizgileri, iyonlaşma, molekül çiftleri ve atom takibi eklendi. Kayıt gizliyken demir adıyla kütlesinin ayrımı, sıfır enerjili foton sınırı ve polar bağda elektron yoğunluğu bağımsız incelemede düzeltildi. Kaynak ve sınırlar [01](anatomy/tyt-kim-01.md), [02](anatomy/tyt-kim-02.md), [03](anatomy/tyt-kim-03.md), [04](anatomy/tyt-kim-04.md), [05](anatomy/tyt-kim-05.md), [06](anatomy/tyt-kim-06.md) kayıtlarında.
- İki sürgünün dar ekran taşması, tayfın kenar boşluğu ve şema etiketi denetimi düzeltildi. Aynı denetimler son sürümde geçti. 19 dosyada 4.525 odaklı test, 11 tarayıcı akışı ve altı etkinlikte üç genişlikte çizim denetimi. Check ve derleme geçti. 586 dosya, 81.223.608 bayt. Tam uzak testler ve iki yayın bekliyor. Bu ölçüm PDF tamlık sayacı değildir.

### TYT-KIM-07–17 · 0.1115.24 adayı

- Su örneğine ısı verirken 0 °C sabit kalabilir. 12 işaretin 9’u buzu gösterirken iki adım sonra 3’ü buzu gösteriyor. Öğrenci aynı termometre değerinde erimeyi, ısı aktarımının yönünü ve faz paylarını karşılaştırabiliyor. Bağımsız incelemenin ardından işaret sayısıyla örnekteki molekül sayısı arasındaki farkı belirginleştirdik. Diğer atölyeler su raporu, mol, korunma, denkleştirme, karışım, derişim, ayırma, polimer ve asit-baz okumasını içeriyor. İSKİ Kasım 2026 tablosundaki dokuz değeri ikinci incelemede kaynakla karşılaştırdık.
- [Derslere göre atölyeler](anatomy/atolye-kapsami.md) artık konu tablosu ile üretiliyor. 514 çalışma konusunun 125’inde 132 atölye bağlantısı var. 389 konuda bu tür bağlantı yok. TYT kimyada 17 ana başlığın her birinde en az bir örnek var. 55 çalışma konusunun 38’i için atölye eşleştirmesi açık.
- Önceki [arama ve kimya önizlemesinde](https://7dc75cb5.yksmania.pages.dev/#/today) 0.1115.23 sürüm kaydını, Bugün ekranından Lavoisier dersine klavyeyle geçişi, değişen gaz kayıtlarını ve çevrimdışı ders ile kağıdın yeniden açılışını kontrol ettik. Bu adresin kayıtları ana siteden ayrıdır.
- Yerel denetim ve derleme geçti. 4.568 hedefli test, 15 tarayıcı senaryosu ve 11 dersin dar ekran denetimi geçti. Derişim ve denklem atölyelerinde eksik seçimleri ekleyip aynı denetimleri yineledik. Bağımsız okuma sonrası ısı atölyesinin çevrimdışı akışı ve 4.316 hedefli test tekrar geçti. 586 çevrimdışı dosya, 81.323.040 bayt. Uzak CI ve iki ana site kabulü ayrıca bekliyor.

### TYT-BIO-01–06 · 0.1115.25 adayı

- Küstüm otu ile salyangozu karşılaştır, ışık ve su verilerinde geçerli kontrol çiftini seç, yaprak hücresinde koful hacmi ile turgor arasındaki ilişkiyi izle. Klorofildeki magnezyumu ve DNA’daki fosfatı bul. Molekül kartlarında yapı taşı ve bağları, etkinlik grafiğinde eğimi, vitaminlerde iki ayrı ipucunun kesişimini ve adeninli birimlerde şekeri ve fosfat sayısını incele. Sekiz ders ve sekiz karşılık gelen Kopya Kağıdı var. Bağımsız inceleme sonunda hemoglobinin her hem grubundaki demiri belirttik.
- [Atölye kapsamı](anatomy/atolye-kapsami.md) 514 çalışma konusunda 133 konu ve 140 bağlantı gösterir. 381 konuda bu bağlantı yok. Biyolojide 8/36 konu bağlı. Önceki ünitelerin alt hedefleri açık kalabilir. Örneğin karbonhidrat çiziminde lipit ve protein karşılaştırması bulunması o iki ayrı dersin görsel kabulünü kapatmaz.
- 4.510 hedefli test geçti. İlk tarayıcı turunda vitaminler kağıdını çevrimdışı yeniden açarken içerik 5 saniye içinde görünmedi. Süreyi ve beklentiyi koruyarak 13 akışın tamamını yeniden denedik, hepsi geçti. Yerel denetim ve son üretim derlemesi geçti. 586 çevrimdışı dosya, 81.385.188 bayt.
- [Önceki kimya önizlemesinde](https://075e9140.yksmania.pages.dev/#/lesson?id=maddenin-halleri&workshop=Ayn%C4%B1%20s%C4%B1cakl%C4%B1kta%20ne%20de%C4%9Fi%C5%9Fti%3F) 0.1115.24, Bugün sayfasından arama, çevrimdışı açılış, 0 °C’de 9 → 3 buz işareti ve kağıt doğrulandı. Isı ver düğmesinin köşe yarıçapı 0 piksel, komşu düğmeninki 20,8 pikseldi. Yeni karşılaştırma testi bu farkı yakaladı. Özel stili olmayan atölye denetimlerine tema stilini uyguladık. Son derlemede aynı test dahil altı ilgili akış ve 31 atölyenin 320, 375 ve 1280 pikselde çizim ve taşma kontrolü geçti.
- Ana dalda [#49](https://github.com/kaansavukduran/yksmania/pull/49) için [Pages](https://github.com/kaansavukduran/yksmania/actions/runs/49069154114) bekliyor. Yeni bir sürüme geçmeden önce ana dalı ve iki gerçek adresi denetle. Sırayı #50 ile sürdür. #51 arayüz değişikliğini içerir. Adayların önizleme bağlantıları ana siteyle yerel kayıt paylaşmaz. Özel kaynak defterinde yeni kapanış yapılmadı.
