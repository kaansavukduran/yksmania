import type { GuideSection, WorkedExample } from "./guides/types";
import { family, person } from "./sectionFigures/biologyFiguresPedigree";
import { poly, txt, v, type FigureDef } from "./sectionFigures/figureKit";
import { cell } from "./sectionFigures/mathFigures060TytKit";

export const xLinkedTitle = "Soy ağacında iki olasılığı sırayla hesapla";
export const xLinkedExampleTitle = "Taşıyıcılığı ve çocuk olasılığını ayrı bul";

export function childOutcomes(carrier: boolean) {
  const maternal = ["Xᴬ", carrier ? "Xᵃ" : "Xᴬ"];
  return maternal.flatMap((allele) => ["Xᵃ", "Y"].map((paternal) => ({
    genotype: allele + paternal,
    affected: allele === "Xᵃ",
  })));
}

const motherCarrierChance = 1 / 2;
const outcomeChance = (carrier: boolean) => childOutcomes(carrier).filter(({ affected }) => affected).length / 4;
export const combinedChildChance = motherCarrierChance * outcomeChance(true) + (1 - motherCarrierChance) * outcomeChance(false);
const branches = [["XᴬXᵃ", "1/2", "1/2"], ["XᴬXᴬ", "1/2", "0"]];

const leftParents = [v(-4.4, 3.1), v(-2.05, 3.1)] as const;
const rightParents = [v(2.05, 3.1), v(4.4, 3.1)] as const;
const leftKids = [v(-4.4, 0), v(-2.05, 0)] as const;
const rightKids = [v(2.05, 0), v(4.4, 0)] as const;
const child = v(0, -2.6);
const layout = [
  ...family(...leftParents, [...leftKids]),
  ...family(...rightParents, [...rightKids]),
  ...family(leftKids[1], rightKids[0], [child]),
  ...person({ at: leftParents[0], sex: "e", on: true }),
  ...person({ at: leftParents[1], sex: "k", on: false }),
  ...person({ at: rightParents[0], sex: "e", on: false }),
  ...person({ at: rightParents[1], sex: "k", on: false, carrier: true }),
  ...person({ at: leftKids[0], sex: "k", on: true }),
  ...person({ at: leftKids[1], sex: "e", on: true, label: "Baba" }),
  ...person({ at: rightKids[0], sex: "k", on: false, label: "Anne" }),
  ...person({ at: rightKids[1], sex: "e", on: true }),
  poly([v(0, -2.18), v(0.48, -2.6), v(0, -3.02), v(-0.48, -2.6)], { tone: "ink", bold: true }),
  txt(v(0, -3.14), "?", "s", { bold: true }),
];

export const xLinkedFigure: FigureDef = {
  caption: "Sağ aileden annenin taşıyıcılık olasılığını bul. İki genotipin çocuk tablosunu adım adım karşılaştır.",
  alt: "İlk adım soy ağacı. Kare erkek, daire kadın. Dolu sembol özelliği gösterir. Boş kız soldaki dolu oğulla eşleşir, çocuğun cinsiyeti elmasla belirsiz gösterilir. Sonraki tablolar iki anne genotipinin çocuk sonuçlarını ve katkılarını ayrı gösterir.",
  steps: ["Soy ağacını oku", "Anne taşıyıcı", "Anne taşıyıcı değil", "Olasılıkları birleştir"],
  draw: (_, step) => {
    if (step === 0) {
      return {
        els: layout,
        readout: [
          "Sağdaki dolu oğul Xᵃ’yı annesinden aldı. Noktalı dairedeki büyükanne kesin taşıyıcı.",
          "Sağdaki kız babasından Xᴬ alır. Annesinden Xᴬ veya Xᵃ eşit olasılıkla gelir. Boş daire, kızın taşıyıcı olup olmadığını tek başına söylemez.",
        ],
      };
    }
    if (step === 3) {
      return {
        els: branches.flatMap(([genotype, prior, affected], index) => [
          ...cell(0, 1.65 - index * 1.65, 3, 1.65, genotype, "muted", { small: false }),
          ...cell(3, 1.65 - index * 1.65, 3, 1.65, `${prior} × ${affected}`, "c", { small: false }),
        ]),
        readout: [`Sol sütun anne genotipi. Sağ sütun her genotipin katkısı. Toplam 1/2 × 1/2 + 1/2 × 0 = 1/${1 / combinedChildChance}.`],
      };
    }
    const carrier = step === 1;
    const outcomes = childOutcomes(carrier);
    const els = outcomes.flatMap(({ genotype, affected }, index) =>
      cell((index % 2) * 3, 1.65 - Math.floor(index / 2) * 1.65, 3, 1.65, genotype, affected ? "warn" : "muted", { small: false }));
    return {
      els,
      readout: [
        carrier ? "Taşıyıcı anneyle dört eşit kutudan ikisi özelliği gösterir. Olasılık 1/2." : "Taşıyıcı olmayan anneyle dört kutudan hiçbiri özelliği göstermez. Olasılık 0.",
      ],
    };
  },
};

const conditionalTable: GuideSection["table"] = {
  layout: "table",
  headers: ["Annenin olası genotipi", "Genotipin olasılığı", "Bu durumda etkilenen çocuk"],
  rows: branches,
};

const example: WorkedExample = {
  title: xLinkedExampleTitle,
  prompt: "X’e bağlı çekinik bir özellikte adam etkilenmiş, eşi etkilenmemiştir. Eşinin iki ebeveyni etkilenmemiş, erkek kardeşi etkilenmiştir. Cinsiyeti belirtilmeyen bir çocuğun bu özelliği gösterme olasılığı nedir?",
  strategy: "Önce eşin ailesinden taşıyıcılık olasılığını çıkar. Sonra bu genotipe bağlı çocuk olasılığını ayrı hesapla.",
  steps: [
    { label: "Sağ aileyi çöz", explanation: "Erkek kardeş Xᵃ’yı annesinden aldı. Anne etkilenmemiş ve taşıyıcı, baba XᴬY. Eşin annesinden Xᵃ alma olasılığı 1/2.", figureTitle: xLinkedTitle },
    { label: "İki anne genotipini dene", explanation: "Baba XᵃY. Anne XᴬXᵃ ise iki cinsiyette de anneden Xᵃ geldiğinde çocuk etkilenir. Olasılık 1/2. Anne XᴬXᴬ ise olasılık 0." },
    { label: "İki durumun katkısını topla", explanation: "1/2 × 1/2 + 1/2 × 0 = 1/4.", figureTitle: xLinkedTitle },
  ],
  answer: "1/4.",
  check: "Koşullu tabloda biri kız, biri erkek iki etkilenen kutu bulunur. Cinsiyet için ayrıca 1/2 çarpılmaz.",
  pitfall: "Etkilenmiş bir erkek kardeşi olan sağlıklı kızı kesin taşıyıcı sayma. Normal babadan gelen X, iki olası anne katkısını da görünüşte saklar.",
};

export const xLinkedSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: xLinkedTitle,
  figureTitle: xLinkedTitle,
  paragraphs: [
    "Bu okul modelinde erkek çocuk Y’yi babadan, X’i anneden alır. Etkilenen oğul ve etkilenmemiş anne birlikte, annenin çekinik aleli taşıdığını gösterir.",
    "Bir kişinin taşıyıcılığı belirsizse iki genotipi ayrı yaz. Her genotipin görülme olasılığıyla o genotipte çocuğun etkilenme olasılığını çarp ve katkıları topla.",
  ],
  table: conditionalTable,
  summary: "Taşıyıcılık 1/2, taşıyıcı annede etkilenen çocuk 1/2, taşımayan annede 0. İki dalın toplamı 1/4.",
  appendSection: true,
  examples: [example],
};
