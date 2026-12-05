import { ottomanRoleCluesTitle } from "./ottomanRoleClues";
import { regionalRuleTitle } from "./regionalRuleEvidence";
import { rumeliCrossingTitle } from "./rumeliCrossingEvidence";
import { ottomanConditionsTitle } from "./ottomanConditions";
import type { AcademyEpisode } from "./academyEpisodes";

export const academyTytSeljuksOttoman = [
  {
    id: "hicret-defterinin-iki-sehri",
    lessonId: "islam-medeniyetinin-dogusu",
    title: "Hicret Defterinin İki Şehri",
    place: "Tarih Arşivi şehir geçişi",
    hook: "Göç, antlaşma ve sonraki gelişmeleri tek olay gibi okumadan sırala.",
    scene: [
      { speaker: "Ferman Kuryesi", text: "622 ve 628 sayfalarını üst üste bastım. İki tarih de aynı şehir değişikliği olmalı." },
      { speaker: "Aion", text: "Biri Mekke’den Medine’ye göç, diğeri geçmişteki başka bir diplomasi adımı. Etiketleri ayrı oku." },
    ],
    method: "622 Hicret, Hz. Muhammed ve Müslümanların Mekke’den Medine’ye göçüyle ilişkilidir. 628 Hudeybiye Antlaşması daha sonraki bir diplomatik gelişmedir. Olayları tarih ve gerçekleşme biçimiyle eşleştir.",
    activity: { figureTitle: "Savaş kadar diplomasiye de bak", instructions: "Olay çizgisini sırala. Göç ve antlaşmanın hangi tarihlerde ve hangi türde olaylar olduğunu söyle." },
    example: { question: "622 ve 628 tarihleri önce hangisi gelecek biçimde nasıl eşleştirilir?", steps: ["622 Hicret, 628 Hudeybiye Antlaşması.", "Önce göç, sonra antlaşma yer alır."] },
    challenge: {
      title: "İkinci Şehir Damgası",
      question: "Mekke’den Medine’ye 622’de gerçekleşen göç hangi adla anılır?",
      answers: [
        { label: "Hicret", correct: true, feedback: "622’deki Mekke–Medine göçü Hicret olarak adlandırılır." },
        { label: "Hudeybiye Antlaşması", feedback: "Hudeybiye 628’deki ayrı bir antlaşmadır." },
        { label: "Mekke’nin fethi", feedback: "Soruda Mekke’den Medine’ye göç yer alıyor. Mekke’nin fethi sonraki bir olaydır." },
      ],
    },
    ending: "Kurye her sayfaya aynı damgayı vurmayı bıraktı. Göç ve antlaşma ayrı sırada kaldı.",
  },
  {
    id: "talas-ekspresinin-coklu-bileti",
    lessonId: "turklerin-islamiyeti-kabulu",
    title: "Talas Ekspresinin Çoklu Bileti",
    place: "Tarih Arşivi uzun süreç istasyonu",
    hook: "Bir dönüm noktası ile farklı topluluklarda devam eden süreci ayır.",
    scene: [
      { speaker: "Biletçi", text: "Talas 751. Bütün toplumlar aynı yıl aynı istasyonda indi!" },
      { speaker: "Aion", text: "İlişkilerin değişmesiyle dinin kabulü aynı anda ve herkes için gerçekleşen tek olay değil." },
    ],
    method: "Talas, Türklerle İslam dünyası arasındaki ilişkiler bağlamında ele alınan bir dönüm noktasıdır. İslamiyet’in kabulü farklı Türk topluluklarında farklı zamanlarda ve çok sayıda etkenle gelişti. Olay ve uzun süreç arasında ayrım yap.",
    activity: { figureTitle: "Bir tarih değil, uzun bir süreç", instructions: "Çizgide bir olay ile farklı dönemlerdeki kabulleri ayır. Tek tarihin neden bütün süreci açıklamadığını söyle." },
    relatedActivity: { figureTitle: regionalRuleTitle, instructions: "Arşivin sonraki bir duraktaki yönetim kaydını aç. Bölge görevi, para basma izni ve dış siyaset hangi kutulardan geçiyor?" },
    example: { question: "751’de Talas’ın gerçekleşmesi bütün Türk topluluklarının o yıl İslamiyet’i kabul ettiğini kanıtlar mı?", steps: ["751 bir olayın tarihidir.", "Toplulukların kabulleri farklı zamanlarda gerçekleşir, tek tarih yeterli kanıt vermez."] },
    challenge: {
      title: "İkinci Süreç Bileti",
      question: "Türk topluluklarının İslamiyet’i kabulü için hangi ifade tarihsel süreci daha doğru anlatır?",
      answers: [
        { label: "Bütün topluluklarda aynı gün tamamlandı.", feedback: "Tek olay tarihi farklı bölgelerdeki uzun süreci açıklamaz." },
        { label: "Farklı topluluklarda farklı zaman ve etkenlerle gelişti.", correct: true, feedback: "İlişkiler ve kabul farklı bölgelerde ve dönemlerde gelişti." },
        { label: "Bu süreçte hiçbir siyasi veya toplumsal ilişki etkili olmadı.", feedback: "Siyasi, toplumsal ve kültürel ilişkiler süreci değerlendirmede dikkate alınır." },
      ],
    },
    ending: "Biletçi zaman çizgisine tek nokta yerine farklı durakları işletti.",
  },
  {
    id: "selcuklu-cizelgesinin-uc-duragi",
    lessonId: "selcuklu-yerlesme-devletlesme",
    title: "Selçuklu Çizelgesinin Üç Durağı",
    place: "Tarih Arşivi Anadolu çizelgesi",
    hook: "1071, 1176 ve 1243’ü ait oldukları olaylarla birlikte tut.",
    scene: [
      { speaker: "Arşivci", text: "Miryokefalon ve Kösedağ aynı fişte durabilir. Yüz yıl burada çok değil!" },
      { speaker: "Aion", text: "Tarih aralığı kadar sonuç da değişiyor. Fişi olay ve tarihle eşleştir." },
    ],
    method: "1071 Malazgirt, 1176 Miryokefalon ve 1243 Kösedağ farklı dönemlerin olaylarıdır. Kösedağ sonrasında Anadolu Selçukluları üzerinde Moğol etkisi arttı. Zayıflama bir süreci, olay tarihi ise belirli bir dönüm noktasını gösterir.",
    activity: { figureTitle: "Üç baskı hattını karıştırma", instructions: "Çizgide olayları sırala. Her tarihte hangi siyasi baskının veya dengenin değiştiğini oku." },
    example: { question: "1176 mı önce, 1243 mü?", steps: ["Önce 1176 Miryokefalon gerçekleşti.", "1243 Kösedağ daha sonra gelir."] },
    challenge: {
      title: "İkinci Anadolu Fişi",
      question: "Anadolu Selçukluları üzerinde Moğol etkisinin artmasıyla ilişkilendirilen 1243 olayı hangisidir?",
      answers: [
        { label: "Malazgirt", feedback: "Malazgirt 1071’de gerçekleşti. 1243’teki olayı seç." },
        { label: "Miryokefalon", feedback: "Miryokefalon 1176’dadır. Moğol baskısıyla verilen olay farklıdır." },
        { label: "Kösedağ", correct: true, feedback: "1243 Kösedağ, Moğol etkisinin artmasıyla ilişkilendirilir." },
      ],
    },
    ending: "Arşivci zaman çizgisine yalnız sayıları değil sonuçların adlarını da yazdı.",
  },
  {
    id: "sogut-arsivinin-iki-kurulus-kayitcisi",
    lessonId: "osmanli-kurulus-siyaseti",
    title: "Söğüt Arşivinin İki Kayıtçısı",
    place: "Tarih Arşivi beylik masası",
    hook: "Kurye bütün belgelere aynı mührü basmadan her kaydın neyi gösterdiğini bul.",
    scene: [
      { speaker: "Ferman Kuryesi", text: "Mühür takıldı. Ne koysam üstüne ‘savaş’ yazıyor. Satış makbuzu da sırada." },
      { speaker: "Aion", text: "Makbuzu kurtar. Bedel yazıyorsa satın alma, hanedan evliliğiyle çeyiz verildiyse başka bir yol var." },
      { speaker: "Ferman Kuryesi", text: "Karesi dosyasına ‘Rumeli işini bitirdik’ damgasını vurayım mı?" },
      { speaker: "Aion", text: "Önce komutanları, denizcilik kaydını ve karşı kıyıdaki üssü ayrı yerlerine koy." },
    ],
    method: "Anadolu’da siyasi genişlemenin yolu belgeye göre değişir. Savaş, satın alma, çeyiz ve vasiyeti olayın kendi kaydından ayır. Karesi ile Rumeli arasında da toprak devri, denizcilik imkânı ve üs edinme farklı kanıtlar ister.",
    activity: { figureTitle: "Anadolu’da birliği yalnız savaşla arama", instructions: "Dört kayıttan birini aç. Toprak aktarımının hangi yolla gerçekleştiğini söyle." },
    relatedActivity: { figureTitle: rumeliCrossingTitle, instructions: "Kuryenin Karesi dosyasını aç. Sonraki belgeleri ekle ve hangisinin karşı kıyıdaki üssü gösterdiğini bul." },
    example: { question: "Bir kayıt bölgenin bedel karşılığında devredildiğini söylüyor. En doğrudan hangi yöntem?", steps: ["Bedel ödendiği belirtilmiş.", "Bu kanıt satın alma yöntemini destekler."] },
    challenge: {
      title: "İkinci Beylik Kaydı",
      question: "Bir belgede toprağın hanedan evliliği sırasında çeyiz olarak verildiği yazıyor. Belge hangi yöntemle genişlemeye örnektir?",
      answers: [
        { label: "Evlilik bağıyla siyasi edinim", correct: true, feedback: "Hanedan evliliği ve çeyiz, aktarımın yöntemini açıkça gösterir." },
        { label: "Yalnız savaşla ele geçirme", feedback: "Savaş bilgisi verilmemiş. Belgede evlilik bağı yer alıyor." },
        { label: "Bedel karşılığında satın alma", feedback: "Satın alma için bedel veya satış belirtilmeliydi. Burada çeyiz var." },
      ],
    },
    ending: "Kurye makbuzu geri aldı. Arşivde artık her mühür kendi belgesinin yanında."
  },
  {
    id: "ocak-ve-timarin-ayri-defterleri",
    lessonId: "osmanli-askeri-teskilat",
    title: "Ocak ve Tımarın Ayrı Defterleri",
    place: "Tarih Arşivi kurum odası",
    hook: "Kâtibin atlı gördüğü her kayda bastığı tımar mührünü durdur.",
    scene: [
      { speaker: "Kâtip", text: "Kapıkulu ve tımarlı sipahi aynı maaş defterine girsin." },
      { speaker: "Aion", text: "Klasik modelde biri merkezle, diğeri dirlik geliriyle ilişkilendirilir." },
      { speaker: "Kâtip", text: "Atlı olan iki kayda da tımar mührü bastım. Atlar dilekçe yazıp itiraz edebilir." },
      { speaker: "Aion", text: "Atları bekletme, ödeme satırını oku. Merkezden ulufe alan süvari de var. Dirlik geliri ile cebelü bağı öteki kaydın ipucu." },
    ],
    method: "Kapıkulu kuvvetleri merkeze bağlı sürekli teşkilat içinde ele alınır. Tımarlı sipahiler belirli dirlik gelirleri ve yükümlülükleriyle ilişkilidir. Bir kurumu tanırken gelir, bağlılık ve görev ayrı ölçütlerdir.",
    activity: { figureTitle: "Kapıkulu ile tımarlı sipahiyi üç eksende ayır", instructions: "Gelir, bağlılık ve görev kartlarını sırayla karşılaştır. Aynı görünen bir özelliği tek ölçüt yapma." },
    relatedActivity: {
      figureTitle: ottomanConditionsTitle,
      instructions: "Birliğin geliri kutusunu aç. İlk kayıtta ve değişen kayıtta hangi kanıtın kurum adı için yeterli olduğunu karşılaştır.",
    },
    example: { question: "Bir kayıtta doğrudan merkezden ulufe verildiği belirtiliyor. Hangi modelle daha uyumlu?", steps: ["Ulufe merkezî ödeme bağını işaretler.", "Bu özellik kapıkulu teşkilatıyla uyumludur."] },
    challenge: {
      title: "İkinci Teşkilat Defteri",
      question: "Klasik Osmanlı modelinde bir görevlinin hizmeti karşılığında belirli vergi gelirlerinden yararlanması ve buna bağlı askerî yükümlülükleri olması hangi yapıya uyar?",
      answers: [
        { label: "Medrese", feedback: "Medrese eğitim kurumudur. Soru dirlik geliri ve yükümlülük bağıyla ilgili." },
        { label: "Tımar düzeni", correct: true, feedback: "Belirli vergi geliri ile hizmet yükümlülüğünün ilişkilendirilmesi tımar modeline uyar." },
        { label: "Merkezî ulufe düzeni", feedback: "Ulufe düzeni merkezden maaş ödeme biçimidir. Verilen özellik dirlik gelirini işaret ediyor." },
      ],
    },
    ending: "Kâtip defterleri görev ve gelir şartına göre yeniden dizdi.",
  },
  {
    id: "ilmiyenin-uc-imza-kosesi",
    lessonId: "osmanli-medeniyeti",
    title: "İlmiyenin Üç İmza Köşesi",
    place: "Tarih Arşivi kurum masası",
    hook: "Ders veren, hüküm veren ve görüş bildiren görevleri ayır.",
    scene: [
      { speaker: "Kâtip", text: "Medresedeki dersi kadı hükmü diye arşivledim. Hepsi aynı imzayı kullanır." },
      { speaker: "Aion", text: "İlmiye içinde farklı görevler var. Hangi kişi hangi işi yaptı?" },
      { speaker: "Kâtip", text: "Arşiv kedisi bir minderi işgal etmiş. Ayak izleriyle orayı medrese ilan etmiş." },
      { speaker: "Aion", text: "Bir minderle yalnız barınmayı biliyoruz. Tasavvufi sohbet ya da düzenli ders kaydı varsa onu da oku." },
    ],
    method: "Klasik Osmanlı kurumsal modelinde müderris medresede eğitim verir. Kadı yargı görevi yürütür. Müftü dinî-hukukî konularda görüş bildirir. Görevi soran maddede eylemi tanımla.",
    activity: { figureTitle: "İlmiye: ders, hüküm ve görüşü ayır", instructions: "Ders, hüküm ve görüş kartlarını aç. Bu işlere karşılık gelen görevleri birbirinden ayır." },
    relatedActivity: { figureTitle: ottomanRoleCluesTitle, instructions: "Minderin yanındaki kaydı aç. Sohbetle düzenli dersin gösterdiği kurumları, hükümle görüşün gösterdiği görevleri karşılaştır." },
    example: { question: "Bir kişi medresede öğrencilere ders veriyor. Bu eylem hangi görevi işaret eder?", steps: ["Verilen iş eğitimdir.", "Medrese eğitiminde müderris görevlidir."] },
    challenge: {
      title: "İkinci İmza Kaydı",
      question: "Klasik Osmanlı modelinde bir hukuk uyuşmazlığını mahkemede hükme bağlayan görevli kimdir?",
      answers: [
        { label: "Müderris", feedback: "Müderris eğitim verir. Mahkeme hükmü başka görev alanındadır." },
        { label: "Müftü", feedback: "Müftü görüş bildirir. Sorudaki iş bir uyuşmazlığı hükme bağlamak." },
        { label: "Kadı", correct: true, feedback: "Yargılama ve mahkemede hükme bağlama kadının görevleri arasındadır." },
      ],
    },
    ending: "Kâtip imzaları aynı çekmeceye koymadı. Her belgeyi eylemine göre kaydetti.",
  },
] satisfies AcademyEpisode[];
