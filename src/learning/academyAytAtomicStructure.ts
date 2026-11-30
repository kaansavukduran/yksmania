import type { AcademyEpisode } from "./academyEpisodes";

export const academyAytAtomicStructure = [
  {
    id: "orbital-pansiyonunun-ilk-odasi",
    lessonId: "ayt-modern-atom-elektron-dizilimi",
    title: "Orbital Pansiyonunun İlk Odası",
    place: "Kimya Atölyesi elektron pansiyonu",
    hook: "Aynı enerjideki p orbitallerinde önce tekli yerleşimleri kur.",
    scene: [
      { speaker: "Resepsiyoncu", text: "Üç oda boş. İlk iki elektronu hemen birinci odaya yerleştirdim." },
      { speaker: "Aion", text: "Eş enerjili odaların her birine önce bir elektron yerleştir. Sonra çiftleri kur." },
    ],
    method: "Hund kuralına göre eş enerjili orbitaller önce aynı yönlü birer elektronla dolar. Bir orbital en çok zıt spinli iki elektron alır. p alt kabuğunda aynı türden üç orbital bulunur.",
    activity: { figureTitle: "2p kutularında önce tek elektronları yerleştir", instructions: "p kutularına sırayla elektron ekle. Hangi adımdan sonra ilk çift oluşuyor?" },
    example: { question: "p³ dağılımında kaç eşleşmemiş elektron bulunur?", steps: ["Üç elektron üç ayrı kutuya tek tek yerleşir.", "Üçü de eşleşmemiştir."] },
    challenge: {
      title: "İkinci Pansiyon Kaydı",
      question: "Temel durumda 3p⁴ alt kabuğunda kaç eşleşmemiş elektron bulunur?",
      answers: [
        { label: "2", correct: true, feedback: "İlk üç elektron ayrı orbitallerde. Dördüncü ilk çifti kurar, iki tek elektron kalır." },
        { label: "0", feedback: "Eş enerjili üç kutu önce tekli dolar. Dört elektron iki çift halinde başlamaz." },
        { label: "4", feedback: "Üç p orbitali bulunur. Dördüncü elektron bir orbitalde çift kurar." },
      ],
    },
    ending: "Resepsiyoncu önce boş odaları doldurdu, eşleşmeleri sonra deftere yazdı.",
  },
  {
    id: "kuantum-arsivinin-yanlis-kati",
    lessonId: "ayt-kuantum-sayilari",
    title: "Kuantum Arşivinin Yanlış Katı",
    place: "Kimya Atölyesi alt kabuk arşivi",
    hook: "Baş kuantum sayısına göre izin verilen alt kabuk ve yönelim değerlerini bul.",
    scene: [
      { speaker: "Arşivci", text: "n = 2 katına l = 2 odası ekledim. İki sayının eşit görünmesi hoşuma gitti." },
      { speaker: "Aion", text: "Kat numarasından bir küçüğü son izinli alt kabuktur. Şimdi uygun yönelimleri say." },
    ],
    method: "Baş kuantum sayısı n pozitif tam sayıdır. Bir n için l değerleri 0’dan n − 1’e kadar gider. Belirli l için mₗ tam sayıları −l ile +l arasındadır. Spin kuantum sayısı +1/2 veya −1/2 olabilir.",
    activity: { figureTitle: "l: katmanın içindeki alt kabuk", instructions: "Katmanları aç. Aynı n için kullanılabilen l değerlerini sırasıyla oku." },
    example: { question: "n = 2 katmanında hangi l değerleri vardır?", steps: ["En büyük değer n − 1 = 1.", "l = 0 ve l = 1 kullanılabilir."] },
    challenge: {
      title: "İkinci Kuantum Kayıt Fişi",
      question: "Hangi kuantum sayısı grubu izinlidir?",
      answers: [
        { label: "n = 3, l = 2, mₗ = −2", correct: true, feedback: "l = 2, n = 3 için izinli. mₗ de −2 ile +2 arasındadır." },
        { label: "n = 3, l = 3, mₗ = 0", feedback: "n = 3 katmanında en büyük l = 2’dir." },
        { label: "n = 2, l = 1, mₗ = −2", feedback: "l = 1 için yalnız −1, 0 ve +1 değerleri bulunur." },
      ],
    },
    ending: "Arşivci odaların numaralarını katın izin verdiği aralıkta tuttu.",
  },
  {
    id: "on-elektronlu-cekmecenin-yari-capi",
    lessonId: "ayt-periyodik-sistem-atom-capi",
    title: "On Elektronlu Çekmecenin Yarıçapı",
    place: "Kimya Atölyesi çekim cetveli",
    hook: "Elektron sayıları aynı türleri çekirdekteki proton sayılarına göre karşılaştır.",
    scene: [
      { speaker: "Ölçümcü", text: "Üç kutuda on elektron var. Üç yarıçapı aynı kaydettim." },
      { speaker: "Aion", text: "Elektron sayısını eşitledin. Şimdi çekirdeklerin proton sayılarını karşılaştır." },
    ],
    method: "İzoelektronik türlerde elektron sayısı aynıdır. Benzer elektron diziliminde proton sayısı fazla olan tür elektron bulutunu daha güçlü çeker ve yarıçapı genellikle daha küçüktür. İyonun elektron sayısını atom numarası ve yükle önce hesapla.",
    activity: { figureTitle: "Önce elektron sayısını eşitle", instructions: "İzoelektronik türlerin proton ve elektron sayılarını ayrı incele. Hangisinde elektron bulutu daha çok çekiliyor?" },
    example: { question: "Mg²⁺ ve Na⁺ iyonlarında kaç elektron vardır?", steps: ["Mg atom numarası 12, iki elektron verdiğinde 10 kalır.", "Na atom numarası 11, bir elektron verdiğinde 10 kalır."] },
    challenge: {
      title: "İkinci Yarıçap Kaydı",
      question: "O²⁻, F⁻ ve Na⁺ türlerinin her birinde 10 elektron var. Proton sayıları sırasıyla 8, 9, 11. En büyük yarıçap hangisindedir?",
      answers: [
        { label: "O²⁻", correct: true, feedback: "Aynı elektron sayısında O²⁻ en az protona sahiptir, çekim daha zayıftır." },
        { label: "F⁻", feedback: "Proton sayısı O²⁻'den biraz daha büyük. Elektron bulutu daha çok çekilir." },
        { label: "Na⁺", feedback: "En çok proton Na⁺'da. Aynı elektron sayısında yarıçapı en küçük olan odur." },
      ],
    },
    ending: "Ölçümcü eş elektron fişine proton yükünü de ekledi.",
  },
  {
    id: "enerji-merdiveninin-ucuncu-basamagi",
    lessonId: "ayt-iyonlasma-elektron-ilgisi-en",
    title: "Enerji Merdiveninin Üçüncü Basamağı",
    place: "Kimya Atölyesi iyonlaşma merdiveni",
    hook: "Bir sonraki elektrona geçerken görülen büyük enerji sıçramasını katmanla ilişkilendir.",
    scene: [
      { speaker: "Merdivenci", text: "Üçüncü enerji birden yükseldi. Göstergenin üzerindeki üçüncü düğmeyi değiştirdim." },
      { speaker: "Aion", text: "Üçüncü elektrondan önce hangileri kopmuş? Sonraki elektron hangi katmanda olabilir?" },
    ],
    method: "Ardışık iyonlaşma enerjileri gaz hâlindeki türden elektronları sırayla koparmak için gereken enerjilerdir. Değerlik elektronları bittikten sonra daha içteki bir elektrona geçildiğinde büyük bir artış görülür. Ana grup örneklerinde sıçramadan önce kopan elektron sayısı değerlik elektronlarını gösterir.",
    activity: { figureTitle: "Büyük sıçramayı gerekçeyle oku", instructions: "Basamakları sırayla karşılaştır. Büyük artıştan önce kaç elektronun koparıldığını say." },
    example: { question: "Bir ana grup elementinde ilk büyük sıçrama birinci ve ikinci enerji arasında. Kaç değerlik elektronu beklenir?", steps: ["Daha kolay koparılan ilk elektron değerlikte.", "İkincide iç katmana geçilmiş. Bir değerlik elektronu beklenir."] },
    challenge: {
      title: "İkinci Enerji Merdiveni",
      question: "Ana grup elementinde ilk büyük sıçrama ikinci ve üçüncü iyonlaşma enerjileri arasında görülüyor. Kaç değerlik elektronu beklenir?",
      answers: [
        { label: "2", correct: true, feedback: "İlk iki elektron dış katmandan, üçüncü daha içten koparılır." },
        { label: "3", feedback: "Sıçramanın görüldüğü üçüncü elektron daha içtedir. Dıştakiler sıçramadan önce kopmuştur." },
        { label: "1", feedback: "Bir elektron olsaydı büyük artış ikinci enerjide başlardı." },
      ],
    },
    ending: "Merdivenci basamağın numarasının yanına dış katmanda kalanları işledi.",
  },
  {
    id: "sulfat-defterinin-dort-eksisi",
    lessonId: "ayt-elementler-yukseltgenme",
    title: "Sülfat Defterinin Dört Eksisi",
    place: "Kimya Atölyesi yük denklemi masası",
    hook: "Çok atomlu iyonun toplam yüküne ulaşana kadar yükseltgenme basamaklarını say.",
    scene: [
      { speaker: "Defterci", text: "Formül bitti, bütün yükseltgenme basamaklarını sıfıra eşitledim." },
      { speaker: "Aion", text: "Üstteki iyon yükünü oku. Toplamı hangi sayıya eşitlemen gerekiyor?" },
    ],
    method: "Yükseltgenme basamaklarının toplamı nötr türde sıfır, çok atomlu iyonda iyon yüküne eşittir. Olağan oksit ve oksijenli iyon örneklerinde O çoğunlukla −2’dir. Türün formülündeki her atom kadar katkı yazılır.",
    activity: { figureTitle: "Yük toplamı denklemi", instructions: "Oksijen sayısını ve iyonun toplam yükünü işaretle. Bilinmeyen atom terimini denklemde yalnız bırak." },
    example: { question: "Karbonat CO₃²⁻ iyonunda O = −2 iken C kaçtır?", steps: ["C + 3(−2) = −2.", "C = +4."] },
    challenge: {
      title: "İkinci Yük Fişi",
      question: "PO₄³⁻ iyonunda her O için −2 kullanılırsa P’nin yükseltgenme basamağı kaçtır?",
      answers: [
        { label: "+5", correct: true, feedback: "P + 4(−2) = −3, dolayısıyla P = +5." },
        { label: "+8", feedback: "Bu sonuç toplamı sıfıra eşitlerdi. Fosfat iyonunun toplam yükü −3." },
        { label: "+6", feedback: "−2 toplam yüküne göre hesapladın. Fosfatta iyon yükü −3’tür." },
      ],
    },
    ending: "Defterci en sağdaki iyon yükünü hesabın parçası yaptı.",
  },
] satisfies AcademyEpisode[];
