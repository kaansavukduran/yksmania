import type { GuideSection, WorkedExample } from "./guides/types";

export const matterExchangeTitle = "Kloroplast ve mitokondri arasındaki madde yolları";
export const processComparisonTitle = "Fotosentez ve oksijenli solunumda madde ve enerji";

export const processComparison: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Özellik", "Bitkide oksijenli fotosentez", "Bitkide oksijenli solunum"],
  rows: [
    ["Hücrede yer", "Kloroplastta tilakoit zarı ve stroma", "Glikoliz sitozolde, sonraki evreler mitokondride"],
    ["Gerekli koşul", "Işığa bağlı tepkimeler için uygun ışık", "Oksijen ve kullanılabilir organik besin. Karanlıkta da gerçekleşebilir."],
    ["Başlıca maddeler", "CO₂ ve su alınır. Organik ürünler ve O₂ oluşur.", "Organik besin ve O₂ kullanılır. CO₂ ve su oluşur."],
    ["Enerji aktarımı", "Işık enerjisi organik maddenin yapımına katkı sağlar.", "Organik maddenin kimyasal enerjisinin bir bölümü ATP sentezine aktarılır."],
    ["Ortak düzenek", "Tilakoit zarında elektron aktarımı ve ATP sentaz", "Mitokondri iç zarında elektron aktarımı ve ATP sentaz"],
    ["ATP yapımı", "Işığa bağlı fotofosforilasyon", "Substrat düzeyinde ve oksidatif fosforilasyon"],
  ],
};

export const matterExchangeExample: WorkedExample = {
  title: "Karanlıkta kök hücresinde hangi akış sürer?",
  prompt: "Kloroplastı olmayan bir kök hücresine oksijen ve bitkide daha önce yapılmış şeker ulaşabiliyor. Ortam karanlık. Hücre hangi yoldan ATP elde edebilir?",
  strategy: "Her dönüşümün hangi koşulları gerektirdiğini tabloda karşılaştır.",
  steps: [
    { label: "Besinin geldiği yeri belirle", explanation: "Şeker fotosentez yapan dokularda daha önce üretilmiş veya depolanmış olabilir. Depodaki şeker hücreye karanlıkta da ulaşabilir.", figureTitle: matterExchangeTitle },
    { label: "Oksijen ve şekeri birlikte değerlendir", explanation: "Oksijenli solunum uygun organik besini ve oksijeni kullanır. Bu yol karanlıkta da enerji sağlayabilir." },
  ],
  answer: "Kök hücresi oksijenli solunumla ATP elde edebilir.",
  check: "Fotosentez ile solunum birbirine madde sağlayabilir. Bir hücre, gerekli maddeleri çevresinden de alabilir.",
  pitfall: "Karanlıkta fotosentez yavaşlasa veya dursa bile solunumun da duracağını varsayma.",
};
