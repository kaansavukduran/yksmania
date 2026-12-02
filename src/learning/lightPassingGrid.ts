import type { GuideSection, WorkedExample } from "./guides/types";
import { fmt, txt, v, type FigureDef } from "./sectionFigures/figureKit";
import { rect } from "./sectionFigures/mathFigures060TytKit";

export const lightGridTitle = "Işık için iki yüz de açık olmalı";
export const lightGridExampleTitle = "İki ızgarayı eş küçük karede eşleştir";
const coarseSize = 3;
const fineSize = 6;
const indices = (size: number) => Array.from({ length: size * size }, (_, index) => ({
  row: Math.floor(index / size), column: index % size,
}));
const frontOpen = (row: number, column: number) => (row + column) % 2 === 1;

export function glassCells(flipped = false) {
  return indices(fineSize).map(({ row, column }) => {
    const front = frontOpen(Math.floor(row / 2), Math.floor(column / 2));
    const backColumn = flipped ? fineSize - 1 - column : column;
    const back = (row + backColumn) % 2 === 1;
    return { row, column, front, back, passing: front && back };
  });
}

function areaForCells(blockedArea: number, cells: ReturnType<typeof glassCells>) {
  const passing = cells.filter((cell) => cell.passing).length;
  const blocked = cells.length - passing;
  return { passing, blocked, unitArea: blockedArea / blocked, area: blockedArea / blocked * passing };
}

export function passingArea(blockedArea: number, flipped = false) {
  return areaForCells(blockedArea, glassCells(flipped));
}

export const lightGridFigure: FigureDef = {
  caption: "Ön ve arka yüzü ayrı aç. Son adımda noktalar, iki yüzde de açık kalan küçük kareleri gösterir.",
  alt: "İlk adım üçe üç ön desen, ikinci adım altıya altı dama desenli arka yüzdür. Son adımda ön desen eş küçük karelere bölünür ve iki desen üst üste getirilir.",
  param: { label: "Işık geçirmeyen alan (birim²)", min: 14, max: 56, step: 7, init: 35 },
  steps: ["Ön yüz", "Arka yüz", "İki yüz birlikte"],
  picks: [
    { label: "Özgün arka yön", title: "İlk arka desen", detail: ["Küçük karelerin yerini son adımda takip et."] },
    { label: "Arka deseni ters çevir", title: "Yansıyan arka desen", detail: ["Açık küçük kareler yer değiştirir. Alanları karşılaştır."] },
  ],
  draw: (area, step, pick) => {
    const flipped = pick === 1;
    const cells = glassCells(flipped);
    const { passing, blocked, unitArea, area: result } = areaForCells(area, cells);
    const side = step === 0 ? 2 : 1;
    const tiles = step === 0
      ? indices(coarseSize).map(({ row, column }) => ({ row, column, open: frontOpen(row, column) }))
      : cells.map(({ row, column, back, passing }) => ({ row, column, open: step === 1 ? back : passing }));
    const els = tiles.flatMap(({ row, column, open }) => {
      const x = column * side;
      const y = fineSize - (row + 1) * side;
      return [
        rect(x, y, side, side, open ? "a" : "muted"),
        ...(open ? [txt(v(x + side / 2, y + side / 2), "•", "c", { small: true })] : []),
      ];
    });
    return {
      els,
      readout: [
        [
          "Ön yüzde 9 büyük kare var. 4 büyük kare açık.",
          "Arka yüzde 36 küçük kare var. 18 küçük kare açık.",
          `${passing} küçük kare iki yüzde de açık. ${blocked} küçük kare en az bir yüzde kapalı.`,
        ][step],
        ...(step === 2 ? [`Bir küçük kare ${fmt(area)} ÷ ${blocked} = ${fmt(unitArea, 2)} birim². Işık geçen alan ${fmt(result, 2)} birim².`] : []),
      ],
    };
  },
};

const example: WorkedExample = {
  title: lightGridExampleTitle,
  prompt: "Camın önünde 3 × 3 kareden kenar ortalarındaki dört büyük kare açık. Arkasında 6 × 6 dama deseni var. Işık iki yüzü de açık olan yerden geçiyor. Işık geçirmeyen toplam alan 35 birim² ise ışık geçen alan kaçtır?",
  strategy: "İki deseni eş küçük karelere çevir. Işık geçiren yerleri iki açık bölgenin kesişimi olarak say.",
  steps: [
    { label: "Ortak kareyi seç", explanation: "Her büyük kare dört eş küçük kareye ayrılır. Böylece cam 36 küçük kareye bölünür.", figureTitle: lightGridTitle },
    { label: "İki yüzü birlikte say", explanation: "Dama deseninde her büyük karenin altında iki açık ve iki kapalı küçük kare var. Önde açık dört karenin altında 4 × 2 = 8 küçük kare iki yüzde de açık. Diğer 28 kare ışık geçirmiyor." },
    { label: "Bir kare alanını bul", explanation: "28 küçük karenin alanı 35 birim². Bir kare 35/28 = 1,25 birim². Açık sekiz kare 8 × 1,25 = 10 birim².", figureTitle: lightGridTitle },
  ],
  answer: "10 birim².",
  check: "Tüm alan 36 × 1,25 = 45 birim². 45 − 35 = 10 birim².",
  pitfall: "Bir yüzü açık diye kareyi sayma. Aynı küçük karenin iki yüzde de açık kalması gerekir.",
};

export const lightGridSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: lightGridTitle,
  figureTitle: lightGridTitle,
  paragraphs: [
    "Önü açık küçük kareleri A, arkası açık olanları B kümesine koy. Işık geçen kareler A ∩ B’dir. En az bir yüzü kapalı olanlar camın geri kalanıdır.",
    "Farklı büyüklükteki kareler önce eş parçalara ayrılır. Sonra sayıyı alanla ilişkilendirmek için bir küçük karenin alanı bulunur.",
  ],
  summary: "Işık geçen bölge iki açık alanın kesişimidir. Eş karelerle sayı ve alan aynı oranda değişir.",
  appendSection: true,
  examples: [example],
};
