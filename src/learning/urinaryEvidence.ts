import type { GuideSection } from "./guides/types";
import { adrenalAnatomyTitle } from "./thyroidLocationEvidence";

export const urinaryTractTitle = "İki böbreğin karın arka duvarındaki yeri";
export const kidneySectionTitle = "Kesitte korteks, medulla ve toplayıcı yol";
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
];
