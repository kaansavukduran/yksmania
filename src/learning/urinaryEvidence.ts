import type { GuideSection } from "./guides/types";

export const urinaryTractTitle = "İki böbreğin karın arka duvarındaki yeri";
const nitrogenWasteTitle = "Azotlu atığın kaynağını izle";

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
];
