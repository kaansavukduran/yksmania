import type {
  ClozeProps,
  DragMatchProps,
  DragOrderProps,
  FlipCardProps,
  MicroQuizProps,
  NumberInputProps,
  PredictChoiceProps,
  PredictNumberProps,
  StepPlayerProps,
  TimelineProps,
} from "../index";

/*
 * Galeri örnekleri. Hepsi düz, serileştirilebilir veridir: ders oynatıcısı
 * aynı biçimi JSON'dan okuyabilir. Örnekler özgündür, ÖSYM sorusu değildir.
 */
type Data<T> = Omit<T, "onResult" | "onRate" | "onSelect" | "onAttempt" | "onStep" | "onFlip" | "figures">;

export const examples = {
  predictChoice: {
    id: "g-predict-a",
    prompt: "Aynı yükseklikten aynı anda bırakılan bir çelik bilye ile bir tüy, havası boşaltılmış bir tüpte yere nasıl düşer?",
    options: ["Bilye önce düşer.", "Tüy önce düşer.", "İkisi aynı anda düşer.", "Tüy havada asılı kalır."],
    answer: 2,
    outcome: "Boşlukta hava direnci yoktur; iki cisim de g ivmesiyle hızlanır ve aynı anda yere ulaşır.",
    explanation: "Serbest düşmede ivme kütleye bağlı değildir. Günlük hayatta tüyü yavaşlatan şey hava direncidir.",
    reason: true,
  } satisfies Data<PredictChoiceProps>,
  predictNumber: {
    id: "g-predict-b",
    prompt: "Bir iş 6 işçiyle 10 günde bitiyor. Aynı hızda çalışan 15 işçi bu işi kaç günde bitirir? Önce tahmin et.",
    answer: 4,
    tolerance: 0,
    unit: "gün",
    outcome: "Toplam iş 6 × 10 = 60 işçi-gün. 60 ÷ 15 = 4 gün.",
    explanation: "İşçi sayısı ile süre ters orantılıdır: işçi sayısı 2,5 katına çıkınca süre 2,5'e bölünür.",
    reason: "required",
  } satisfies Data<PredictNumberProps>,

  quizBond: {
    id: "g-quiz-a",
    prompt: "NaCl katısında Na ile Cl arasındaki bağ hangi türdendir?",
    options: ["Apolar kovalent bağ", "Polar kovalent bağ", "İyonik bağ", "Metalik bağ", "Hidrojen bağı"],
    answer: 2,
    reasons: [
      "Apolar kovalent bağ aynı ametal atomları arasında, elektronlar eşit paylaşılınca oluşur.",
      "Polar kovalent bağ farklı ametaller arasında olur; Na bir metaldir.",
      "Na elektron verip Na⁺, Cl elektron alıp Cl⁻ olur; zıt yüklü iyonlar birbirini çeker.",
      "Metalik bağ yalnız metal atomları arasında, elektron denizi ile oluşur.",
      "Hidrojen bağı moleküller arası bir etkileşimdir ve H atomu gerektirir.",
    ],
    explanation: "Metal ile ametal arasında elektron aktarımı varsa bağ iyoniktir.",
    retry: 2,
  } satisfies Data<MicroQuizProps>,
  quizParagraph: {
    id: "g-quiz-b",
    prompt: "“Yazar, köyün sessizliğini anlatırken okuru da o sessizliğe çağırır.” Bu cümlede hangi anlatım biçimi ağır basar?",
    options: ["Betimleme", "Tartışma", "Öyküleme"],
    answer: 0,
    reasons: [
      "Bir yerin durumu duyulara seslenerek gösteriliyor: betimleme.",
      "Tartışmada bir görüş savunulur ve karşı görüş çürütülür; burada savunulan bir tez yok.",
      "Öykülemede olaylar zaman içinde ilerler; burada bir olay dizisi yok.",
    ],
    retry: "unlimited",
  } satisfies Data<MicroQuizProps>,

  stepsVelocity: {
    id: "g-steps-a",
    title: "Ortalama hız",
    given: "Bir araç 120 km yolu 1,5 saatte, sonraki 60 km yolu 0,5 saatte alıyor. Ortalama hızı nedir?",
    mode: "choose",
    steps: [
      {
        title: "Toplam yol",
        text: "x = 120 + 60 = 180 km",
        choices: [
          { text: "Toplam yolu bul", correct: true },
          { text: "İki hızın ortalamasını al", reason: "Süreler farklı olduğu için hızların düz ortalaması ortalama hız değildir." },
        ],
      },
      {
        title: "Toplam süre",
        text: "t = 1,5 + 0,5 = 2 saat",
        choices: [
          { text: "Toplam süreyi bul", correct: true },
          { text: "Yolu 1,5 saate böl", reason: "Bu yalnız ilk bölümün hızıdır; bütün yolculuğu kapsamaz." },
          { text: "Süreleri çarp", reason: "Süreler toplanır; çarpımın fiziksel anlamı yok." },
        ],
      },
      { title: "Oran", text: "v = x / t = 180 / 2 = 90 km/sa" },
    ],
    answer: "Ortalama hız 90 km/sa.",
  } satisfies Data<StepPlayerProps>,
  stepsEquation: {
    id: "g-steps-b",
    title: "Birinci dereceden denklem",
    given: "3x + 5 = 20 denklemini çöz.",
    mode: "reveal",
    steps: [
      { text: "İki yandan 5 çıkar: 3x = 15" },
      { text: "İki yanı 3'e böl: x = 5" },
      { text: "Kontrol: 3 · 5 + 5 = 20, eşitlik sağlanıyor." },
    ],
    answer: "x = 5",
  } satisfies Data<StepPlayerProps>,

  orderMitosis: {
    id: "g-order-a",
    prompt: "Mitoz evrelerini oluş sırasına diz.",
    items: [
      { id: "profaz", text: "Profaz: kromozomlar belirginleşir, iğ iplikleri oluşur" },
      { id: "metafaz", text: "Metafaz: kromozomlar hücrenin ortasında dizilir" },
      { id: "anafaz", text: "Anafaz: kardeş kromatitler zıt kutuplara çekilir" },
      { id: "telofaz", text: "Telofaz: çekirdek zarı yeniden oluşur" },
    ],
    explanation: "Akılda tutmak için baş harfler: P, M, A, T.",
  } satisfies Data<DragOrderProps>,
  orderDigestion: {
    id: "g-order-b",
    prompt: "Besinin sindirim kanalındaki yolunu ağızdan başlayarak sırala.",
    items: [
      { id: "agiz", text: "Ağız" },
      { id: "yutak", text: "Yutak" },
      { id: "yemek", text: "Yemek borusu" },
      { id: "mide", text: "Mide" },
      { id: "ince", text: "İnce bağırsak" },
      { id: "kalin", text: "Kalın bağırsak" },
    ],
    revealAfter: 1,
  } satisfies Data<DragOrderProps>,

  matchOrganelles: {
    id: "g-match-a",
    prompt: "Her organeli görevine yerleştir.",
    pairs: [
      { id: "mito", left: "Mitokondri", right: "Oksijenli solunumla ATP üretimi" },
      { id: "ribo", left: "Ribozom", right: "Protein sentezi" },
      { id: "lizo", left: "Lizozom", right: "Hücre içi sindirim" },
      { id: "klor", left: "Kloroplast", right: "Fotosentez" },
    ],
    distractors: [{ id: "x-golgi", text: "Lipit depolama" }],
    explanation: "Kloroplast yalnız bitki ve bazı protistlerde bulunur; mitokondri hemen bütün ökaryotlarda vardır.",
  } satisfies Data<DragMatchProps>,
  matchAuthors: {
    id: "g-match-b",
    prompt: "Eserleri yazarlarıyla eşleştir.",
    pairs: [
      { id: "safahat", left: "Safahat", right: "Mehmet Akif Ersoy" },
      { id: "calikusu", left: "Çalıkuşu", right: "Reşat Nuri Güntekin" },
      { id: "kiralik", left: "Kiralık Konak", right: "Yakup Kadri Karaosmanoğlu" },
    ],
  } satisfies Data<DragMatchProps>,

  timelineOttoman: {
    id: "g-tl-a",
    title: "Osmanlı kuruluş dönemi",
    events: [
      { id: "1299", date: "1299", title: "Beyliğin kuruluşu", detail: "Osman Bey, Söğüt ve Domaniç çevresinde bağımsız beyliğini kurdu." },
      { id: "1302", date: "1302", title: "Koyunhisar Savaşı", detail: "Bizans'a karşı ilk büyük zafer; beylik bölgede tanındı." },
      { id: "1326", date: "1326", title: "Bursa'nın fethi", detail: "Orhan Bey Bursa'yı aldı; şehir başkent oldu." },
      { id: "1329", date: "1329", title: "Palekanon Savaşı", detail: "Bizans'ın Anadolu'daki son büyük karşı saldırısı durduruldu." },
      { id: "1354", date: "1354", title: "Çimpe Kalesi", detail: "Rumeli'ye geçişte ilk kalıcı üs elde edildi." },
      { id: "1363", date: "1363", title: "Sazlıdere Savaşı", detail: "Edirne'nin alınmasının yolunu açtı." },
    ],
  } satisfies Data<TimelineProps>,
  timelineRepublic: {
    id: "g-tl-b",
    title: "Millî Mücadele'den Cumhuriyet'e",
    events: [
      { id: "samsun", date: "19 Mayıs 1919", title: "Samsun'a çıkış", detail: "Mustafa Kemal Paşa'nın Anadolu'ya geçişi." },
      { id: "erzurum", date: "Temmuz 1919", title: "Erzurum Kongresi", detail: "Bölgesel toplanıp ulusal kararlar alındı." },
      { id: "sivas", date: "Eylül 1919", title: "Sivas Kongresi", detail: "Bütün cemiyetler tek çatı altında birleştirildi." },
      { id: "tbmm", date: "23 Nisan 1920", title: "TBMM'nin açılışı", detail: "Ulusal egemenliğe dayalı meclis Ankara'da açıldı." },
      { id: "lozan", date: "24 Temmuz 1923", title: "Lozan Antlaşması", detail: "Yeni Türk devletinin bağımsızlığı uluslararası alanda tanındı." },
      { id: "cumhuriyet", date: "29 Ekim 1923", title: "Cumhuriyet'in ilanı", detail: "Yönetim biçimi cumhuriyet olarak belirlendi." },
    ],
    place: ["sivas", "lozan"],
  } satisfies Data<TimelineProps>,

  numberVelocity: {
    id: "g-num-a",
    prompt: "Bir koşucu 400 m'yi 80 saniyede koşuyor. Ortalama hızı kaç m/s'dir? (v = x / t)",
    answer: 5,
    unit: "m/s",
    tolerance: 0.05,
    explanation: "v = 400 m ÷ 80 s = 5 m/s.",
  } satisfies Data<NumberInputProps>,
  numberMol: {
    id: "g-num-b",
    prompt: "7 g azot gazı (N₂) kaç moldür? (N = 14 g/mol)",
    answer: 0.25,
    unit: "mol",
    relativeTolerance: 0.02,
    showTolerance: true,
    retry: 3,
    explanation: "N₂'nin mol kütlesi 28 g/mol; n = 7 ÷ 28 = 0,25 mol.",
  } satisfies Data<NumberInputProps>,

  clozeConnector: {
    id: "g-cloze-a",
    prompt: "Paragrafı uygun bağlaçlarla tamamla.",
    text: "Kitabı bir solukta okudum, [[ama]] sonunu beğenmedim. Yazar karakterleri iyi kurmuş; [[üstelik]] diyaloglar çok doğal. [[Yine de]] son bölüm aceleyle yazılmış gibi.",
    distractors: ["çünkü", "öyleyse"],
    explanation: "“ama” ve “yine de” karşıtlık, “üstelik” ekleme ilişkisi kurar.",
  } satisfies Data<ClozeProps>,
  clozeGeography: {
    id: "g-cloze-b",
    text: "Türkiye'de en çok yağış [[Doğu Karadeniz]] kıyılarına düşer. En az yağış alan bölge ise [[İç Anadolu]] bölgesidir; burada [[step]] bitki örtüsü yaygındır.",
    distractors: ["maki", "Ege"],
  } satisfies Data<ClozeProps>,

  flipNewton: {
    id: "g-flip-a",
    front: "Newton'un ikinci yasası neyi söyler?",
    back: "Net kuvvet, kütle ile ivmenin çarpımına eşittir: F = m · a. Kuvvet ile ivme aynı yöndedir.",
    hint: "Kuvvet, kütle ve ivme",
  } satisfies Data<FlipCardProps>,
  flipLiterature: {
    id: "g-flip-b",
    front: "Servetifünun döneminin iki önemli romancısı kimdir?",
    back: "Halit Ziya Uşaklıgil (Aşk-ı Memnu, Mai ve Siyah) ve Mehmet Rauf (Eylül).",
  } satisfies Data<FlipCardProps>,
};
