import type { GuideSection, WorkedExample } from "./guides/types";

export const phaseComparisonTitle = "Tilakoit ve stromada girenleri, çıkanları karşılaştır";
export const organicCarbonTitle = "Fotosentezde bağlanan karbon nereye gider?";

export const phaseComparison: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Özellik", "Işığa bağlı tepkimeler", "Işığa doğrudan bağlı olmayan tepkimeler"],
  rows: [
    ["Kloroplastta yer", "Tilakoit zarı", "Stroma"],
    ["Işık ve görevli yapılar", "Klorofil ışığı soğurur. Elektron taşıma sistemi görev yapar.", "Işık doğrudan kullanılmaz. Karbon bağlayan enzimler görev yapar."],
    ["Kullanılan maddeler", "Su, ADP, inorganik fosfat (Pi), NADP⁺", "CO₂, ATP, NADPH"],
    ["Oluşan maddeler", "O₂, ATP, NADPH", "Organik ürün öncülü, ADP, Pi ve NADP⁺"],
    ["Suyun fotolizi", "Su parçalanır. Açığa çıkan O₂’nin kaynağı sudur.", "Fotoliz gerçekleşmez."],
    ["ATP’nin görevi", "Işık enerjisi ATP sentezine aktarılır.", "ATP, karbonun organik ürüne katıldığı evrede kullanılır."],
  ],
};

export const organicCarbonPaths = [
  {
    label: "Şeker ve depo",
    nodes: ["Trioz fosfat", "Glikoz öncülleri", "Sükroz veya nişasta"],
    readout: "Bitki, bağlanan karbonu sükroz gibi taşınan şekerlerde veya nişasta gibi depolanan maddelerde kullanabilir.",
  },
  {
    label: "Yağ",
    nodes: ["Trioz fosfat", "Yağ asidi ve gliserol", "Depo yağı"],
    readout: "Fotosentezden gelen karbon, başka tepkimeler yoluyla yağ asitleri ve gliserolün karbon iskeletlerine katılabilir.",
  },
  {
    label: "Protein ve nükleik asit",
    nodes: ["Trioz fosfat", "Karbon iskeletleri", "Amino asit ve nükleotit"],
    readout: "Karbon iskeletlerine kullanılabilir azot kaynakları da katılır. Amino asitler proteinin, nükleotitler nükleik asitlerin yapı taşlarıdır.",
  },
];

export const organicCarbonExample: WorkedExample = {
  title: "Yaprakta yapılan karbonu üç üründe izle",
  prompt: "Yaprak, CO₂’nin karbonunu fotosentezle bağlıyor. Aynı karbon daha sonra yapraktaki nişastanın, tohumdaki yağın ve yapraktaki bir enzimin yapısına girebilir mi?",
  strategy: "Önce ortak organik karbon öncülünü, sonra ürüne ulaşan farklı yolları bul.",
  steps: [
    { label: "Karbonun girişini bul", explanation: "CO₂’nin karbonu stromada organik ürüne katılır. Oluşan üç karbonlu şeker fosfat, birden fazla ürünün öncülü olabilir.", figureTitle: "İki evre birbiriyle bağlantılıdır" },
    { label: "Ürün yollarını ayır", explanation: "Şeker ve depo yolunu, yağ yolunu ve azot da gerektiren yapı taşı yolunu ayrı takip et.", figureTitle: organicCarbonTitle },
  ],
  answer: "Evet. Bağlanan karbon, sonraki sentezlerde nişastanın, yağın ve protein yapılı enzimin karbon iskeletine katılabilir.",
  check: "Protein sentezinde amino asitlerin azotu için ayrıca kullanılabilir bir azot kaynağı gerekir.",
  pitfall: "İlk organik ürünün yalnız glikoz olacağını veya doğrudan protein yapılacağını varsayma.",
};
