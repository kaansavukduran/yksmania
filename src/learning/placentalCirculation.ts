import type { GuideSection } from "./guides/types";

export const placentalCirculationTitle = "Plasentada iki kan yolu birbirine karışmadan yaklaşır";
export const umbilicalVesselsTitle = "Göbek kordonunda yönü kalbe göre adlandır";

export const placentalCirculationStages = [
  {
    name: "Anne kanının yolu",
    detail: "Anneye ait atardamarlar kanı villusların çevresindeki aralıklara getirir. Anneye ait toplardamarlar kanı bu bölgeden geri taşır.",
  },
  {
    name: "Fetüsün üç damarı",
    detail: "İki göbek atardamarı kanı fetüsten plasentaya götürür. Tek göbek toplardamarı, oksijen ve besince daha zengin kanı plasentadan fetüse getirir.",
  },
  {
    name: "Maddeler karşıya geçer",
    detail: "Oksijen, besin ve bazı IgG antikorları anne tarafından fetüs tarafına geçebilir. Karbondioksit ve birçok atık fetüsten anneye geçer. İki kan normalde tek bir havuzda dolaşmaz.",
  },
] as const;

const cordDirectionTable: GuideSection["table"] = {
  layout: "table",
  rowHeaders: true,
  headers: ["Damar", "Sayısı", "Kan nereye gider?", "Oksijen durumu"],
  rows: [
    ["Göbek atardamarı", "2", "Fetüsten plasentaya", "Daha az oksijenli"],
    ["Göbek toplardamarı", "1", "Plasentadan fetüse", "Daha çok oksijenli"],
  ],
};

export const placentalCirculationSupplements = [
  {
    title: placentalCirculationTitle,
    figureTitle: placentalCirculationTitle,
    paragraphs: [
      "İlk adımda anne kanının villus çevresine giriş ve çıkışını izle. İkinci adımda fetal kanın kordon damarlarıyla villusa gelip geri dönmesini aç. Son adımda kanın izlediği yollardan ayrı olarak maddelerin hangi yöne geçtiğine bak.",
    ],
    summary: "İki kanın yolları ayrıdır. Villus çevresinde gazlar, besinler, atıklar ve bazı antikorlar maddeye göre farklı yönlerde geçer.",
  },
  {
    title: umbilicalVesselsTitle,
    table: cordDirectionTable,
    paragraphs: [
      "Damarı adlandırırken fetüsün kalbini başlangıç al. Kalpten uzaklaşan iki damar atardamar, geri dönen tek damar toplardamardır.",
    ],
    summary: "İki atardamar fetüsten plasentaya, tek toplardamar plasentadan fetüse.",
  },
];
