import type { GuideSection } from "./guides/types";
import { adrenalAnatomyTitle } from "./thyroidLocationEvidence";

export const urinaryTractTitle = "İki böbreğin karın arka duvarındaki yeri";
export const kidneySectionTitle = "Kesitte korteks, medulla ve toplayıcı yol";
export const nephronOutlineTitle = "Nefron iki komşu yolun çalışma birimidir";
export const glomerulusPathsTitle = "Glomerulusta kan ve süzüntü ayrılır";
export const glomerularBarrierTitle = "Seçici filtrasyon bariyerini katman katman gör";
export const nephronTubuleTitle = "Nefronun beş tüp bölümü";
export const nephronMassTitle = "Bir maddenin nefrondaki bilançosu";
export const nephronProcessTitle = "Süzülmeden atıma dört yön";
export const collectingAdhTitle = "Toplama kanalında ADH etkisi";
export const tubularConcentrationTitle = "Hacim azalınca derişim ne olur?";
export const nephronThresholdTitle = "Süzülen yük ve taşıma maksimumu";
export const dailyRenalBalanceTitle = "Günlük böbrek bilançosu";
export const renalWaterFeedbackTitle = "Su kaybından sonra ADH geri bildirimi";
export const renalBufferTitle = "Karbonik asit ve bikarbonatın görevleri";
export const kidneyStoneTitle = "Böbrek taşının yerini ve akışı izle";
export const dialysisMembraneTitle = "Diyaliz zarında iki taraf";
const distalRegulationTitle = "Distal bölgeyi erken ve geç olarak ayır";
const nitrogenWasteTitle = "Azotlu atığın kaynağını izle";
const urinaryDisorderTitle = "İdrar yollarında yer ve süre";
const kidneySupportTitle = "Diyaliz, nakil ve böbrek sağlığı";

const nitrogenWasteTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  rowHeaders: true,
  headers: ["Atık", "Su ilişkisi ve örnek"],
  rows: [
    ["Amonyak", "Uzaklaştırılması çoğu örnekte bol su gerektirir. Birçok sucul hayvanda başlıca azotlu atıktır."],
    ["Üre", "Amonyağa göre daha az suyla atılabilir. İnsanda başlıca azotlu atıktır ve önemli bölümü karaciğerde oluşur."],
    ["Ürik asit", "Suda az çözünür. Kuşlar ve birçok sürüngen, az su kaybederek uzaklaştırabilir. İnsanda pürin yıkımından oluşur."],
  ],
};

const distalRegulationTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  rowHeaders: true,
  headers: ["Düzenleyici", "Geç distal ve toplama bölgesindeki etki"],
  rows: [
    ["ADH", "Uygun hücrelerde su geçirgenliğini artırır. Suyun geri emilimi çevre derişimine de bağlıdır."],
    ["Aldosteron", "Sodyum geri emilimini ve koşula bağlı olarak potasyum salgılanmasını destekler."],
    ["Asit-baz düzeni", "Bazı hücreler H⁺ salgılar ve bikarbonatın korunmasına katkı verir."],
  ],
};

const urinaryDisorderTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  rowHeaders: true,
  headers: ["Kavram", "Hangi yapı veya zaman?"],
  rows: [
    ["Sistit", "İdrarın depolandığı mesanenin iltihabı."],
    ["Üretrit", "İdrarı mesaneden dışarı taşıyan üretranın iltihabı."],
    ["Akut böbrek hasarı", "Böbrek işlevinin saatler veya günler içinde kötüleşmesi."],
    ["Kronik böbrek hastalığı", "Böbrek yapısı veya işlevindeki sağlık açısından önemli değişikliğin en az üç ay sürmesi."],
  ],
};

const kidneySupportTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  rowHeaders: true,
  headers: ["Kavram", "Temel ilişki"],
  rows: [
    ["Diyaliz", "Bazı çözünmüş atıkların ve fazla suyun uzaklaştırılmasına yardım eder. Böbreğin hormon üretimi gibi başka görevleri vardır."],
    ["Böbrek nakli", "Çalışan bir böbrekle böbrek işlevini karşılamayı amaçlar. Uygunluk ve düzenli izlem gerektirir."],
    ["Böbrek sağlığı", "Kan basıncı ve kan şekerinin kontrolü, tütünden uzak durmak ve ilaçları sağlık uzmanına danışarak kullanmak böbrekleri korumaya yardımcı olur."],
  ],
};

export const urinaryTractSupplements = [
  {
    title: urinaryTractTitle,
    figureTitle: urinaryTractTitle,
    paragraphs: [],
    summary: "Böbrekler omurganın iki yanındadır. İdrar üreterlerden mesaneye ve oradan üretraya gider. Atardamar ve toplardamarlar ayrı kan yoludur.",
  },
  {
    title: nitrogenWasteTitle,
    figureTitle: nitrogenWasteTitle,
    paragraphs: [],
    table: nitrogenWasteTable,
    summary: "İnsanda üre ana azotlu atıktır. Ürik asit pürin yıkımından oluşur. Farklı türlerin kullandığı atılım biçimleri farklı miktarlarda su gerektirebilir.",
  },
  {
    title: kidneySectionTitle,
    figureTitle: kidneySectionTitle,
    paragraphs: [],
    summary: "Korteks dışta, piramitli medulla içtedir. Toplama kanalları piramitlerin ucuna doğru birleşir. İdrar kalikslerden pelvise ve üretere gider. Kan damarları böbreğin çukur kenarından girip çıkar.",
  },
  {
    title: adrenalAnatomyTitle,
    figureTitle: adrenalAnatomyTitle,
    appendSection: true as const,
    paragraphs: ["Böbreğin üstündeki bez ayrı bir organdır. Şemada üstteki küçük bezi ve alttaki böbreği bul. Bez hormon salgılar, böbrek idrarı oluşturur."],
    summary: "Böbreküstü bezi böbreğin üstündeki ayrı bir endokrin organdır.",
  },
  {
    title: kidneyStoneTitle,
    figureTitle: kidneyStoneTitle,
    appendSection: true as const,
    paragraphs: ["Taşlar, idrardaki bazı maddeler kristalleşip biriktiğinde oluşabilir. Bileşimleri farklı olabilir. Küçük bir taş böbrekte durabilir ya da üretere geçebilir. Şemadaki ikinci örnekte taş geçişi daraltır ve idrarın böbrek tarafında birikmesine yol açabilir."],
    summary: "Böbrek havuzcuğu idrarı toplar. Havuzcuktan çıkan üreter daralırsa akış güçleşebilir.",
  },
  {
    title: urinaryDisorderTitle,
    appendSection: true as const,
    paragraphs: [],
    table: urinaryDisorderTable,
    summary: "Sistit ve üretrit yer bildirir. Akut ve kronik tanımları zaman ilişkisini açıklar.",
  },
  {
    title: dialysisMembraneTitle,
    figureTitle: dialysisMembraneTitle,
    appendSection: true as const,
    paragraphs: ["Modelde iki eşit hacim seçici bir zarla ayrılır. Geçebilen üre, yüksek derişimli taraftan düşük derişimli tarafa net yayılır. Büyük protein model zarı geçemez. Bu kapalı model yayılmayı gösterir. Gerçek hemodiyalizde sıvılar akar ve fazla suyun uzaklaştırılması ayrıca düzenlenir."],
    summary: "Geçebilen üre için derişim farkı yayılmayı yönlendirir. Büyük proteinler kan tarafında kalır.",
  },
  {
    title: kidneySupportTitle,
    appendSection: true as const,
    paragraphs: [],
    table: kidneySupportTable,
    summary: "Seçici zar bazı atıkları uzaklaştırmaya yardım eder. İşlev gören bir nakil böbreği birden fazla böbrek görevini yerine getirebilir.",
  },
];

export const nephronSupplements = [
  {
    title: nephronOutlineTitle,
    figureTitle: nephronOutlineTitle,
    paragraphs: ["Bir böbrekte çok sayıda nefron bulunur. Korteksteki bir böbrek cisimciğinden başlayarak süzüntünün tüp ve toplama kanalına ilerleyişini gör. Farklı nefronlar aynı toplama sistemine katılabilir."],
    summary: "Bowman kapsülü kortekstedir. Süzüntü proksimal tüp, Henle kulpu ve distal tüpten toplama sistemine geçer.",
  },
  {
    title: glomerulusPathsTitle,
    figureTitle: glomerulusPathsTitle,
    appendSection: true as const,
    paragraphs: ["Getirici ve götürücü damarların ikisi de kılcal yumağa bağlıdır. Bowman aralığının ayrı çıkışı proksimal tüptür. Şekilde kan ile süzüntüyü ayrı açıp üç okun yönünü karşılaştır."],
    summary: "Kan getirici damardan kılcal yumağa gelir, götürücü damardan ayrılır. Bowman aralığındaki süzüntü tüpe gider.",
  },
  {
    title: nephronTubuleTitle,
    figureTitle: nephronTubuleTitle,
    appendSection: true as const,
    paragraphs: ["Süzüntü, birbirinden farklı tüp bölümlerinden geçer. Dönüşte Henle’nin hangi kolunun suya geçirgen olduğunu çizimde aç. Ardından distal tüpün iki bölümünü karşılaştır."],
    summary: "Proksimal tüpte geniş geri emilim olur. Henle’nin inen kolu suya geçirgendir, çıkan kol tuz geri alır. Distal tüpün ilk ve son bölümleri farklı işlevler taşır.",
  },
  {
    title: glomerularBarrierTitle,
    figureTitle: glomerularBarrierTitle,
    paragraphs: [],
    summary: "Pencereli endotel, bazal membran ve podosit ayakları birlikte seçici filtreyi kurar. Su ve pek çok küçük madde geçebilir. Kan hücreleri ve büyük proteinlerin çoğu damarda kalır.",
  },
  {
    title: collectingAdhTitle,
    figureTitle: collectingAdhTitle,
    appendSection: true as const,
    paragraphs: ["Toplama kanalı, farklı nefronlardan gelen tüp sıvısını alır. ADH bazı hücrelerde su geçirgenliğini artırabilir. Suyun çevre dokuya geçmesi için uygun derişim farkı gerekir. Üre ve sodyum taşınması ayrı süreçlerle düzenlenir."],
    summary: "Toplama kanalında ADH etkisi su geçirgenliğini artırabilir. Suyun geri emilimi çevredeki derişim koşullarına bağlıdır.",
  },
  {
    title: nephronProcessTitle,
    figureTitle: nephronProcessTitle,
    appendSection: true as const,
    paragraphs: ["Dört adımı aç ve okun başladığı bölmeyi belirle. Süzülme ile salgılama tüp sıvısına madde ekler. Geri emilim kana döndürür. Tüpün sonunda kalan miktar idrarla atılır."],
    summary: "Atılan madde = süzülen + salgılanan − geri emilen. Aynı madde ve aynı süre için tüm miktarlar aynı birimle hesaplanır.",
  },
  {
    title: tubularConcentrationTitle,
    figureTitle: tubularConcentrationTitle,
    appendSection: true as const,
    paragraphs: ["Derişim, çözünen miktarının sıvı hacmine bölünmesiyle bulunur. Proksimal tüpte bazı çözünenlerle su birlikte geri alınır. İnen kolda su kaybı derişimi artırabilir. Çıkan kolda tuz geri alınırken tüp sıvısı seyrelir. Çizimdeki miktarlar bu ilişkileri görmeye yarayan öğretim değerleridir."],
    summary: "Çözünen miktarını hacme böl. İkisi aynı oranda azalırsa derişim değişmez. Su azalırsa derişim artabilir, çözünen azalırsa düşebilir.",
  },
  {
    title: nephronThresholdTitle,
    figureTitle: nephronThresholdTitle,
    paragraphs: ["Örnekte taşıma kapasitesi 100 mg/dakikadır. Yük 150 mg/dakikaya çıktığında taşıyıcılar 100 mg/dakika geri emmeye devam eder. Fazla 50 mg/dakika tüpte kalıp atılır. Bu değerler yalnız verilen modelin koşulları içindir."],
    summary: "Yük kapasiteyi aşınca geri emilim kapasite düzeyinde sürer. Modelde 150 süzülür, 100 geri emilir ve 50 mg/dakika atılır.",
  },
  {
    title: distalRegulationTitle,
    paragraphs: [],
    table: distalRegulationTable,
    summary: "ADH su geçirgenliğini, aldosteron sodyum ve potasyum taşınmasını etkiler. Asit-baz düzeninde başka hücreler de rol oynar.",
  },
  {
    title: dailyRenalBalanceTitle,
    figureTitle: dailyRenalBalanceTitle,
    appendSection: true as const,
    paragraphs: ["Kaynağın yaklaşık günlük örneğinde böbreklerden 1.600 litre kan geçer, 180 litre ilk süzüntü oluşur ve 1,5 litre idrar çıkar. Aynı kan gün içinde defalarca dolaşır. İlk süzüntüden çıkan idrar hacmini ayırınca yaklaşık 178,5 litre suyun geri alındığı görülür. Günlük miktarlar kişiye ve koşullara göre değişir."],
    summary: "Geri alınan suyu yaklaşık bulmak için ilk süzüntü hacminden idrar hacmini çıkar. Bu örnekte 180 − 1,5 = 178,5 litre.",
  },
  {
    title: renalWaterFeedbackTitle,
    figureTitle: renalWaterFeedbackTitle,
    appendSection: true as const,
    paragraphs: ["Su kaybında kan plazmasının derişimi artabilir. Hipotalamusta üretilen ADH arka hipofizden kana daha çok salınır. Toplama kanalının su geçirgenliği artar. Çevre dokunun derişimi uygunsa daha çok su geri alınır. Bu yanıt ilk derişim artışına karşı koyar."],
    summary: "Su kaybı örneğinde plazma derişimi artar, ADH salınımı artar ve suyun geri alınması plazmanın seyrelmesine yardım eder.",
  },
  {
    title: renalBufferTitle,
    figureTitle: renalBufferTitle,
    appendSection: true as const,
    paragraphs: ["Solunumla CO₂ uzaklaştırılır. Böbrekler asit atımına ve bikarbonatın korunmasına katkı verir. Arteriyel kan pH’sı için ders referansı 7,35–7,45’tir. Altındaki durum asidemi, üstündeki alkalemidir. Asidoz ve alkaloz bu yönlerde etki eden süreçlerdir."],
    summary: "H₂CO₃ karbonik asittir. HCO₃⁻ bikarbonattır. Solunum ve böbrekler dengenin farklı bileşenlerini düzenler.",
  },
  {
    title: nephronMassTitle,
    figureTitle: nephronMassTitle,
    appendSection: true as const,
    paragraphs: ["Geçebilen tek bir X maddesini izle. Sağlıklı bir kişide ölçüm yapmıyoruz. Modelde X tüpte üretilmiyor, parçalanmıyor ve birikmiyor. Süzülme 100 ve salgılama 5 mg/dk iken geri emilimi 80’den 90’a getir. İdrarla çıkan miktarın değişimini kana dönen miktarla ilişkilendir."],
    recall: [{ prompt: "X için süzülme 60, salgılama 5 ve idrarla atım 15 mg/dk ise tüpten kana dönen miktar kaçtır?", answer: "Tüpe 65 mg/dk girer. 15 mg/dk atıldığına göre 50 mg/dk geri emilir. Sahnede 60, 50 ve 5 değerleriyle denetle." }],
    summary: "Madde korunur. Süzülen ve salgılananın toplamından kana geri emileni çıkar. Aynı maddenin aynı süre içindeki değerlerini kullan.",
  },
];
