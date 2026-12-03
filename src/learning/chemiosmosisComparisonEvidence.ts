import type { GuideSection, WorkedExample } from "./guides/types";

export const chemiosmosisComparisonTitle = "İki organelde ortak ilke: kemiosmoz";

const comparisonTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Ölçüt", "Mitokondri", "Kloroplast"],
  rows: [
    ["ATP sentazın bulunduğu zar", "İç zar", "Tilakoit zarı"],
    ["Protonların biriktiği bölme", "Zarlar arası boşluk", "Tilakoit lümeni"],
    ["Protonların döndüğü bölme", "Matriks", "Stroma"],
    ["ATP’nin üretildiği taraf", "Matriks", "Stroma"],
  ],
};

const comparisonExample: WorkedExample = {
  title: "Protonlar nereye dönerse ATP orada oluşur",
  prompt: "Bir çizimde protonlar tilakoit lümeninden ATP sentazla stromaya geçiyor. İkinci çizimde protonlar zarlar arası boşluktan matrikse dönüyor. Hangi organelde hangi tarafta ATP üretilir?",
  strategy: "Proton akışının ATP sentazdan çıktıktan sonra vardığı bölmeyi bul.",
  steps: [
    { label: "Tilakoit zarı", expression: "Lümen → ATP sentaz → stroma", explanation: "Tilakoit zarı kloroplastta yer alır. ATP stromaya bakan tarafta üretilir.", figureTitle: chemiosmosisComparisonTitle },
    { label: "Mitokondrinin iç zarı", expression: "Zarlar arası boşluk → ATP sentaz → matriks", explanation: "ATP mitokondrinin matrikse bakan tarafında üretilir.", figureTitle: chemiosmosisComparisonTitle },
  ],
  answer: "Kloroplastta stroma, mitokondride matriks.",
  check: "Her iki çizimde ATP sentazdaki proton oku yoğunluğun arttığı bölmeden ATP üretilen tarafa gider.",
  pitfall: "Protonların biriktiği bölmeyi ATP’nin üretildiği yer sanmak.",
};

export const chemiosmosisComparisonSupplement = {
  title: chemiosmosisComparisonTitle,
  figureTitle: chemiosmosisComparisonTitle,
  paragraphs: [],
  table: comparisonTable,
  summary: "Protonlar mitokondride zarlar arası boşluktan matrikse, kloroplastta tilakoit lümeninden stromaya döner. İki örnekte de ATP sentaz bu dönüşü ATP sentezine bağlar.",
  examples: [comparisonExample],
};
