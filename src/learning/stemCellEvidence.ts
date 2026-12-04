import type { GuideSection } from "./guides/types";

export const stemCellPotentialTitle = "Kök hücrenin potansiyeli";

export const stemCellSource = {
  label: "NIH · Kök hücrelerin temel özellikleri",
  url: "https://stemcells.nih.gov/info/basics/stc-basics/",
};

export const stemCellLineages = [
  {
    stage: "Embriyonik",
    source: "Embriyonik\nkök hücre",
    branches: ["Sinir hücresi", "Kas hücresi", "Bağırsak\nepiteli"],
    readout: "Pluripotent embriyonik kök hücrelerden üç embriyonik tabakayla ilişkili farklı hücre tipleri gelişebilir. Şema her tabakadan bir örnek gösteriyor.",
  },
  {
    stage: "Kordon kanı",
    source: "Kordon kanı\nkan yapıcı kök hücresi",
    branches: ["Alyuvar", "Akyuvar", "Megakaryosit"],
    readout: "Kordon kanındaki kan yapıcı kök hücreler kan hücrelerinin soylarına katkı sağlar. Trombositler megakaryositlerden ayrılan parçalardır.",
  },
  {
    stage: "Yetişkin doku",
    source: "Bağırsak\nkök hücresi",
    branches: ["Emilim\nhücresi", "Mukus salgılayan\nhücre"],
    readout: "Buradaki yetişkin doku örneği bağırsak epitelidir. Kök hücre birden fazla bağırsak hücresi tipine kaynak olabilir.",
  },
] as const;

const stemCellComparison: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Kaynak", "Farklılaşma örneği", "Kanıtı nasıl okumalı?"],
  rows: [
    ["Embriyonik kök hücre", "Üç embriyonik tabakayla ilişkili hücre tipleri", "Geniş farklılaşma potansiyeli, tedavi başarısını tek başına göstermez."],
    ["Kordon kanı", "Kan yapıcı kök hücrelerden kan hücresi soyları", "Kordon kanı, belirli kan yapımı bozukluklarında kullanılan nakiller için bir kaynak olabilir."],
    ["Yetişkin doku kök hücresi", "Kendi dokusuna ait hücre tipleri", "Doku yenilenmesindeki rolü, her dokuyu oluşturabildiği anlamına gelmez."],
  ],
};

export const stemCellPotentialSupplement = {
  title: stemCellPotentialTitle,
  figureTitle: stemCellPotentialTitle,
  paragraphs: [],
  table: stemCellComparison,
  summary: "Kendini yenileme ile farklı bir hücre tipine dönüşme ayrı özelliklerdir. Potansiyeli karşılaştırırken hücre kaynağına ve gösterilen soya bak.",
};

export const dnaProfileTitle = "Elektroforez ve DNA profili";

export const dnaProfileSupplement = {
  title: dnaProfileTitle,
  figureTitle: dnaProfileTitle,
  paragraphs: [],
  summary: "Çizimde iki örneğin ortak bir bandı ve farklı konumda birer bandı var. Tek ortak bant, profillerin bütünüyle örtüştüğünü göstermez.",
};
