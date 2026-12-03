import type { GuideSection } from "./guides/types";

export const flowerDistributionTitle = "Evciklilik tek çiçeğin değil bitkinin dağılımıdır";
export const lilyOvaryTitle = "Yumurtalık kesitinde tohum taslaklarını bul";
export const tigerLilyTitle = "Kaplan zambağında örtü ve üreme organlarını incele";
export const maleKiwiTitle = "Erkek kivi çiçeğinde başçıkları bul";
export const femaleKiwiTitle = "Dişi kivi çiçeğinde tepecikleri bul";

type FlowerKind = "male" | "female";
export const flowerDistributions: { title: string; individuals: FlowerKind[][]; detail: string }[] = [
  {
    title: "Tek evcikli", individuals: [["male", "female"]],
    detail: "Bir birey iki ayrı çiçek türü taşır. Erkek ve dişi organlar burada aynı çiçekte birleşmez.",
  },
  {
    title: "Çift evcikli", individuals: [["male"], ["female"]],
    detail: "Erkek ve dişi çiçekler iki ayrı bireye dağılmıştır. Her bir fotoğraf tek başına öteki bireyin rolünü göstermez.",
  },
];

const rules: GuideSection["table"] = {
  layout: "table", rowHeaders: true, headers: ["Ölçüt", "Neye bakarsın?", "Örnek sonuç"],
  rows: [
    ["Tamlık", "Bir çiçekteki dört organ takımı", "Taç takımı eksikse çiçek eksik olabilir."],
    ["Eşeylilik", "Bir çiçekteki erkek ve dişi organlar", "İkisi birlikteyse çiçek iki eşeyli olabilir."],
    ["Evciklilik", "Ayrı erkek ve dişi çiçeklerin hangi bireylerde bulunduğu", "İki tür çiçek farklı bireylerdeyse bitki çift evciklidir."],
  ],
};

export const flowerDistributionSupplements = [
  {
    title: flowerDistributionTitle, figureTitle: flowerDistributionTitle, table: rules, paragraphs: [],
    summary: "Çiçeklerin sayısını değil, ayrı eşeylerin hangi bireylere dağıldığını izle.",
  },
  {
    title: lilyOvaryTitle, figureTitle: lilyOvaryTitle, appendSection: true as const,
    paragraphs: ["Mikroskop görüntüsü zambak yumurtalığının enine kesitine ait. Üç bölme çevrede, tohum taslakları ise içe bakan kenarlarda görülür. Siyah çubuk 0,2 mm uzunluğu gösterir. Kesitte tepecik veya dişicik borusunun tüm uzunluğu görünmez."],
    summary: "Yumurtalık bölmeleri ile o bölmelerdeki tohum taslaklarına ayrı ayrı bak. Siyah çubuk 0,2 mm’dir.",
  },
  {
    title: tigerLilyTitle, figureTitle: tigerLilyTitle, appendSection: true as const,
    paragraphs: ["Kaplan zambağında turuncu benekli örtü parçaları dışa kıvrılır. İnce sapçıkların ucundaki koyu başçıklar aşağıya doğru uzanır. Çanak ile taç benzer görünüyorsa örtü parçalarına tepal denebilir. Fotoğraf bir çiçeğin görünen organlarını karşılaştırmaya yarar."],
    summary: "Kıvrılan örtü yapraklarını ve aşağı sarkan başçıkları ayrı bul. Yalnız renge bakarak organın görevini belirleme.",
  },
  {
    title: maleKiwiTitle, figureTitle: maleKiwiTitle, appendSection: true as const,
    paragraphs: ["Actinidia deliciosa türünün bu erkek çiçeklerinde sarı başçıklar açık renkli örtünün iç kısmında kümelenir. Yumurtalığa benzeyen küçük bir yapı varsa görünüşünden tohum oluşturabildiği sonucunu çıkaramazsın."],
    summary: "Sarı başçıkları gör ve bunların erkek çiçekteki işlevli polen yapıları olduğunu ayırt et.",
  },
  {
    title: femaleKiwiTitle, figureTitle: femaleKiwiTitle, appendSection: true as const,
    paragraphs: ["Actinidia chinensis türünün bu dişi çiçeğinde ortadan dışa uzanan tepecikleri izle. Çevrede başçığa benzeyen yapılar da görülebilir. Tek başına fotoğraf bu yapıların işlevli polen üretip üretmediğini göstermez."],
    summary: "Tepeciklerin bulunduğu merkezi, çevredeki yapılarla karıştırma. Evciklilik için ayrı bireyleri karşılaştır.",
  },
];
