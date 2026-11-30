import type { AcademyEpisode } from "./academyEpisodes";
import { ball, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

const rateReadings = [
  { temperature: 10, rate: 2 },
  { temperature: 20, rate: 4 },
  { temperature: 30, rate: 7 },
  { temperature: 40, rate: 8 },
  { temperature: 50, rate: 3 },
];

const measuredEnzymeRate: FigureDef = {
  caption: "Her nokta aynı başlangıç koşullarında alınan bir ölçüm. Dikey eksen göreli tepkime hızını gösterir.",
  alt: "Sıcaklık ve göreli tepkime hızı. " + rateReadings.map(({ temperature, rate }) => `${temperature} derecede ${rate} birim`).join(", ") + ".",
  maxHeight: 295,
  draw: () => {
    const x = (temperature: number) => temperature / 10;
    const y = (rate: number) => rate / 2;
    return {
      els: [
        seg(v(0, 0), v(5.5, 0), { tone: "ink" }),
        seg(v(0, 0), v(0, 4.45), { tone: "ink" }),
        txt(v(5.4, -0.65), "Sıcaklık (°C)", "e", { small: true }),
        txt(v(0, 4.7), "Göreli hız", "w", { small: true }),
        ...[0, 2, 4, 6, 8].flatMap((rate) => [
          seg(v(0, y(rate)), v(5.35, y(rate)), { tone: "muted", thin: true }),
          txt(v(0, y(rate)), String(rate), "w", { small: true }),
        ]),
        ...rateReadings.flatMap(({ temperature, rate }) => [
          ball(v(x(temperature), y(rate)), 0.105, "a"),
          txt(v(x(temperature), -0.14), String(temperature), "s", { small: true }),
        ]),
      ],
    };
  },
};

export const academyTytBiomolecules = [
  {
    id: "baronun-kivrimli-yemegi",
    lessonId: "proteinler",
    title: "Baronun Kıvrımlı Yemeği",
    place: "BİYO-KAOS denatürasyon mutfağı",
    hook: "Amino asit sırasıyla proteinin uzaydaki biçimini ayrı izle.",
    scene: [
      { speaker: "Baron Denatüratör", text: "Protein şekil değiştirdi, bütün amino asitler çorbanın dibine ayrıldı!" },
      { speaker: "Aion", text: "Zincir açılmış olabilir. Birincil sıranın değiştiğini ayrıca göstermelisin." },
    ],
    method: "Protein zincirinde amino asitler peptit bağlarıyla bağlıdır. Katlanma, zincire işlevini etkileyen bir biçim verir. Denatürasyon bu üst düzeni bozabilir. Peptit bağlarını keserek amino asitlere ayırmak farklı bir süreçtir.",
    activity: { figureTitle: "Denatürasyon, tüm bağların kesilmesi değildir", instructions: "İki değişimi karşılaştır. Hangi durumda amino asit sırası korunurken uzaydaki düzen değişiyor?" },
    example: { question: "Bir modelde proteinin kıvrımı açılıyor ve peptit bağları yerinde kalıyor. Birincil sıra nasıl değişir?", steps: ["Birincil yapı amino asit dizisidir.", "Peptit bağları ve sıra korunduğu için birincil yapı aynı kalır. Katlanma değişmiştir."] },
    challenge: {
      title: "Baronun İkinci Tutanağı",
      question: "Isıtılan bir protein işlevini kaybediyor. Analizde amino asit sırası aynı. Bu iki gözlemi birlikte hangi olay açıklayabilir?",
      answers: [
        { label: "Tüm peptit bağlarının parçalanması", feedback: "Tüm bağlar kırılsaydı aynı bağlı amino asit dizisi ölçülemezdi." },
        { label: "Katlanmanın bozulması", correct: true, feedback: "Denatürasyon üst yapıyı ve işlevi bozabilir. Dizinin kendisi korunabilir." },
        { label: "Yeni amino asit dizisinin yazılması", feedback: "Deneyde sıra aynı kaldı. Değişen özellik üst yapı olabilir." },
      ],
    },
    ending: "Baron rapora zincirin sırasını ve kıvrımını iki ayrı fotoğrafla kaydetti.",
  },
  {
    id: "enzim-firininin-sicaklik-grafigi",
    lessonId: "enzimler",
    title: "Enzim Fırınının Sıcaklık Grafiği",
    place: "BİYO-KAOS deney tezgâhı",
    hook: "En yüksek ölçümü, bütün sıcaklıklar için bir iddiaya çevirmeden oku.",
    scene: [
      { speaker: "Baron Denatüratör", text: "On dereceden kırka çıktıkça hız arttı. Elli derece kesin kazanır!" },
      { speaker: "Aion", text: "Varsayımı bir kenara yaz. Elli derecenin ölçümüne gerçekten bak." },
    ],
    method: "Enzim tepkime hızını artırır. Sıcaklık ve pH, ölçülen etkinliği değiştirebilir. Bir deneyde yalnız incelenen koşulu değiştir. En yüksek ölçümü raporla. Ölçülmeyen aralıklar için kesin optimum çıkarma.",
    activity: { figureTitle: "pH grafiğinde optimumu ve ölçüm aralığını ayır", instructions: "Modelde pH değerlerini karşılaştır. Gözlenen en yüksek değeri yalnız sınanan aralık için ifade et." },
    example: { question: "20, 30 ve 40 °C’de hızlar sırasıyla 4, 7 ve 5 birim. Ölçümler arasında en yüksek hız hangisinde?", steps: ["En büyük ölçülen hız 7 birim.", "7 birim 30 °C’de ölçüldü. Ölçülmeyen sıcaklıklar hakkında kesin hüküm yok."] },
    challenge: {
      title: "İkinci Hız Grafiği",
      question: "Grafikte görülen sıcaklıklar arasında en yüksek göreli tepkime hızı hangi sıcaklıkta ölçülmüştür?",
      figure: measuredEnzymeRate,
      answers: [
        { label: "30 °C", feedback: "30 °C’de hız 7 birim. Daha yukarıda bir ölçüm noktası var." },
        { label: "50 °C", feedback: "Bu X eksenindeki en büyük sıcaklık. En yüksek hızı Y ekseninden oku." },
        { label: "40 °C", correct: true, feedback: "40 °C’deki nokta 8 birimle ölçülen en yüksek hızdır. Aradaki sıcaklıklar ölçülmedi." },
      ],
    },
    ending: "Baron grafiğin üstüne ‘ölçtüğümüz değerler’ yazdı. Tahmini ayrı kâğıda iliştirdi.",
  },
  {
    id: "iki-vitamin-cekmecesi",
    lessonId: "vitaminler",
    title: "İki Vitamin Çekmecesi",
    place: "BİYO-KAOS depo dolabı",
    hook: "Vitaminleri çözünürlükleriyle ayır ve görevlerini ayrı düşün.",
    scene: [
      { speaker: "Mikro-Bot", text: "Her vitamin enerji paketim. Hepsi aynı çekmeceye!" },
      { speaker: "Aion", text: "Vitaminlerin işlevleri farklı. Çözünürlüklerini iki grupta karşılaştır." },
    ],
    method: "A, D, E ve K yağda, B grubu ve C suda çözünür. Vitaminler doğrudan enerji kaynağı değildir. Farklı biyolojik süreçlerde görev alırlar. Çözünürlük bir sınıflandırmadır.",
    activity: { figureTitle: "İki çözünürlük grubunu ayrı tut", instructions: "İki çözünürlük grubunu aç. Bir örnek vitamin seçip hangi gruba girdiğini tekrar söyle." },
    example: { question: "D ve C vitaminlerinden hangisi yağda çözünür?", steps: ["D, A–D–E–K grubundadır.", "C suda çözünür. Yağda çözünen D’dir."] },
    challenge: {
      title: "Depodaki İkinci Etiket",
      question: "Hangi ikili birlikte yağda çözünen vitaminler grubundadır?",
      answers: [
        { label: "A ve K", correct: true, feedback: "A ve K, A–D–E–K grubunda." },
        { label: "B grubu ve C", feedback: "İkisi de suda çözünür." },
        { label: "D ve C", feedback: "D yağda, C suda çözünür. Bunlar farklı gruplardadır." },
      ],
    },
    ending: "Mikro-Bot çekmecelerin üstüne ‘enerji’ etiketi yapıştırmayı bıraktı.",
  },
  {
    id: "kutuphanenin-uc-parcali-karti",
    lessonId: "nukleik-asitler",
    title: "Kütüphanenin Üç Parçalı Kartı",
    place: "BİYO-KAOS bilgi kütüphanesi",
    hook: "Bir nükleotidin parçalarını bul ve DNA ile RNA şekerlerini ayır.",
    scene: [
      { speaker: "Kütüphaneci", text: "Raf kartında bir harf var. Tek başına nükleotit sayılır!" },
      { speaker: "Aion", text: "Harf bir bazı gösteriyor. Karta şeker ve fosfatı da ekle." },
    ],
    method: "Nükleotit azotlu baz, beş karbonlu şeker ve fosfattan oluşur. DNA’nın şekeri deoksiriboz, RNA’nın şekeri ribozdur. Okul modelinde DNA’da timin, RNA’da urasil kullanılır.",
    activity: { figureTitle: "Üç parçayı birleştir: baz, şeker, fosfat", instructions: "Parçaları ayrı seç. Bir DNA nükleotidinde şekeri değiştirmenin neden yeni bir kimlik oluşturduğunu açıkla." },
    example: { question: "Adenin ve deoksiriboz veriliyor. DNA nükleotidi için hangi tür parça eksik?", steps: ["Adenin baz, deoksiriboz şekerdir.", "Üçüncü parça fosfattır."] },
    challenge: {
      title: "İkinci Raf Kartı",
      question: "Urasil bazlı bir RNA nükleotidini hangi üçlü gösterir?",
      answers: [
        { label: "Urasil, deoksiriboz, fosfat", feedback: "Deoksiriboz DNA’nın şekeridir. RNA için ribozu seç." },
        { label: "Urasil, riboz, fosfat", correct: true, feedback: "RNA’daki urasil, riboz ve fosfatla bir nükleotit oluşturur." },
        { label: "Urasil, riboz", feedback: "Baz ve şeker var. Nükleotit için fosfat da gerekir." },
      ],
    },
    ending: "Kütüphaneci harflerin tek başına raf kartı olmadığını fark etti.",
  },
  {
    id: "golginin-kayip-kargo-sirasi",
    lessonId: "hucre-organelleri",
    title: "Golgi’nin Kayıp Kargo Sırası",
    place: "BİYO-KAOS hücre kargo merkezi",
    hook: "Salgı proteininin üretildiği ve gönderime ayrıldığı yerleri sırala.",
    scene: [
      { speaker: "Mikro-Bot", text: "Paketleri Golgi’de gördüm. Demek hepsini Golgi üretiyor." },
      { speaker: "Aion", text: "Kargoyu geriye izle. Üretim ve adresleme farklı istasyonlarda." },
    ],
    method: "Salgı yoluna giren pek çok protein, granüllü endoplazmik retikulumla ilişkili ribozomlarda sentezlenir. Protein ER’den taşıma vezikülüyle Golgi’ye gider. Golgi’de işlenip uygun hedefe gönderilmek üzere ayrılır.",
    activity: { figureTitle: "Salgı yolu: ribozom, granüllü ER, Golgi, vezikül", instructions: "Kargo oklarını başlangıçtan izle. Üretim, işlem ve gönderim basamaklarını ayrı söyle." },
    example: { question: "Bir salgı proteini ER’den çıktı. İşlenip ayrılmak için sıradaki ana istasyonu nedir?", steps: ["ER’den taşıma vezikülü çıkar.", "Yük Golgi’ye taşınır ve orada işlenebilir."] },
    challenge: {
      title: "İkinci Salgı Paketi",
      question: "Salgı proteininin üretimden gönderime doğru hangi sıra doğru gösterir?",
      answers: [
        { label: "Golgi → ribozom → ER", feedback: "Golgi sonraki işleme ve ayırma istasyonu. İlk üretim ribozomlarda." },
        { label: "ER → lizozom → ribozom", feedback: "Lizozom bu salgı yolunun zorunlu aktarma merkezi değildir. Üretim önce gerçekleşir." },
        { label: "ER’deki ribozom → Golgi → salgı vezikülü", correct: true, feedback: "Protein ribozomda üretilir, Golgi’de işlenip ayrılır ve salgı vezikülüne aktarılır." },
      ],
    },
    ending: "Mikro-Bot pakete üreticiyle gönderici için ayrı satır açtı.",
  },
] satisfies AcademyEpisode[];
