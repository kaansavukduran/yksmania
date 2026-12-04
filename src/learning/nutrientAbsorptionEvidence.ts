import type { GuideSection } from "./guides/types";

export const carbohydrateHydrolysisTitle =
  "Karbonhidratı hangi enzim hangi ürüne ayırır?";
export const proteinHydrolysisTitle =
  "Protein bağları nerede ve neyle kesilir?";
export const absorptionVesselTitle = "Villus çıkışından kalbe iki taşıma yolu";
export const chylomicronAssemblyTitle =
  "Emici hücre şilomikronu nasıl paketler?";

const carbohydrates: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Su eklenen besin", "Enzim ve yer", "Ürünler"],
  rows: [
    [
      "Nişasta veya glikojen",
      "Tükürük ve pankreas amilazı. Ağızda başlar, ince bağırsakta sürer.",
      "Maltoz ve diğer kısa zincirler, dallanma bölgelerinde sınır dekstrinleri.",
    ],
    ["Maltoz", "Maltaz · fırçamsı kenar", "İki glikoz"],
    ["Sükroz", "Sükraz · fırçamsı kenar", "Glikoz ve fruktoz"],
    ["Laktoz", "Laktaz · fırçamsı kenar", "Glikoz ve galaktoz"],
    [
      "Sınır dekstrinleri",
      "Dallanmadaki bağları kesebilen enzimler · fırçamsı kenar",
      "Son basamaklarda glikoz",
    ],
  ],
};

const proteins: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Bağın yeri", "Enzim ve ortam", "Ürün"],
  rows: [
    ["Protein zincirinde", "Pepsin · asitli mide", "Daha kısa peptitler"],
    [
      "Büyük polipeptidin içinde",
      "Tripsin ve kimotripsin · ince bağırsak",
      "Küçük peptitler",
    ],
    [
      "Peptidin uçlarında",
      "Karboksipeptidaz veya aminopeptidaz · ince bağırsak",
      "Amino asitler ve kısalan peptitler",
    ],
    [
      "İki amino asit arasında",
      "Dipeptidazlar · bağırsak yüzeyi ve emici hücre",
      "Amino asitler",
    ],
  ],
};

export const digestiveEnzymeSupplements = [
  {
    title: "Ağızdan başlayan karbonhidrat zinciri",
    figureTitle: "Ağızdan başlayan karbonhidrat zinciri",
    paragraphs: [],
  },
  {
    title: carbohydrateHydrolysisTitle,
    table: carbohydrates,
    appendSection: true as const,
    paragraphs: [
      "Ağız ve ince bağırsaktaki amilaz büyük zincirin bazı bağlarını keser. Midenin asidi karışımın içine ulaştıkça tükürük amilazının etkisi azalır. Mide karbonhidrat sindirimi için amilaz salgılamaz. Son ürünler bağırsak yüzeyindeki enzimlerle oluşur.",
    ],
    summary:
      "Maltozdan iki glikoz, sükrozdan glikoz ile fruktoz, laktozdan glikoz ile galaktoz çıkar.",
  },
  {
    title: "Zimojenler için bir etkinleşme ağı kur",
    figureTitle: "Zimojenler için bir etkinleşme ağı kur",
    paragraphs: [],
  },
  {
    title: proteinHydrolysisTitle,
    table: proteins,
    appendSection: true as const,
    paragraphs: [
      "Mide asidi proteinlerin biçimini değiştirir ve pepsinojenin etkinleşmesine elverişli ortam oluşturur. Etkin pepsin, su kullanarak protein bağlarını keser. İnce bağırsakta enteropeptidaz önce tripsini etkinleştirir. Bundan sonra diğer kesim basamakları peptitlerden emilebilen ürünler oluşturur.",
    ],
    summary:
      "Önce gereken proteaz etkinleşir. Enzim peptit bağının hidrolizini hızlandırır.",
  },
];

export const intestinalAbsorptionSupplements = [
  {
    title: "Emilimin iki kapısı: apikal giriş ve bazolateral çıkış",
    figureTitle: "Emilimin iki kapısı: apikal giriş ve bazolateral çıkış",
    paragraphs: [],
  },
  {
    title: "Yağ yolunda yeniden paketleme ve önemli istisna",
    figureTitle: "Yağ yolunda yeniden paketleme ve önemli istisna",
    paragraphs: [],
  },
  {
    title: absorptionVesselTitle,
    figureTitle: absorptionVesselTitle,
    appendSection: true as const,
    paragraphs: [
      "Glikoz ve amino asitlerin çoğu villusun kan kılcalına, ardından kapı toplardamarına katılır. Karaciğeri geçen kan karaciğer toplardamarları ve alt ana toplardamar üzerinden kalbin sağ kulakçığına döner. Uzun zincirli yağ ürünlerinden oluşan şilomikron villusun lenf kılcalına girer. Göğüs kanalı lenfi sol toplardamar birleşimine verir ve parçacıklar kan dolaşımına katılır.",
    ],
    summary:
      "Suda çözünen birçok ürün önce kapı kanına, şilomikronlar önce villusun lenf kılcalına geçer.",
  },
  {
    title: chylomicronAssemblyTitle,
    figureTitle: chylomicronAssemblyTitle,
    appendSection: true as const,
    paragraphs: [
      "Safra tuzları lipaz ürünlerini karışık misellerle emici yüzeye yaklaştırır. Uzun zincirli yağ asitleri ve monoaçilgliserol hücreye alınır. Hücre içinde yeniden trigliserit oluşturulur ve fosfolipit, kolesterol ile apolipoprotein içeren şilomikrona paketlenir. Parçacık hücrenin bağırsak boşluğundan uzak yüzünden çıkar ve lenf kılcalına girer.",
    ],
    summary:
      "Misel bağırsak boşluğundadır. Şilomikron emici hücre içinde oluşur ve lenfe verilir.",
  },
];
