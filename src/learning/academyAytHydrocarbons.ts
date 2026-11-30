import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytHydrocarbons = [
  {
    id: "hidrojen-sayacinin-dalli-yolu",
    lessonId: "alkanlar",
    title: "Hidrojen Sayacının Dallı Yolu",
    place: "Kimya Atölyesi açık zincir hattı",
    hook: "Dallanma değişse bile açık zincirli doymuş hidrokarbonun genel formülünü kur.",
    scene: [
      { speaker: "Sayman", text: "Zincire bir yan sokak ekledim. Formül fişindeki hidrojenlerden birini otomatik sildim." },
      { speaker: "Aion", text: "Yeni bir halka ya da çoklu bağ var mı? Karbonlar yine dörder bağ tamamlıyor." },
    ],
    method: "Bir alkan yalnız C ve H içerir. Açık zincirli doymuş bir C iskeletinde n karbon ve n − 1 C–C bağı vardır. Bu bağlar toplam 2(n − 1) karbon değerliği kullanır. Kalan 4n − 2(n − 1) = 2n + 2 bağa H gelir. Aynı n ile farklı dallanma farklı yapı verebilir.",
    activity: { figureTitle: "Genel formülü bir ağaçtan çıkar", instructions: "Karbon sayısını değiştir. C–C bağlarını sayıp kalan değerliklerin kaç hidrojen aldığını kontrol et." },
    example: { question: "Bir açık zincirli doymuş hidrokarbonda dört C varsa kaç H vardır?", steps: ["n = 4 ve C–C bağı sayısı üç.", "2n + 2 = 10. Formül C₄H₁₀."] },
    challenge: {
      title: "Yedi Karbon Fişi",
      question: "Halkasız ve bütün C–C bağları tek olan bir hidrokarbonun yedi karbonu var. Dallanmış yapısının molekül formülü nedir?",
      answers: [
        { label: "C₇H₁₆", correct: true, feedback: "Açık doymuş zincirde 2·7 + 2 = 16 H. Dallanma bu toplamı değiştirmez." },
        { label: "C₇H₁₄", feedback: "Bu, tek halka ya da bir çift bağ taşıyan bir hidrokarbonla uyumlu olabilir. Soruda ikisi de yok." },
        { label: "C₇H₂₈", feedback: "Her C için dört H yazarsan C–C bağlarının kullandığı değerlikleri iki kez saymış olursun." },
      ],
    },
    ending: "Sayman dallanmayı yeni formül diye kaydetmeyi bıraktı. Yapı çizimlerine ayrı dosya açtı.",
  },
  {
    id: "karbon-halkasinin-eksik-duragi",
    lessonId: "ayt-sikloalkanlar",
    title: "Karbon Halkasının Eksik Durağı",
    place: "Kimya Atölyesi halka çevre yolu",
    hook: "Açık zincirin iki ucunu bağlamanın hidrojen sayısını nasıl değiştirdiğini bul.",
    scene: [
      { speaker: "Şehir Plancısı", text: "Çevre yolunu kapattım. Uçlarda duran bütün hidrojenler de yerinde dursun." },
      { speaker: "Aion", text: "İki uç birbirine bağlanırsa ikisinin de yeni bağa yer açması gerekir." },
    ],
    method: "Açık doymuş CₙH₂ₙ₊₂ zinciri tek halkaya kapanırsa iki uç arasında ek C–C bağı kurulur. Her uç bir H bağını kaybeder. Tek halkalı ve yalnız tek bağlı hidrokarbon CₙH₂ₙ olur. Aynı formül açık zincirde bir çift bağla da görülebilir.",
    activity: { figureTitle: "Halka kapatırken ne değişir?", instructions: "Açık ve kapalı iskeletlerde uç karbon bağlarını say. Halka kapanınca hangi iki H bağının ayrıldığını gör." },
    example: { question: "Açık C₅H₁₂ iskeleti tek bağla halkaya kapanıyor. Hidrojen sayısı kaç olur?", steps: ["Yeni C–C bağı toplam iki değerlik kullanır.", "12 − 2 = 10 H."] },
    challenge: {
      title: "Altı Durağın İki Haritası",
      question: "Altı karbonlu, tek halkalı ve çift bağı bulunmayan bir hidrokarbon için hangisi doğrudur?",
      answers: [
        { label: "C₆H₁₂. Bir açık zincirli alken de aynı formüle sahip olabilir.", correct: true, feedback: "Bir halka açık doymuş yapıya göre iki H eksiltir. Tek çift bağ da formülde aynı eksilmeyi yapar." },
        { label: "C₆H₁₄. Halka oluşumu değerlikleri değiştirmez.", feedback: "Kapanışta bir yeni C–C bağı, iki H bağının yerini alır." },
        { label: "C₆H₁₀. İki H her uçtan ayrı ayrı çıkar.", feedback: "Her uç bir H bağı kaybeder, toplam iki. Dört eksilme bu modele uymaz." },
      ],
    },
    ending: "Şehir plancısı kapalı güzergâhı çizdi ve eksilen iki durak etiketini kaldırdı.",
  },
  {
    id: "cift-bag-kapicisinin-iki-listesi",
    lessonId: "ayt-alkenler",
    title: "Çift Bağ Kapıcısının İki Listesi",
    place: "Kimya Atölyesi dönmeyen çift bağ kapısı",
    hook: "Cis–trans olasılığı için çift bağın iki ucundaki grupları ayrı değerlendir.",
    scene: [
      { speaker: "Kapıcı", text: "Kapıda çift bağ gördüğüm herkese iki farklı bilet bastım." },
      { speaker: "Aion", text: "Bir karbonun iki yanında aynı grup varsa o uç yer değiştirince ikinci düzen oluşmaz." },
    ],
    method: "Çift bağ, π bağından dolayı serbestçe dönmez. Cis ve trans gibi geometrik izomerlik için çift bağdaki her karbon iki farklı gruba bağlı olmalı. Karşılaştırılabilir iki grubun aynı tarafta ya da karşı tarafta olması ayrı düzen verir.",
    activity: { figureTitle: "Cis–trans için önce iki karbonu incele", instructions: "İki karbonu ayrı say. Grubu aynı olan karbonda yer değiştirmenin yeni bir izomer oluşturup oluşturmadığını karşılaştır." },
    example: { question: "CH₂=CH–CH₃ için cis–trans olabilir mi?", steps: ["Soldaki çift bağ karbonunda iki H var.", "Bu uç iki farklı grup taşımıyor. Cis–trans olmaz."] },
    challenge: {
      title: "İki Yapının Bilet Denetimi",
      question: "I: CH₃–CH=CH–CH₃. II: CH₂=C(CH₃)₂. Hangisi cis–trans izomerliği gösterebilir?",
      answers: [
        { label: "Yalnız I", correct: true, feedback: "I’de iki C de H ve CH₃ taşıyor. II’de her uçta birbirine eş iki grup bulunuyor." },
        { label: "I ve II", feedback: "Çift bağ tek başına yetmez. II’de solda iki H, sağda iki CH₃ var." },
        { label: "Hiçbiri", feedback: "I her çift bağ karbonunda iki farklı grup taşıyor. İki metil aynı ve karşı tarafta yer alabilir." },
      ],
    },
    ending: "Kapıcı tek çift bağ simgesine bakmak yerine her iki ucun grup listesini okudu.",
  },
  {
    id: "asetilenin-yuk-asansoru",
    lessonId: "ayt-alkinler",
    title: "Asetilenin Yük Asansörü",
    place: "Kimya Atölyesi üçlü bağ katı",
    hook: "Üçlü bağdaki iki pi katını takip ederek tam hidrojen katılmasını dengele.",
    scene: [
      { speaker: "Asansörcü", text: "Asetilen bir kat aşağı indi. Artık ikisine de doymuş mührü vurayım." },
      { speaker: "Aion", text: "İlk katılmadan sonra çift bağ kalır. Tam doymuş ürüne kadar bir kat daha var." },
    ],
    method: "Asetilen C₂H₂, iki C arasında bir σ ve iki π bağı taşır. İdeal tam hidrojen katılması bağ derecesini üçlüden tekliye indirir. Her bir π bağı için bir H₂ gerekir. C₂H₂ + 2H₂ → C₂H₆ denklemi atomları korur.",
    activity: { figureTitle: "Brom katılmasının iki basamağı", instructions: "İki katılma adımını aç. Etinin üçlü bağından çift ve tek bağa geçerken π bağlarını say." },
    example: { question: "1 mol asetilen için tam katılmada kaç mol H₂ tüketilir?", steps: ["Üçlü bağın iki π bileşeni var.", "İkisini de doyurmak için 2 mol H₂ gerekir."] },
    challenge: {
      title: "Yarım Molün Tam Yolculuğu",
      question: "İdeal tam katılma modelinde 0,50 mol C₂H₂ tamamen C₂H₆’ya dönüyor. Ne kadar H₂ tüketilir?",
      answers: [
        { label: "1,00 mol", correct: true, feedback: "Bir mol C₂H₂, iki mol H₂ tüketir. 0,50·2 = 1,00 mol." },
        { label: "0,50 mol", feedback: "Bu yalnız bir katılma basamağı için yeterlidir. Tam üründe C=C de kalmaz." },
        { label: "2,00 mol", feedback: "2,00 mol, 1 mol asetilenin tüketimidir. Başlangıç 0,50 mol." },
      ],
    },
    ending: "Asansörcü ara katla son durak için iki ayrı zil yaptı.",
  },
  {
    id: "benzenin-iki-sahte-fotografi",
    lessonId: "ayt-arenler",
    title: "Benzenin İki Sahte Fotoğrafı",
    place: "Kimya Atölyesi aromatik halka arşivi",
    hook: "Benzenin iki Kekulé çizimini tek bir delokalize yapının gösterimleri olarak yorumla.",
    scene: [
      { speaker: "Fotoğrafçı", text: "Çift bağlar bir karede solda, öbür karede sağda. İki madde diye ayrı fiyat yazdım." },
      { speaker: "Aion", text: "İki çizim aynı molekülü tarif ediyor. Ölçülen bağ uzunluklarının hepsine bak." },
    ],
    method: "Benzende altı C düzlemsel halka yapar. π elektronları halka boyunca delokalizedir. İki Kekulé çizimindeki ayrı tek ve çift bağ gibi görünen konumlar, yapıyı yazmanın yollarıdır. Gerçek halkadaki altı C–C bağı birbirine eşdeğerdir.",
    activity: { figureTitle: "Kekulé gösterimleri neyi anlatır?", instructions: "İki Kekulé çizimi ve ortak halka gösterimini aç. Karbonların aynı yerlerde kaldığını ve π elektronlarının nerede temsil edildiğini bul." },
    example: { question: "Bir Kekulé çizimi döndürüldüğünde çift bağ konumları değişiyor gibi görünebilir. Yeni molekül oluşur mu?", steps: ["Atomların bağlandığı komşular değişmez.", "İki çizim aynı benzenin eşdeğer gösterimidir."] },
    challenge: {
      title: "Halka Boylarının Kayıt Masası",
      question: "Saf benzenin halkasında altı C–C bağ uzunluğunun eşit ölçülmesi hangi açıklamayla uyumludur?",
      answers: [
        { label: "π elektronları halka boyunca delokalizedir.", correct: true, feedback: "Yerel üç çift bağ yerine π sistemi bütün halkaya yayılır. Bağlar eşdeğer olur." },
        { label: "Halkada üç kalıcı kısa ve üç kalıcı uzun C–C vardır.", feedback: "Bu, ölçümde iki uzunluk grubu bekletir. Verilen gözlem altısının eşit olması." },
        { label: "Altı karbon arasında π elektronları yoktur.", feedback: "Eşit uzunluk, π sisteminin yokluğunu göstermiyor. Delokalize π elektronları yapıya katılır." },
      ],
    },
    ending: "Fotoğrafçı iki fişi tek dosyaya bağladı. Yeni bir madde icat etmedi.",
  },
] satisfies AcademyEpisode[];
