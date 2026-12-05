import { ottomanStraitMapQuestion } from "../ottomanStraitMap";
import { rumeliContinuityQuestion } from "../rumeliSettlementContinuity";
import { frontierEvidenceQuestion } from "../frontierCoalitionEvidence";
import { settlementEvidenceQuestion } from "../settlementEvidence";
import { txt, type Question } from "../../domain/model";
import { node as n, type NarrativePack } from "./types";

export const ottomanPolitics: NarrativePack = {
  id: "osmanli-kurulus-siyaseti",
  topicId: "detail-233",
  subjectId: "tyt-tarih",
  title: "Beylikten devlete Osmanlı siyaseti: kuruluş, fetih ve kalıcılık",
  minutes: 55,
  source:
    "OGM 10. Sınıf Tarih Konu Özetleri: Kuruluşla İlgili Görüşler, Osmanlı–Bizans İlişkileri, Balkan Fetihleri, Türk Siyasi Birliğini Sağlama Faaliyetleri ve Fetret Devri, her biri PDF s.1 görsel okuması; Aurelia Beylikten Devlete Osmanlı Siyaseti PDF s.2–4. Kavramlardan türetilen özgün anlatım ve alıştırmalar; kaynak atıfları yeni doğrulanmış resmî soru kabul edilmez.",
  objectives: [
    "Kuruluşu açıklayan görüşleri olay bilgisinden ayır; çok nedenli açıklama kur.",
    "Bizans, Rumeli ve Anadolu siyasetlerini aynı kronoloji içinde farklı hedeflerle ilişkilendir.",
    "İskân, istimâlet, savaş, satın alma, çeyiz ve mirası somut kanıttan tanı.",
    "1402 Ankara yenilgisi ile 1402–1413 Fetret sürecini ve toparlanmayı birbirine bağla.",
  ],
  body: [
    {
      title: "Önce haritada üç ayrı soruyu kur",
      text: "Kuruluş dönemini yalnız padişah ve savaş listesi olarak okumak, bir beyliğin nasıl kalıcı bir yönetime dönüştüğünü açıklamaz. Kuzeybatı Anadolu’daki uç çevresi için ‘kimler, hangi koşullarda bir araya geldi?’; Rumeli için ‘geçiş ve fetih nasıl kalıcı oldu?’; Anadolu için ‘öteki Türk beylikleriyle hangi yollar kullanıldı?’ sorularını ayrı kur. Bu hatlar aynı yüzyılda birlikte işleyebilir. Batıya yönelmek, Anadolu siyasetinin tamamen bırakıldığı anlamına gelmez. Bir olayın hem askerî hem ekonomik hem de toplumsal sonucu olabilir; sorunun hangi boyutu istediğine bak.",
    },
    {
      title: "Uç ortamı bir fırsattır; tek başına açıklama değildir",
      text: "Türkiye Selçuklu otoritesinin zayıflaması, İlhanlı etkisi ve beyliklerin ortaya çıkışı Anadolu’da parçalı bir siyasi çevre oluşturdu. Bizans’ın taht mücadeleleri ve sınırdaki tekfurların merkezden görece bağımsız hareket etmesi, Osmanlıların çevresindeki güç ilişkilerini esnek kıldı. Uçtaki Türkmen savaşçıları, göçler, geçiş güzergâhları, yerel ittifaklar, esnaf ve derviş çevreleri de önemlidir. Coğrafya uygun diye büyümenin kendiliğinden gerçekleştiği söylenmez: liderlerin kararları, insan gücü, üretim ve kurumlar bu zeminde etkili olur. ‘Bizans zayıftı’ ile ‘yalnız Bizans’ın zayıflığı yeterliydi’ farklı yargılardır.",
    },
    {
      title: "Kuruluş tarihi ile kuruluş üzerine görüşü ayır",
      text: "Erken Osmanlı tarihi için kaynaklar sınırlıdır; olaylardan sonra yazılan kronikler ile çağdaş veya yakın dönem farklı kaynaklar eleştirel karşılaştırılır. Ders geleneğinde Osmanlı hanedanı Oğuzların Bozok kolu, Gün Han soyu ve Kayı boyu ile ilişkilendirilir; bu soy anlatısı, kuruluşun bütün ayrıntılarının tartışmasız kanıtlandığı anlamına gelmez. Paul Wittek gaza tezini öne çıkarır. Mehmet Fuad Köprülü, Anadolu Türk-İslam birikimiyle uç çevresinin çoklu toplumsal ve kurumsal etkenlerini vurgular. Halil İnalcık da gaza unsurunu tek başına yeterli görmeden kaynakları, göç ve nüfus baskısını, uç koşullarını birlikte değerlendirir. ‘Wittek neyi savundu?’ bir görüş sorusudur; ‘hangi savaş hangi gelişmeden önce oldu?’ bir olay sorusudur.",
    },
    {
      title: "Osman Bey: tekfurla yalnız savaşılmaz",
      text: "Osman Bey çevresinde alpler ve gaziler gibi uç savaşçıları bulunurken bazı yerel Bizans yöneticileriyle de iş birliği kurulabildi. Bir tekfurla ittifak, bütün Bizans’ın Osmanlılara bağlandığını göstermez. Başka bir tekfurla mücadele edilmesi de bütün yerel ilişkilerin sürekli düşmanca olduğu anlamına gelmez. 1302 Koyunhisar, Osman Bey’in Bizans kuvvetlerine karşı başarısıyla siyasi ağırlığının arttığı bir dönüm noktasıdır. Fethedilen şehirlerin çevresini denetlemek, yardım ve iaşe hatlarını kesmek, kuşatma ve anlaşma gibi farklı araçlar kullanılabildi. Olayı okurken yerel aktör ile merkezî devleti, kısa süreli ittifak ile kalıcı bağlılığı ayır.",
    },
    {
      title: "Şehir almak, yönetim kapasitesi kazanmaktır",
      text: "1326’da Bursa’nın Orhan Bey döneminde alınması, yalnız haritada bir alanın boyanması değildir: şehir, pazar ve üretim ağıyla yönetim için yeni imkânlar sunar. 1329 Palekanon/Maltepe başarısı Bizans’ın yardım girişimini zayıflatıp İznik çevresindeki Osmanlı ilerleyişini kolaylaştırdı. Bir kalenin veya şehrin fethiyle ulaşım, ticaret ve merkezî teşkilatın gelişmesi arasında bağ kur; fakat her kurumun tam o gün kurulduğunu varsayma. Osman Bey zamanında başlayan kuşatma veya hazırlık, Orhan Bey döneminde sonuçlanabilir. Başlatan kişi, sonuçlandıran kişi ve olayın tarihi aynı sorunun üç ayrı parçasıdır.",
    },
    {
      title: "Karesi ve boğaz geçişi: insan, araç ve konum",
      text: "1345’te Karesi Beyliği’nin Osmanlılara katılması, toprak yanında denizcilik birikimi ve tecrübeli komutanlar sağladı. Bu birikim Rumeli’ye geçiş şartlarını güçlendirdi; Rumeli’ye geçişin yalnız bu tek olaydan kaynaklandığı söylenmez. Bizans iç mücadelelerinde kurulan ilişkiler de rol oynadı. 1353’te Çimpe’nin elde edilmesi, boğazın batısında bir üs ve sonraki ilerleyiş için hareket alanı oluşturdu. ‘Karesi’nin katılması’ ile ‘Rumeli’de ilk kalıcı üs’ farklı gelişmelerdir. Birincisi Anadolu’daki siyasi genişleme, ikincisi Rumeli’de tutunma bağlamında okunur. Kurulan ittifakın amacı ve elde edilen imkân birbirine bağlanmalıdır.",
    },
    {
      title: "Rumeli’de askerî başarıyı kalıcılığa dönüştür",
      text: "Balkanlarda siyasi parçalanmışlık ve yerel mücadeleler Osmanlı ilerleyişini kolaylaştıran koşullardandı. Edirne’nin alınması ve merkez olarak önem kazanması, Rumeli seferlerinin yönetimini ve yollar üzerindeki denetimi destekledi. İskân, nüfusun belirli bölgelere yerleştirilmesidir; üretim, güvenlik, ulaşım ve yerleşme ağına katkı sağlar. İstimâlet ise yerel halkın güvenini ve bağlılığını kazanmaya dönük uzlaştırıcı siyasettir; can-mal güvenliği, yerel şartları gözetme ve yönetilebilirlik bağlarıyla düşünülür. İskân bir nüfus hareketini, istimâlet halkla ilişki biçimini anlatır. Bu uygulamalardan bütün toplumun kültürel farklılıklarının hemen silindiği sonucu çıkarılmaz.",
    },
    {
      title: "Balkan savaşlarını doğru padişah ve sonuçla eşleştir",
      text: "1389 I. Kosova, I. Murad döneminde Haçlı ittifakına karşı başarıyla ve I. Murad’ın savaş sonrasında hayatını kaybetmesiyle ilişkilidir. 1396 Niğbolu, Yıldırım Bayezid dönemindedir; Haçlı kuvvetlerinin yenilmesi Osmanlıların Balkanlardaki gücünü artırdı. 1444 Varna ve 1448 II. Kosova ise II. Murad bağlamında öğrenilir. II. Kosova’nın Balkanlardaki Osmanlı hâkimiyetini güçlendiren etkisi, bölgedeki her sorunun sonsuza kadar bittiği anlamına gelmez. I. ve II. Kosova aynı olay değildir; tarih, hükümdar ve verilen sonuç birlikte kontrol edilir. Zaman şemasını bu üç alanla kurmak, yalnız isim benzerliğinden kaynaklanan hatayı azaltır.",
    },
    {
      title: "Anadolu’da birliği yalnız savaşla arama",
      text: "Anadolu Türk siyasi birliği, farklı beyliklerin Osmanlı yönetimi çevresinde birleştirilmesi hedefidir. I. Murad döneminde Germiyanoğullarından bazı yerlerin çeyiz yoluyla, Hamitoğullarından bazı yerlerin satın alma yoluyla alınması farklı araçları gösterir. Germiyan topraklarının II. Murad döneminde vasiyetle katılması da çeyiz olayından ayrıdır. Beyliklerin iç mücadelelerinde uygun adayları desteklemek, yerel yönetimi bir süre korumak veya şehzade/sancak düzenine geçirmek de kullanılan yöntemlerdendir. Yıldırım Bayezid döneminde askerî güç ve doğrudan hâkimiyet daha belirginleşti. ‘Türk siyasi birliğini sağlama’ bir amaçtır; savaş, satın alma veya hanedan evliliği bu amaca ulaşmanın araçlarıdır.",
    },
    {
      title: "1402: bir savaşın birden fazla sonucu olur",
      text: "Yıldırım Bayezid ile Timur arasındaki güç ve hâkimiyet mücadelesi 1402 Ankara Savaşı’nda Osmanlı yenilgisine yol açtı. Beyliklerin ve sığınan yöneticilerin durumu, Anadolu’daki hızlı genişleme ve üstünlük iddiaları bu siyasi çevrede değerlendirilir. Sonrasında bazı Anadolu beyliklerinin yeniden ortaya çıkması siyasi birliği sarstı. Bayezid’in oğulları arasındaki mücadele 1402–1413 Fetret Devri’ni oluşturdu. Yenilgi, merkezî otorite krizi ve bütün devletin hukuken başka bir hanedana geçmesi aynı şey değildir. Bazı toprakların elden çıkması da bütün bölgelerde aynı anda denetimin kaybedildiği anlamına gelmez.",
    },
    {
      title: "1413 toparlanma, ardından yeni denge",
      text: "I. Mehmet’in 1413’te üstünlük kurması Fetret’e son verdi; bu yüzden kendisi toparlanma ve siyasi birliğin yeniden kurulmasıyla ilişkilendirilir. Fetret’in sonu, önceki bütün sorunların aynı anda çözüldüğü anlamına gelmez. Anadolu’daki birlik aşamalarla yeniden kurulurken Rumeli’deki hâkimiyetin önemli bölümü sürdü. Önceki iskân, yerel uyum ve yönetim bağları bu dayanıklılığı açıklayan etkenlerdendir; tek ve mutlak neden değildir. II. Murad döneminin Varna ve II. Kosova başarıları, daha sonra 1453 İstanbul’un fethine uzanan siyasal zeminin parçalarıdır. 1453 başka hükümdarın, II. Mehmet’in dönemidir; yakın tarihler hükümdarları birbirine karıştırmasın.",
    },
    {
      title: "Çözüm yolu: özne, araç, kanıt, sınır",
      text: "Tarih paragrafında önce özneyi belirle: Osmanlı yönetimi mi, yerel tekfur mu, bir tarihçi mi? Sonra eylemi ayır: yerleştirmek iskânı; güven kazanmak istimâleti; bedel ödemek satın almayı; hanedan evliliği çeyizi düşündürür. Sonucu metindeki somut kanıta bağla. Bir metin yalnız bir beyliğin topraklarının katıldığını söylüyorsa donanma ve komutan aktarımı ayrıca verilmeden kesinleştirilemez; bu konu bilgisiyle metin çıkarımının sınırını ayırır. ‘İlk’, ‘tamamı’, ‘yalnız’ gibi sözcükleri kontrol et. Öğrendiğin modeli kapatıp bir olayın önceki iki koşulunu ve sonraki iki etkisini kendi cümlelerinle kurmak, ezber sırasını açıklamaya dönüştürür.",
    },
  ],
  pitfalls: [
    {
      label: "Görüş, olayın kendisi değildir",
      reason:
        "Bir tarihçinin açıklaması kaynak yorumudur; farklı etkenleri dışlayan tek gerçek gibi aktarılmaz.",
    },
    {
      label: "İskân ve istimâlet aynı iş değildir",
      reason:
        "Nüfus yerleştirme ile yerel halkın güvenini kazanma birbirini destekleyen iki farklı araçtır.",
    },
    {
      label: "Fetret tam yok oluş değildir",
      reason:
        "1402–1413 merkezî taht mücadelesidir; bütün bölgeler aynı ölçüde elden çıkmamıştır.",
    },
    {
      label: "Siyasi birlik tek araçla kurulmaz",
      reason:
        "Savaş, bedelle satın alma, çeyiz, vasiyet ve yerel yönetim düzenlemelerini ayrı tanı.",
    },
  ],
  cases: [
    {
      name: "Karesi’den Rumeli’ye",
      question: "Toprak katılması, deniz gücü ve Çimpe aynı olayı mı anlatır?",
      conclusion:
        "Karesi’nin katılmasıyla insan ve denizcilik birikimi eklendi. Bu, geçiş imkânlarını güçlendiren koşuldur; Çimpe ise Rumeli tarafındaki üs işlevini anlatır. Hazırlık ile sonuç aynı gelişme değildir.",
      nodes: [
        n(
          "1345 Karesi",
          "Toprak ve yerel birikim Osmanlı hizmetine katılır.",
          "document",
          "1345",
        ),
        n(
          "İnsan ve deniz",
          "Komutan, araç ve deneyim geçiş şartlarını güçlendirir.",
          "document",
        ),
        n(
          "1353 Çimpe",
          "Rumeli’de kalıcı üs ve sonraki ilerleyiş için hareket alanı.",
          "document",
          "1353",
        ),
      ],
      links: ["imkân", "üs"],
    },
    {
      name: "Fetih nasıl kalıcılaşır?",
      question:
        "Bir bölgeye nüfus yerleştirilmesiyle yerel halkın güvenliğinin gözetilmesi aynı siyaset mi?",
      conclusion:
        "İskân üretim ve nüfus yerleştirmeyi; istimâlet güven ve yönetimle ilişkiyi öne çıkarır. Birlikte kalıcılığı destekleyebilirler; kültürel farklılıkların bütünüyle silindiğini kanıtlamazlar.",
      nodes: [
        n(
          "Nüfus ve üretim",
          "Yeni yerleşimlerle üretim ve lojistik ağı kurulur.",
          "plant",
        ),
        n(
          "Güven ve uyum",
          "Can-mal güvenliği ve yerel ilişkiler gözetilir.",
          "document",
        ),
        n(
          "Kalıcılık",
          "Askerî denetim toplumsal ve ekonomik bağlarla desteklenir.",
          "chart",
        ),
      ],
      links: ["iskân + istimâlet", "süreklilik"],
    },
    {
      name: "Ankara’dan toparlanmaya",
      question:
        "1402’deki yenilgi ile 1413’teki toparlanma arasındaki süreci nasıl adlandırırsın?",
      conclusion:
        "Ankara yenilgisi sonrasındaki oğullar arası taht mücadelesi Fetret’tir. 1413’te I. Mehmet üstünlük kurar. Bir savaşın sonucu ile on bir yıllık siyasi süreç ve sonundaki toparlanma ayrı adımlardır.",
      nodes: [
        n(
          "1402 Ankara",
          "Yenilgi ve Anadolu’da birliğin sarsılması.",
          "document",
          "1402",
        ),
        n(
          "Fetret",
          "Bayezid’in oğulları arasında hâkimiyet mücadelesi.",
          "document",
        ),
        n(
          "1413 toparlanma",
          "I. Mehmet’in üstünlük kurmasıyla Fetret’in sonu.",
          "document",
          "1413",
        ),
      ],
      links: ["kriz", "birlik"],
    },
    {
      name: "Amaç aynı, araç farklı",
      question:
        "Bir yerin bedelle, başka bir yerin çeyizle katılması hangi ortak amacı ve farklı araçları gösterir?",
      conclusion:
        "Amaç Anadolu’da siyasi genişleme ve birliktir; bedel ödeme satın alma, hanedan evliliğiyle toprak aktarımı çeyizdir. Her iki bilgi de bütün genişlemenin yalnız savaşla gerçekleştiği iddiasını çürütür.",
      nodes: [
        n("Ortak amaç", "Anadolu’da siyasi birliği genişletme.", "document"),
        n(
          "Bedel ödeme",
          "Hamitoğulları örneği satın alma aracını gösterir.",
          "number",
        ),
        n(
          "Hanedan ilişkisi",
          "Germiyan örneğinde bazı yerler çeyizle katılır.",
          "document",
        ),
      ],
      links: ["bir araç", "başka araç"],
    },
  ],
  recall: [
    {
      prompt: "İskân, istimâlet ve Anadolu siyasi birliğini tek cümlede ayır.",
      answer:
        "İskân nüfus yerleştirme; istimâlet güven ve uzlaşma siyaseti; siyasi birlik farklı yönetimleri aynı hâkimiyet çevresinde toplama amacıdır.",
    },
    {
      prompt: "Ankara–Fetret–toparlanma sırasını tarih ve hükümdarla kur.",
      answer:
        "1402 Ankara’da Yıldırım Bayezid yenilir; oğulları arasında 1402–1413 Fetret yaşanır; 1413’te I. Mehmet üstünlük kurar.",
    },
  ],
  modelLimit:
    "Şema seçili olaylar ve ilişki sınırları içindir; bütün kuruluş tarihinin eksiksiz kronolojisi veya tek neden modeli değildir. Çizgi uzunlukları gerçek yıl farkıyla ölçekli değildir.",
};

export const ottomanMilitary: NarrativePack = {
  id: "osmanli-askeri-teskilat",
  topicId: "detail-234",
  subjectId: "tyt-tarih",
  title: "Osmanlı askerî teşkilatı: savaşçıdan düzenli orduya",
  minutes: 50,
  source:
    "OGM 10. Sınıf Tarih Konu Özetleri: Beylik Döneminde Osmanlı’nın Askerî Gücü, Tımar Sistemi, Yeniçeriler ve Devşirme Sistemi, Osmanlı’nın Kılıcı Yeniçeriler, her biri PDF s.1 görsel okuması; Aurelia Devletleşme Sürecinde Savaşçılar ve Askerler PDF s.2–4. Özgün öğretim örnekleri ve açıklamalar; resmî soru değildir.",
  objectives: [
    "İlk uç kuvvetleri ile ilk düzenli yaya/müsellem birliklerini ayır.",
    "Kapıkulu ve tımarlı kuvvetleri bağlılık, gelir ve görevle karşılaştır.",
    "Pençik ile devşirmeyi; Acemi Ocağı ile son görev birliğini ayır.",
    "Vergi, üretim, merkezî otorite ve ordu arasındaki işlev bağlarını açıkla.",
  ],
  body: [
    {
      title: "Büyüyen sınır, değişen asker ihtiyacı",
      text: "Osmanlı Beyliği’nin ilk fetihlerinde Osman Bey’in çevresindeki alpler, gaziler, Türkmen aşiret savaşçıları ve gönüllü çevreler etkiliydi. Bu güçleri doğrudan sonraki yüzyılların tam kurumlaşmış merkez ordusu gibi çizme. Sefer zamanında bir araya gelmek ile sürekli eğitim, ödeme ve komuta düzenine bağlı olmak farklı özelliklerdir. Toprak büyüdükçe kuşatma, kaleleri tutma, uzak sefer ve yönetim için daha sürekli kuvvet ihtiyacı doğdu. Askerî kurumlaşmayı yalnız yeni birlik adı ezberlemek yerine bu ihtiyaçlara verilen cevap olarak öğren.",
    },
    {
      title: "Uç çevreleri hem insan hem dayanışma sağlar",
      text: "Gaziyân-ı Rûm savaşçı uç çevreleriyle; Ahiyân-ı Rûm esnaf, ahlak ve meslek dayanışmasıyla; Abdalân-ı Rûm derviş çevreleriyle; Bâcıyân-ı Rûm da kaynaklarda anılan kadın çevreleriyle ilişkilendirilir. Bu tarihsel toplulukların örgütlenme biçimlerine ilişkin bilgilerin kapsamı aynı değildir; hepsini tek ve değişmez askerî ocak gibi kabul etme. Ahilerin veya dervişlerin kuruluş ve yerleşmeye katkısı, onların bütün faaliyetlerinin profesyonel askerlik olduğu anlamına gelmez. Metin sosyal, ekonomik, dinî ve askerî işlevlerden hangisini veriyorsa çıkarımını o kanıta bağla.",
    },
    {
      title: "Orhan Bey: yaya ve müsellem",
      text: "Orhan Bey döneminde ilk düzenli birlikler olarak yaya ve müsellemler oluşturuldu. Yaya piyade, müsellem atlı birliktir. Seferde ücret, barış döneminde kendilerine ayrılan yerlerde üretim ve belirli muafiyetler gibi uygulamalarla desteklendiler. Bu yapı, ilk uç savaşçılarıyla sonraki kapıkulu sistemi arasında bir kurumlaşma aşamasıdır. ‘İlk düzenli ordu’ sorusunda doğrudan Yeniçeri Ocağı’nı seçmek yanlıştır. Sonraki yüzyıllarda yaya ve müsellemlerin görevleri değişebilir; kuruluş dönemindeki işlevi bütün Osmanlı tarihine değişmeden yayma.",
    },
    {
      title: "Kapıkulu: merkeze bağlı sürekli kuvvet",
      text: "Kapıkulu, doğrudan padişaha ve merkezî düzene bağlı kuvvetleri kapsar. Merkez hazinesinden alınan düzenli ödeme ulufedir. Kapıkulunun tamamı yeniçeri veya tamamı piyade değildir: piyade ocakları ile kapıkulu süvarileri ayrılır. Yeniçeri sürekli merkez piyadesidir; sipah, silahtar, sağ ve sol ulufeciler ile sağ ve sol garipler kapıkulu süvarileri içinde öğrenilir. I. Murad döneminde yeniçeri ve kapıkulu kurumlaşması belirginleşir. ‘Sipahi’ sözcüğü tek başına yeterli ayraç değildir; kapıkulu sipahisi ile tımarlı sipahi aynı gelir ve bağlılık düzenine sahip değildir.",
    },
    {
      title: "Ocak adı yerine yaptığı işe bak",
      text: "Cebeci silahların hazırlanması, bakımı ve dağıtımıyla; topçu top dökümü ve kullanımıyla; top arabacıları ağır topların taşınmasıyla; lağımcı kuşatmada tünel ve lağım çalışmalarıyla ilişkilidir. Humbaracı patlayıcı humbara mühimmatıyla, bostancı saray ve çevresinin korunması gibi görevlerle düşünülür. Bu ocakların tamamı aynı tarihte ve aynı biçimde ortaya çıkmış değildir; ilk kuruluş birimlerinin yanına zamanla yeni uzmanlıklar eklenmiştir. Bir soruda ‘mühimmatın taşınması’ deniyorsa silahı kullanma işini otomatik seçme. Lojistik, üretim, bakım ve cephede kullanma aynı ordunun farklı işleridir.",
    },
    {
      title: "Pençik: savaş esiri temelli kaynak",
      text: "Pençik, savaş esirlerinin beşte biri ilkesine dayanan bir insan kaynağı düzenidir. Uygun bulunanların askerî hizmet için hazırlanması, kapıkulu insan gücünün ilk kaynaklarından biridir. Buradaki beşte bir oranını Osmanlı tebaasının bütün çocuklarından alınan sabit bir pay gibi yorumlama. Savaşta ele geçirilen esir ile devletin kendi tebaası içinden seçilen kişi farklı başlangıç durumlarıdır. Eğitim ve görevlendirme aşamaları bulunsa da pençik ile devşirme kaynak bakımından aynı yöntem değildir. Soru, oranı mı yoksa kimden ve hangi koşulda alınmayı mı ayırmanı istiyor, önce bunu belirle.",
    },
    {
      title: "Devşirme ve Acemi Ocağı: seçimden eğitime",
      text: "Devşirme, belirli Hristiyan tebaa ailelerinin oğulları arasından kurallar çerçevesinde seçilmesine dayanır. Türk aileleri yanında dil ve kültür öğrenme, Acemi Ocağı’nda eğitim ve yeteneğe göre farklı hizmetlere ayrılma gibi aşamalar vardır. Acemi Ocağı bir hazırlık kurumudur; Yeniçeri Ocağı ise eğitim sonrasındaki görev yerlerinden biridir. Devşirmelerin tamamı yeniçeri olmaz; saray veya başka merkezî hizmetlere ayrılanlar da vardır. Seçim ve uygulama kuralları dönemle değişebilmiştir. Bu tarihsel, zorunlu insan kaynağı uygulamasını günümüzdeki gönüllü okul tercihiyle aynılaştırma; ‘bütün Hristiyan çocuklar’ gibi kapsamsız genelleme de yapma.",
    },
    {
      title: "Tımar: toprağın kendisi değil vergi geliri",
      text: "Tımar sisteminde belirli vergi gelirlerini toplama ve kullanma yetkisi hizmet karşılığında tahsis edilir. Bu yetki, sipahiye toprağı modern özel mülk olarak satma veya istediği gibi miras bırakma hakkı vermez. Üretici köylü, toprağı işleyen ve kanunlarla yükümlülükleri belirlenen kişidir. Sipahi kanunda belirtilenden fazla vergi isteyemez; karşılıksız çalıştırma gibi keyfî müdahaleler yetki sınırları içinde değildir. Toprağın tasarrufu, devletin mülkiyeti ve vergi gelirinin tahsisi aynı kavram değildir. Soruda ‘geliri tahsis etmek’ ifadesini görüp ‘toprağın mülkiyetini devretmek’ sonucuna atlama.",
    },
    {
      title: "Vergi gelirinden cebelüye ve üretime",
      text: "Tımarlı sipahi, dirlik geliri karşılığında askerî ve idari hizmet yüklenir; gelirin büyüklüğüne göre cebelü adı verilen atlı asker yetiştirir ve seferde onlarla katılır. Gelir taşrada değerlendirilerek merkez hazinesinden bütün bu askerler için doğrudan maaş çıkması azaltılır. Aynı sistemin üretimin devamı, verginin toplanması, yerel güvenlik ve düzenle bağlantıları vardır. Bu nedenle tımar yalnız asker toplama tekniği veya yalnız vergi yöntemi değildir. Has, zeamet ve tımar, dirlik gelirlerinin büyüklüğüne göre ayrımlardır; hepsini aynı asker sayısı ve aynı gelir eşiğiyle düşünme. Bu modelde kişiye özgü keyfî cebelü oranı uydurulmaz.",
    },
    {
      title: "Kapıkulu ile tımarlı sipahiyi üç eksende ayır",
      text: "Bir profil için gelir kaynağını, bağlılık/yerini ve görev türünü birlikte oku. Hazineden ulufe alan merkez piyadesi yeniçeriyi; dirlik geliri karşılığında cebelüyle sefere gelen taşra atlısı tımarlı sipahiyi düşündürür. Fakat atlı olmak tek başına tımarlı sipahiyi kanıtlamaz: kapıkulu süvarileri de vardır ve merkezden ulufe alırlar. Benzer biçimde ‘merkeze bağlı’ olmak bütün kuvvetlerin aynı görev ve toplumsal kökene sahip olduğu anlamına gelmez. İki veya üç somut özellik bir araya geldiğinde ayırıcı sınıflandırma daha güvenilir olur.",
    },
    {
      title: "Akıncı, azeb ve yardımcı kuvvetler",
      text: "Akıncılar sınır boylarında keşif, akın, öncülük ve hareketli görevlerle ilişkilendirilen atlı kuvvetlerdir. Azebler gönüllü Türk gençlerinden seçilebilen hafif piyade çevresidir; sefer, öncü veya kale hizmetleri bağlamında görülür. Bunları sırf ‘asker’ oldukları için ulufeli kapıkulu piyadesiyle özdeşleştirme. Ordu, merkez, taşra ve yardımcı kuvvetlerin birlikte çalışmasıyla görev yapar. Belirli bir birlik, farklı dönemlerde farklı hizmetlerde kullanılabileceğinden sadece ‘kalede bulundu’ gibi tek bir konumdan bütün teşkilat kimliğini kesinleştirme; gelir ve komuta bilgisine de ihtiyaç vardır.",
    },
    {
      title: "Merkezî otoriteyi ilişki üzerinden açıkla",
      text: "Doğrudan merkezden eğitim, görevlendirme ve ödeme, hükümdarın taşradaki yerel güçlere bağımlılığını azaltabilir. Tımar ise vergi ve askerî hizmeti taşrada örgütler. Bu iki düzeni birlikte düşünmek, Osmanlı askerî sistemini yalnız tek bir sınıfa dayalı sanmayı önler. Eğitimli merkez kuvvetinin bulunması bütün taht kavgalarının veya siyasi sorunların ortadan kalktığı anlamına gelmez. Çözümde ‘hangi kurum hangi ihtiyacı hangi araçla karşılıyor?’ sorusunu sor. Gelir kaynağı değiştiğinde profilin hangi özelliği değişir, hangisi değişmez? Böyle bir karşı örnek kurmak, yalnız birlik adını hatırlamaktan daha güçlü bir kontrol sağlar.",
    },
  ],
  pitfalls: [
    {
      label: "Atlı olmak, tımarlı olmak değildir",
      reason:
        "Kapıkulu süvarileri de vardır; ulufe ve dirlik gelirini kontrol et.",
    },
    {
      label: "Pençik devşirme değildir",
      reason:
        "Savaş esiri temelli kaynak ile belirli tebaa ailelerinden kurallı seçim ayrıdır.",
    },
    {
      label: "Tımar özel mülkiyet devri değildir",
      reason:
        "Gelir toplama yetkisiyle toprağı satma veya miras bırakma hakkını birbirine karıştırma.",
    },
    {
      label: "İlk düzenli birlik yeniçeri değildir",
      reason:
        "Orhan Bey’in yaya/müsellem birlikleri ile I. Murad bağlamındaki merkez ocaklarını sırala.",
    },
  ],
  cases: [
    {
      name: "İlk düzenli kuvveti kur",
      question:
        "Uç gönüllüsünden yaya ve müselleme geçerken değişen ihtiyaç nedir?",
      conclusion:
        "Toprak ve seferler büyürken sürekli ve yönetilebilir kuvvet ihtiyacı artar. Orhan Bey’in yaya ve müsellemleri bu aşamadır; daha sonraki kapıkulu kurumlarını bu ilk birlikle eşitleme.",
      nodes: [
        n(
          "Uç savaşçıları",
          "Alp, gazi ve aşiret kuvvetleri sefer için bir araya gelir.",
          "document",
        ),
        n(
          "Süreklilik ihtiyacı",
          "Kuşatma, sınır, uzak sefer ve komuta düzeni büyür.",
          "chart",
        ),
        n(
          "Yaya / müsellem",
          "Orhan Bey döneminde düzenli piyade ve atlı birlikler.",
          "document",
        ),
      ],
      links: ["yeni ihtiyaç", "kurumlaşma"],
    },
    {
      name: "Gelirin yolunu izle",
      question: "Dirlik geliri merkezin ulufesiyle aynı mı?",
      conclusion:
        "Tımar gelirinin taşrada kullanılması sipahi ve cebelü hizmetini destekler. Yeniçeri ise merkez hazinesinden ulufe alır. Her iki kuvvet devlete hizmet etse de gelir ve teşkilat düzenleri farklıdır.",
      nodes: [
        n(
          "Vergi geliri",
          "Belirli bölgenin geliri hizmet karşılığında tahsis edilir.",
          "number",
        ),
        n(
          "Tımarlı sipahi",
          "Gelir karşılığında hizmet; gelire göre cebelü yetiştirme.",
          "document",
        ),
        n(
          "Sefer ve düzen",
          "Atlı asker, üretim ve yerel güvenlik bağı kurulur.",
          "chart",
        ),
      ],
      links: ["tahsis", "yükümlülük"],
    },
    {
      name: "Kaynak ile eğitimi ayır",
      question: "Savaş esiri, devşirme ve Acemi Ocağı aynı basamak mı?",
      conclusion:
        "Pençik ve devşirme insan kaynağının iki farklı başlangıç yoludur. Acemi Ocağı eğitim basamağıdır; sonrasında farklı görevler olabilir. Bütün seçilenleri otomatik yeniçeri sayma.",
      nodes: [
        n(
          "İnsan kaynağı",
          "Savaş esiri temelli pençik veya kurallı devşirme seçimi.",
          "document",
        ),
        n("Eğitim", "Dil/kültür hazırlığı ve Acemi Ocağı aşaması.", "document"),
        n(
          "Farklı hizmetler",
          "Yetenek ve görevlendirmeye göre ocak veya saray hizmeti.",
          "chart",
        ),
      ],
      links: ["hazırlık", "görevlendirme"],
    },
    {
      name: "Atlı profili tek başına yetmez",
      question: "‘Atlı ve ulufeli merkez askeri’ tımarlı sipahi olabilir mi?",
      conclusion:
        "Ulufe ve merkeze bağlılık birlikte kapıkulu süvarisini işaret eder. Tımarlı sipahi için dirlik geliri ve taşra hizmeti ayırıcıdır; yalnız atlı sözcüğü doğru teşkilatı seçtirmez.",
      nodes: [
        n(
          "Görev",
          "Atlı asker olması iki farklı teşkilatla da uyumlu.",
          "document",
        ),
        n("Gelir", "Ulufe bilgisi merkez hazinesiyle bağı kurar.", "number"),
        n(
          "Sınıflandırma",
          "Kapıkulu süvarisi; tımarlı sipahiyle aynı değil.",
          "document",
        ),
      ],
      links: ["tek başına yetmez", "birlikte ayırt eder"],
    },
  ],
  recall: [
    {
      prompt: "Tımarlı sipahiye toprağın kendisi mi, hangi yetki verilir?",
      answer:
        "Belirli vergi gelirlerini hizmet karşılığında toplama/kullanma yetkisi; modern özel mülk olarak satma ve keyfî miras hakkı verilmez.",
    },
    {
      prompt:
        "İlk düzenli birlik, kapıkulu kaynağı ve gelir ayrımını üç cümleyle kur.",
      answer:
        "Yaya/müsellem Orhan Bey döneminin ilk düzenli birlikleridir. Pençik savaş esiri, devşirme belirli tebaa ailelerinden seçim temellidir. Kapıkulu ulufe, tımarlı sipahi dirlik geliriyle desteklenir.",
    },
  ],
  modelLimit:
    "Kavram karşılaştırması kuruluş ve klasik teşkilatın seçili unsurları içindir. Bütün ocaklar aynı tarihte kurulmuş veya Osmanlı tarihi boyunca aynı görevde kalmış değildir; şema insanları sayısal asker kotalarına dönüştürmez.",
};

export const ottomanCivilization: NarrativePack = {
  id: "osmanli-medeniyeti",
  topicId: "detail-235",
  subjectId: "tyt-tarih",
  title: "Osmanlı medeniyeti: kurum, insan, kültür ve şehir",
  minutes: 50,
  source:
    "OGM 10. Sınıf Tarih Osmanlı Devleti’nde Askerî Sınıf, PDF s.1 görsel okuması; Aurelia Beylikten Devlete Osmanlı Medeniyeti PDF s.2–5 ve s.7–9. Özgün öğretim anlatımı ve örnekler; arşivdeki ÖSYM atıfları ayrıca yeni doğrulanmış soru sayılmaz.",
  objectives: [
    "Medeniyeti yalnız sanat eserine indirgemeden kurum ve işlev ilişkileriyle açıkla.",
    "Askerî sınıf/reaya ve seyfiye/kalemiye/ilmiye ayrımlarını doğru kullan.",
    "Kadı, müftü, müderris; medrese, tekke ve vakıf rollerini somut örnekte ayır.",
    "Sözlü/kitabî kültür ve fetih sonrası şehir dönüşümünü kaynak kanıtıyla ilişkilendir.",
  ],
  body: [
    {
      title: "Medeniyet bir eser listesi değildir",
      text: "Bir toplumun medeniyetini yalnız cami, köprü veya sanatçı adlarıyla öğrenmek eksik kalır. Yönetim, hukuk, eğitim, inanç, üretim, sosyal yardım, şehir ve kültür birlikte bir düzen oluşturur. Bir külliyeye baktığında ‘hangi bina?’ yanında ‘kim kullanır, hangi ihtiyacı karşılar, geliri nasıl sürer?’ sorularını da kur. Aynı kurumun birden fazla işlevi bulunabilir; bir medrese eğitim verirken çevresinde barınma, kitap ve gündelik hizmet ilişkileri de doğabilir. Ancak bütün kurumların her şehirde aynı tarihte ve aynı ölçekte bulunduğunu varsayma.",
    },
    {
      title: "Toplumsal aktarımın farklı taşıyıcıları",
      text: "Anadolu’daki âlim, mutasavvıf, şair ve esnaf çevreleri bilgi, ahlak, inanç ve dayanışma aktarımında rol oynadı. Ahmet Yesevî hikmet ve Yesevîlik; Mevlânâ Mevlevîlik ve Mesnevî çevresi; Yunus Emre anlaşılır Türkçeyle şiir ve insan sevgisi; Hacı Bektâş-ı Velî Bektaşîlik ve birleştirici öğretiler; Hacı Bayrâm-ı Velî Ankara çevresi ve Bayramîlik; Ahî Evran ise meslek ahlakı ve esnaf dayanışmasıyla ilişkilendirilir. Bunlar aynı zamanda yaşamış veya hepsi doğrudan Osmanlı devlet görevlisi olmuş kişiler değildir. Ortak kültürel etki ile aynı kurum ve aynı dönem üyeliğini ayır.",
    },
    {
      title: "Âlim, mutasavvıf ve meslek erbabı",
      text: "Âlim ilim alanında yetişmiş kişiyi, mutasavvıf tasavvufi eğitim ve irşatla öne çıkan kişiyi anlatır. Tarihsel bir kişi birden fazla alana katkı yapabilir; sınıflandırmada sorunun verdiği faaliyeti esas al. Bir meslek örgütünün eğitim ve ahlaka önem vermesi onu otomatik medrese yapmaz. Ahilikte iş ahlakı, mesleki yetişme ve dayanışma; tekke çevresinde tasavvufi terbiye, sohbet ve sosyal hizmet; medresede belirli ilimlerin düzenli öğretimi öne çıkar. ‘Hepsi insan yetiştirir’ ortak paydası, ayırıcı kurumsal özellikleri ortadan kaldırmaz.",
    },
    {
      title: "Askerî sınıf sözü yalnız savaşçıyı anlatmaz",
      text: "Osmanlı toplumunda askerî sınıf, padişahın dinî veya idari yetki tanıdığı yönetenler bütününü ifade eder. Seyfiye, kalemiye ve ilmiye bu kapsamda değerlendirilir. Reaya ise yönetilen nüfustur; üretim ve vergiyle düzenin sürmesine katkı sağlar. Reayayı yalnız bir dinî toplulukla veya yalnız köylülerle sınırlama; şehirli üreticiler ve farklı topluluklar da bu başlıkta düşünülür. Bugünkü günlük dildeki asker sözcüğünü tarihsel askerî sınıfa aynen taşımak, kadı veya müderrisin yönetenler içinde olduğunu kaçırmana yol açar.",
    },
    {
      title: "Seyfiye: yönetim ve askerlik",
      text: "Seyfiye kılıç ehli olarak adlandırılan askerî-idari görevler çevresidir. Vezir, beylerbeyi, sancakbeyi gibi görevler bu alanda düşünülür. Bir sancaktaki güvenlik ve yönetim yetkisi, yalnız sınıfta ders verme veya yalnız yazışma kaydı tutmadan farklıdır. Bir yönetici yazı da yazabilir; sınıflandırma kişinin her günlük eylemine değil, görevin temel yetkisine dayanır. Sorudaki ‘savaşta komuta, eyalet yönetimi, güvenlik’ gibi eylemleri işaretle; kavramı yalnız kılıç resmi gördüğün için seçme.",
    },
    {
      title: "Kalemiye: yazı, kayıt, maliye ve diplomasi",
      text: "Kalemiye kalem ehli olarak yazışma, mali kayıt, belge ve diplomasi işleriyle ilişkilidir. Nişancı, defterdar ve reisülküttap gibi görevleri burada düşün. Bir belgenin padişah emri taşıması, belgeyi düzenleyen bürokratik görevin seyfiye olduğu anlamına gelmez. Ferman hükümdar emri, berat ise görev, yetki veya ayrıcalık tanınması bağlamında kullanılan belge türüdür. Yazılı belge örneğinde hem belge türünü hem onu oluşturan yönetim işlevini sorabilirler; bu iki sınıflandırmayı birbirinin yerine kullanma.",
    },
    {
      title: "İlmiye: ders, hüküm ve görüşü ayır",
      text: "İlmiye eğitim, yargı ve dinî-hukuki görüş alanlarını kapsar. Müderris medresede ders verir; kadı yargılama ve mahkeme kaydı yanında şehir yönetimiyle ilgili idari, beledî, mali ve noterlik türü işler de yürütür; müftü ise fetva denilen dinî-hukuki görüş bildirir. Kazasker ve şeyhülislam gibi görevler de ilmiye çerçevesindedir. Fetva ile mahkeme hükmünü eşitleme. Bir metin ‘dinî-hukuki görüş istedi’ diyorsa müftü; ‘uyuşmazlığı karara bağlayıp kayda geçirdi’ diyorsa kadı öne çıkar. Her iki görev aynı ilmiye ailesinde olsa da işlemleri farklıdır.",
    },
    {
      title: "Medrese ve tekke aynı eğitim alanı değildir",
      text: "Medrese, dönemin dinî ilimleri yanında matematik, astronomi, mantık ve tıp gibi aklî ilimlerle de ilişkili öğretim kurumudur; bütün medreselerde bütün derslerin aynı biçimde okutulduğu genellenmez. Tekke ve zaviye tasavvufi terbiye, halkın din eğitimi ve dayanışma gibi işlevler taşır; bazıları konaklama ve yardım hizmetleri de sunabilir. Bir tekkede sohbet yapılması resmî medrese diploması verildiğini kanıtlamaz. Akşemseddin ve Ali Kuşçu gibi şahsiyetler farklı bilgi alanlarına katkılarıyla öğrenilir; bir tarihî tıp görüşünü bugünkü deneysel mikrobiyolojiyle aynı kanıt düzeyinde sunma.",
    },
    {
      title: "Medrese ve bilim çevrelerini dönemle eşleştir",
      text: "Fatih Sultan Mehmet’in Sahn-ı Seman medreseleri ile Kanuni Sultan Süleyman’ın Süleymaniye medreseleri, hükümdar ve kurum eşleştirmesinin önemli örnekleridir. Ali Kuşçu’nun İstanbul’daki matematik ve astronomi çalışmalarını; Akşemseddin’in dinî ilimler ve tıp alanındaki katkılarını kendi bağlamlarında öğren. Uluğ Bey ise Timur’un torunu ve Semerkant’taki medrese/gözlemevi çalışmalarıyla ilişkilidir; onu Osmanlı hükümdarı gibi sınıflandırma. Bir düşünürün başka bir ülkedeki bilgi birikimi, yetiştirdiği insanlar veya eserler yoluyla farklı merkezlere ulaşabilir. Bilgi dolaşımı, bütün bilim insanlarının aynı devletin hizmetinde olması demek değildir. Tarihî bir hastalık açıklamasına katkıdan çağdaş deneysel tıbbın bütün bulgularının o dönemde kanıtlandığı sonucu çıkarılmaz.",
    },
    {
      title: "Vakıf: mal, gelir, amaç ve yönetim zinciri",
      text: "Vakıf, belirli mal veya gelirlerin kalıcı bir hayır/hizmet amacına tahsis edilmesiyle düşünülür. Vakfiye, tahsis edilen malı, işletme ve gelir biçimini, hangi hizmetlerin destekleneceğini ve yönetim koşullarını belirleyebilir. Mütevelli yönetim göreviyle, kadı ise hukuk ve denetim boyutuyla ilişkilidir. Bir dükkânın gelirinin imarete ayrılması, üretim/ticaret geliriyle sosyal hizmet arasında bağ kurar. Vakıf yalnız nakit dağıtmak değildir; okul, sağlık, su, yol, barınma ve başka hizmetleri sürdürebilir. Kurucunun ölümü vakfın kendiliğinden sona erdiği anlamına gelmez; belge koşulları ve süreklilik düzeni değerlendirilir.",
    },
    {
      title: "Sözlü ve kitabî kültür birbirini tamamlar",
      text: "Şiir, hikâye, sohbet ve halk anlatıları sözlü aktarımın; ferman, berat, risale, telif ve tercüme eserler kitabî kültürün örnekleridir. Yazılı/görsel eserler ve sözlü anlatılar farklı hedef kitle ve aktarım ortamlarına sahip olabilir. Sözlü kültürün varlığı bütün insanların okuma yazma bilmediğini, kitabî kültürün varlığı da sözlü anlatının değersizleştiğini kanıtlamaz. II. Murad döneminde Türkçe eser yazımı ve çeviri faaliyetlerinin desteklenmesi, dil ve kültür aktarımıyla ilişkilendirilir. Tek bir eser örneğinden ülkedeki herkesin aynı dili ve eğitim düzeyini paylaştığı sonucu çıkarılmaz.",
    },
    {
      title: "Şehir dönüşümü: fetih, imar ve gündelik yaşam",
      text: "Fethedilen bir şehirde cami, medrese, imaret, çarşı ve hamam çevresinde gelişen hizmet ağı, yalnız askerî denetimin ötesinde toplumsal ve ekonomik dönüşümü gösterir. Külliye, farklı hizmet yapılarının birlikte düşünülmesini sağlar; vakıf gelirleri bu hizmetlerin sürmesine destek verebilir. Ahşap ve taş işçiliği, dokuma, çinicilik ve hat gibi üretim ve sanat alanları da şehir hayatının parçalarıdır. Ancak yakın duran bütün binaların aynı tarihte veya tek kurucuyla yapıldığı çıkarılamaz. Yeni kurumların kurulması ile eski sakinlerin, üretim ağlarının ve kültürel birikimin bütünüyle yok olması aynı şey değildir.",
    },
    {
      title: "Kurum sorusunu ad değil eylem çözer",
      text: "Bir görev veya kurum sorusunda önce özneyi ve eylemi ayır. ‘Medresede ders verir’ müderrisi; ‘mali hesap tutar’ kalemiyeyi; ‘hukuki görüş bildirir’ müftüyü; ‘vakıf gelirinin koşullarını belgeye bağlar’ vakfiye ve hukuk düzenini düşündürür. Kaynak metinli soruda doğru bir genel bilgi, metinden zorunlu olarak çıkmayabilir. Soru ‘ulaşılamaz’ diyorsa verilen dört kanıtı ayrı işaretle, dayanağı olmayanı seç. Her yanlışta ‘isim benzerliği mi, görev karışması mı, metne dış bilgi ekleme mi?’ diye nedenini bul; cevabı kapatıp farklı kurumla aynı ayrımı tekrar kur.",
    },
  ],
  pitfalls: [
    {
      label: "Askerî sınıf yalnız savaşçılar değildir",
      reason: "İlmiye ve kalemiye de yönetenler/askerî sınıf kapsamındadır.",
    },
    {
      label: "Kadı ve müftünün işi aynı değildir",
      reason: "Uyuşmazlıktaki hüküm/kayıt ile fetva/görüşü ayır.",
    },
    {
      label: "Her eğitim kurumu medrese değildir",
      reason:
        "Tekkenin tasavvufi ve sosyal işlevi medresenin kurumsal öğretimiyle özdeş değildir.",
    },
    {
      label: "Vakfın sürekliliği kurucunun yaşamıyla sınırlanmaz",
      reason:
        "Mal-gelir-amaç-yönetim koşulları kurucudan sonra da hizmeti sürdürebilir.",
    },
  ],
  cases: [
    {
      name: "Bir işin üç farklı görevlisi",
      question: "Ders vermek, hüküm vermek ve fetva vermek aynı görev midir?",
      conclusion:
        "Üç görev ilmiye çerçevesinde olsa da müderris öğretir, kadı yargılar ve kayıt yapar, müftü görüş bildirir. Ortak sınıf, farklı yetkileri birbirine dönüştürmez.",
      nodes: [
        n("Müderris", "Medresede öğretim faaliyeti.", "document"),
        n("Kadı", "Yargı, kayıt ve şehirle ilgili farklı işler.", "document"),
        n("Müftü", "Dinî-hukuki meselede fetva/görüş.", "document"),
      ],
      links: ["ortak sınıf", "farklı görev"],
    },
    {
      name: "Vakıf gelirini izle",
      question: "Bir dükkânın kirası imaret hizmetini nasıl sürdürebilir?",
      conclusion:
        "Tahsis edilen mal gelir üretir; vakfiyedeki hizmet amacına göre bu gelir kullanılır. Ticari gelir elde etmek ile sosyal amaca hizmet etmek birbiriyle çelişmez; bu düzen kurucunun ölümünde kendiliğinden bitmez.",
      nodes: [
        n(
          "Tahsis edilen mal",
          "Örnekte dükkân belirli hizmete gelir sağlayacak biçimde ayrılır.",
          "document",
        ),
        n(
          "Gelir ve koşullar",
          "İşletme, yönetim ve harcama koşulları belirlenir.",
          "number",
        ),
        n(
          "Sosyal hizmet",
          "Örnekte imarette yiyecek hizmeti sürdürülür.",
          "plant",
        ),
      ],
      links: ["işletme", "amaç"],
    },
    {
      name: "Şehirdeki bağı kur",
      question: "Medrese, imaret ve çarşıyı birlikte görmek neyi destekler?",
      conclusion:
        "Eğitim, sosyal yardım ve ticaret işlevleri aynı şehir ağında birbirine bağlanabilir. Bu, fetih sonrası toplumsal ve ekonomik dönüşüme kanıt olabilir; bütün yapıların aynı anda veya tek kişi tarafından kurulduğunu göstermez.",
      nodes: [
        n(
          "Eğitim",
          "Medrese bilgiyi ve insan yetiştirmeyi destekler.",
          "document",
        ),
        n(
          "Hizmet",
          "İmaret yardımı ve gündelik ihtiyaçların karşılanması.",
          "plant",
        ),
        n(
          "Üretim ve ticaret",
          "Çarşı ve zanaat, gelir ve iş ağı oluşturur.",
          "chart",
        ),
      ],
      links: ["tamamlayıcı işlev", "şehir ağı"],
    },
    {
      name: "Kültürü taşıyan araçlar",
      question:
        "Aynı anlatının sözle söylenmesiyle yazıya geçirilmesi kültürü nasıl farklı yollarla taşır?",
      conclusion:
        "Sözlü aktarım performans ve dinleyiciyle, kitabî aktarım yazılı/görsel belgeyle ilişkilidir. İkisi birlikte yaşayabilir; birinin varlığı ötekinin yokluğunu veya değersizliğini kanıtlamaz.",
      nodes: [
        n("Sözlü", "Hikâye, şiir, sohbet ve anlatı.", "document"),
        n("Kitabî", "Kitap, risale, belge ve tercüme eser.", "document"),
        n(
          "Aktarım",
          "Farklı taşıyıcılar kültürel birikimi sonraki kuşaklara ulaştırır.",
          "chart",
        ),
      ],
      links: ["farklı araç", "ortak işlev"],
    },
  ],
  recall: [
    {
      prompt: "Müderris, kadı ve müftüyü ayıran üç eylem nedir?",
      answer:
        "Öğretmek; yargılamak/hüküm ve kayıt işlemleri; dinî-hukuki görüş/fetva bildirmek.",
    },
    {
      prompt: "Vakıf için dört bileşeni ve bir hatalı genellemeyi söyle.",
      answer:
        "Mal, gelir, hizmet amacı ve yönetim/işletme koşulları. Kurucunun ölümüyle kendiliğinden sona erdiği genellemesi yanlıştır.",
    },
  ],
  modelLimit:
    "İşlev şemaları seçili dönem ve örnekler içindir; bütün kurumları tek biçimli veya tarih boyunca değişmez göstermeyi amaçlamaz. Bir tarihî düşünceyi çağdaş bilimsel doğrulamayla eşitlemez; kişi ve görevler kaynak bağlamında öğrenilir.",
};

export const ottomanNarratives = [
  ottomanPolitics,
  ottomanMilitary,
  ottomanCivilization,
];
const question = (
  id: string,
  prompt: string,
  options: string[],
  answer: number,
  hint: string,
  explanation: string,
  passage?: string,
): Question => ({
  id,
  prompt: txt(prompt),
  passage: passage ? txt(passage) : undefined,
  options: options.map(txt),
  answer,
  hint: txt(hint),
  explanation: txt(explanation),
  skill: id.split("-")[0],
});
export const ottomanQuestions: Record<string, Question[]> = {
  "osmanli-kurulus-siyaseti": [
    question(
      "otp-1",
      "Bir tarihçi Osmanlı kuruluşunu açıklarken gaza çevresini öne çıkarıyor. Başka bir tarihçi uç toplumu, göç ve kurumların birlikte değerlendirilmesini istiyor. Bu örnek hangi ayrımı gösterir?",
      [
        "Aynı olaya ilişkin farklı açıklama yaklaşımları bulunabilir.",
        "Birden fazla görüş varsa tarihsel olaylar hiç yaşanmamıştır.",
        "Bir tarihçinin yorumu olayın kendisiyle aynı tür bilgidir.",
        "Kuruluşun yalnız tek nedeni olduğu kanıtlanmıştır.",
        "Coğrafya bütün toplumsal ilişkileri tek başına açıklar.",
      ],
      0,
      "Bir olayı açıklama biçimiyle olay bilgisinin kendisini ayır.",
      "Gaza vurgusu ve çok etkenli yaklaşım farklı yorum çerçeveleridir. Görüş farkı olayın yokluğunu veya tek nedenin kesinliğini göstermez; yorum ile olay aynı tür bilgi değildir.",
    ),
    question(
      "otp-2",
      "Yeni fethedilen bir bölgede aileler belirli yerlere yerleştiriliyor; başka bir uygulamayla mevcut halkın can-mal güvenliği gözetilip yönetime güveni artırılmaya çalışılıyor. Bu iki uygulama sırasıyla hangileridir?",
      [
        "Devşirme – pençik",
        "İskân – istimâlet",
        "İstimâlet – satın alma",
        "Tımar – ulufe",
        "Vasiyet – çeyiz",
      ],
      1,
      "İlkinde nüfus hareketi, ikincisinde halkla ilişki biçimi var.",
      "İskân nüfus yerleştirme, istimâlet gönül alma ve yerel halkın güvenini kazanma siyasetiyle ilişkilidir. Aynı kalıcılık amacını destekleseler de araçları farklıdır.",
    ),
    question(
      "otp-3",
      "Bu metinden en doğrudan hangisi çıkar?",
      [
        "Bütün Anadolu’da siyasi birlik aynı gün tamamlanmıştır.",
        "Rumeli’ye geçiş yalnız bir olayın sonucudur.",
        "Osmanlıların denizcilik ve tecrübeli insan gücü imkânı artmıştır.",
        "Bütün Bizans yöneticileri sürekli Osmanlı müttefiki olmuştur.",
        "İstanbul 1345’te fethedilmiştir.",
      ],
      2,
      "Metnin doğrudan verdiği insan ve araç birikimini koru.",
      "Komutan ve denizcilik deneyiminin aktarılması, insan gücü ve denizcilik imkânının arttığını destekler. Bunun tek neden olması, bütün birliğin tamamlanması veya İstanbul’un fethi metinde yoktur.",
      "Karesi topraklarıyla birlikte komutan ve denizcilik deneyimi de Osmanlı hizmetine katıldı.",
    ),
    question(
      "otp-4",
      "Aşağıdaki sıralamalardan hangisi eskiden yeniye doğrudur?",
      [
        "Fetret’in sonu – Ankara Savaşı – Niğbolu",
        "Niğbolu – Ankara Savaşı – Fetret’in sonu",
        "Ankara Savaşı – I. Kosova – Fetret’in sonu",
        "Varna – Niğbolu – Ankara Savaşı",
        "II. Kosova – Varna – I. Kosova",
      ],
      1,
      "Niğbolu 1396, Ankara 1402, Fetret’in sonu 1413’tür.",
      "1396 Niğbolu’dan sonra 1402 Ankara ve ardından 1413’te I. Mehmet’in üstünlük kurması gelir. Diğer sıralamalarda bu önce-sonra ilişkilerinden en az biri ters çevrilmiştir.",
    ),
    question(
      "otp-5",
      "Bazı Germiyan topraklarının çeyizle, Hamit topraklarının bir bölümünün bedel ödenerek Osmanlılara katılması hangi genellemeyi doğrudan geçersiz kılar?",
      [
        "Anadolu’da farklı yönetimler bulunuyordu.",
        "Hanedan ilişkileri siyasi sonuç doğurabilir.",
        "Toprak kazanımında farklı araçlar kullanılmıştır.",
        "Bütün toprak kazanımları yalnız savaşla gerçekleşmiştir.",
        "Bedelle satın alma bir genişleme aracı olabilir.",
      ],
      3,
      "İki örnek de savaş dışında bir araç veriyor.",
      "Çeyiz ve satın alma, ‘bütün kazanımlar yalnız savaşla olur’ genellemesine karşı örnektir. Diğer seçenekler verilen örneklerle uyumludur; siyasi birlik hedeftir, kullanılan araçlar farklılaşabilir.",
    ),
    settlementEvidenceQuestion,
    ottomanStraitMapQuestion,
    frontierEvidenceQuestion,
    rumeliContinuityQuestion,
  ],
  "osmanli-askeri-teskilat": [
    question(
      "otm-1",
      "Orhan Bey döneminde oluşturulan ilk düzenli piyade ve atlı birlikler sırasıyla hangileridir?",
      [
        "Yeniçeri – cebeci",
        "Yaya – müsellem",
        "Akıncı – ilmiye",
        "Topçu – müderris",
        "Müsellem – yaya",
      ],
      1,
      "Yaya piyade, müsellem atlıdır; ilk düzenli kuvveti sonraki merkez ocaklarıyla karıştırma.",
      "Orhan Bey döneminde yaya ve müsellem birlikleri kuruldu. Yaya piyade, müsellem atlıdır. Yeniçeri gibi kapıkulu birimleri bu ilk düzenli birliklerle aynı aşama değildir.",
    ),
    question(
      "otm-2",
      "Bir asker merkez hazinesinden ulufe almakta ve kapıkulu süvarileri içinde görev yapmaktadır. Hangisi bu profil için yanlıştır?",
      [
        "Atlı görev yapabilir.",
        "Merkeze bağlı askerî düzen içindedir.",
        "Geliri tımar bölgesinin vergisinden tahsis edilen dirliktir.",
        "Piyade olmayan bir kapıkulu mensubu olabilir.",
        "Yalnız atlı oluşu tımarlı sipahi olduğunu kanıtlamaz.",
      ],
      2,
      "Soruda ulufe açıkça verilmiş; gelir kaynağını değiştiren seçeneği bul.",
      "Ulufe merkez hazinesinden ödemedir; tımar/dirlik vergi geliri başka düzendir. Kapıkulu süvarileri bulunduğu için atlı olmak tımarlı sipahiyi tek başına göstermez.",
    ),
    question(
      "otm-3",
      "Bir görevliye belirli bölgenin vergi gelirleri hizmet karşılığı bırakılmış; görevliden gelirine göre cebelü yetiştirmesi istenmiştir. Bu düzenin verilenden çıkarılamayacak sonucu hangisidir?",
      [
        "Askerî hizmet ile vergi geliri arasında bağ vardır.",
        "Taşrada asker yetiştirilmesi desteklenir.",
        "Hizmet karşılığı gelir tahsisi yapılır.",
        "Görevli toprağı dilediği kişiye özel mülk olarak satabilir.",
        "Sipahi ile cebelü hizmeti ilişkilidir.",
      ],
      3,
      "Gelirin tahsisi ile toprağın özel mülkiyetini ayır.",
      "Tımar belirli gelirlerin hizmet karşılığında tahsisidir; toprağı keyfî özel mülk gibi satma hakkı doğurmaz. Öteki sonuçlar verilen gelir-hizmet-cebelü bağlantısıyla desteklenir.",
    ),
    question(
      "otm-4",
      "Pençik ile devşirme arasındaki temel kaynak ayrımı hangisinde doğrudur?",
      [
        "Pençik bütün köylülerin vergisi; devşirme tımar geliridir.",
        "Pençik askerî okul; devşirme savaş alanındaki birliktir.",
        "Pençik ile devşirme aynı çocukların aynı adla seçilmesidir.",
        "Pençik kapıkulu maaşı; devşirme esnaf dayanışmasıdır.",
        "Pençik savaş esiri temelli; devşirme belirli tebaa ailelerinden kurallı seçim temellidir.",
      ],
      4,
      "İki uygulamanın eğitime değil başlangıçta kimden insan aldığına bak.",
      "Pençik savaş esirlerinin beşte biri ilkesine dayanan kaynaktır. Devşirme ise belirli Hristiyan tebaa ailelerinden seçimdir. Acemi Ocağı eğitim aşaması, ulufe ise ödeme kavramıdır.",
    ),
    question(
      "otm-5",
      "Bir kuşatmada ağır topların taşınması için görevlendirilen ocak, yalnız bu ayırıcı görev dikkate alındığında hangisidir?",
      [
        "Top arabacıları",
        "Müderrisler",
        "Nişancılar",
        "Müftüler",
        "Kadı sicil görevlileri",
      ],
      0,
      "Silahı kullanmakla ağır silahı taşımak ayrı işlerdir.",
      "Ağır topların taşınması top arabacılarının ayırıcı işlevidir. Diğer seçenekler öğretim, bürokrasi, hukuki görüş ve kayıtla ilişkilidir; lojistik görevi bunlara dönüşmez.",
    ),
  ],
  "osmanli-medeniyeti": [
    question(
      "otc-1",
      "Osmanlı tarihindeki askerî sınıf kavramı için hangisi doğrudur?",
      [
        "Yalnız savaş alanında kılıç kullananları kapsar.",
        "Yalnız bütün köylüleri kapsar.",
        "Seyfiye, kalemiye ve ilmiyeyi içeren yönetenler kesimiyle ilişkilidir.",
        "Yalnız gayrimüslim yönetilenleri ifade eder.",
        "Yalnız esnafın gönüllü dayanışma örgütüdür.",
      ],
      2,
      "Günümüzdeki asker sözcüğüyle tarihsel yönetenler terimini eşitleme.",
      "Askerî sınıf Osmanlı kullanımında yönetenler bütünüdür; ilmiye ve kalemiye de bu kapsamdadır. Bu nedenle kadı veya müderrisin işi savaşmak olmasa da sınıf içinde düşünülebilir.",
    ),
    question(
      "otc-2",
      "Bir görevli medresede ders veriyor; ikinci görevli uyuşmazlığı hükme bağlayıp mahkeme kaydını tutuyor; üçüncüsü dinî-hukuki görüş bildiriyor. Sıralama hangisidir?",
      [
        "Müftü – müderris – kadı",
        "Kadı – müftü – müderris",
        "Defterdar – nişancı – beylerbeyi",
        "Müderris – kadı – müftü",
        "Müderris – müftü – kadı",
      ],
      3,
      "Öğretim, hüküm/kayıt ve fetvayı üç ayrı eylem olarak eşleştir.",
      "Medresede öğretim müderris; yargılama ve mahkeme kaydı kadı; fetva/görüş müftüyle ilişkilidir. Üçü aynı ilmiye alanında olsa da yetkileri aynı değildir.",
    ),
    question(
      "otc-3",
      "Bu vakfiye bilgisinden hangisine ulaşılamaz?",
      [
        "Gelir ile hizmet amacı arasında ilişki kurulmuştur.",
        "Yönetim ve harcama koşulları önceden belirlenmiştir.",
        "Gelir sağlayan mal, sosyal hizmeti destekleyebilir.",
        "Dükkân geliri belirli bir amaca tahsis edilmiştir.",
        "Kurucunun ölümüyle bütün hizmetler zorunlu olarak sona erer.",
      ],
      4,
      "Belgede süre sonu veya ölümle bitiş bilgisi verilmiş mi?",
      "Mal, gelir, amaç ve yönetim koşulları açıkça verilmiştir. Kurucunun ölümüyle zorunlu sona erme bu bilgilerden çıkmaz; vakıf süreklilik sağlayabilen bir tahsis düzenidir.",
      "Bir vakfiyede dükkân gelirinin belirli imaret hizmetlerine ayrıldığı, yönetim ve harcama koşullarının yazıldığı belirtilmektedir.",
    ),
    question(
      "otc-4",
      "Bu metindeki bilgiler en doğrudan hangisini destekler?",
      [
        "Tekkenin sosyal ve eğitsel işlevleri birlikte bulunabilir.",
        "Tekke bütün medreselerle aynı program ve diplomaya sahiptir.",
        "Konaklayan herkes kalemiye memurudur.",
        "Bütün şehir tek tarihte bu tekkenin çevresinde kurulmuştur.",
        "Tekkenin temel işi merkez ordusuna ulufe ödemektir.",
      ],
      0,
      "Metindeki iki açık eylemi koru; diploma, görev veya kuruluş tarihi ekleme.",
      "Barınma sosyal hizmete, sohbet tasavvufi/eğitsel işleve kanıttır. Aynı medrese programı, diploma veya bütün şehrin kuruluşu hakkında bilgi yoktur; ulufe askerî ödemedir.",
      "Bir tekkede yolculara barınma sağlanmakta ve halka tasavvufi sohbetler yapılmaktadır.",
    ),
    question(
      "otc-5",
      "Osmanlı yönetiminde resmî yazışma, mali kayıt ve diplomasi işleri en doğrudan hangi görev çevresiyle ilişkilidir?",
      [
        "Reayanın tamamı",
        "Kalemiye",
        "Yalnız yeniçeri piyadeleri",
        "Yalnız akıncılar",
        "Yalnız tekke dervişleri",
      ],
      1,
      "Kalem ehli ifadesinin işlevini düşün.",
      "Kalemiye yazışma, kayıt, maliye ve diplomasiyle ilişkilidir; nişancı, defterdar ve reisülküttap gibi görevleri bu çerçevede düşünürüz. Birlik adı veya genel üretici nüfus aynı görevi tanımlamaz.",
    ),
  ],
};
