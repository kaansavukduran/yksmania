import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, seg, txt, v, type FigureDef, type Tone } from "./sectionFigures/figureKit";
import { rect } from "./sectionFigures/mathFigures060TytKit";

export const beadRepeatTitle = "Kutuda kalan boncukları farkla say";
export const beadRepeatExampleTitle = "Dışarıdaki beş boncuk, içerideki üç fark";

const cycle = ["M", "M", "S", "Y"] as const;
type Bead = typeof cycle[number];
const colors: Record<Bead, Tone> = { M: "b", S: "warn", Y: "a" };
const tally = (segment: readonly Bead[], bead: Bead) => segment.filter((value) => value === bead).length;
const gap = (segment: readonly Bead[]) => tally(segment, "M") - tally(segment, "S");

export function beadCounts(repetitions: number) {
  const beads = Array.from({ length: repetitions }, () => cycle).flat();
  const left = beads.slice(0, 2);
  const right = beads.slice(-3);
  const outside = [...left, ...right];
  const inside = beads.slice(2, -3);
  return { left, right, outside, outsideGap: gap(outside), insideGap: gap(inside), total: beads.length };
}

const row = (beads: readonly Bead[], start: number) => beads.flatMap((bead, i) => {
  const x = start + i * 1.55;
  return [circle(v(x, 0), 0.5, { tone: colors[bead], fill: colors[bead] }), txt(v(x, 0), bead, "c", { bold: true })];
});

export const beadRepeatFigure: FigureDef = {
  caption: "Dışarıdaki iki ucu say. Sonra tek tekrarın farka katkısını bul. Son adımda tekrar sayısını değiştir.",
  alt: "Kutunun solunda iki mavi, sağında bir mavi, bir sarı ve bir yeşil boncuk görünür. Boncuklar M, S ve Y harfleriyle de işaretli. Bir tekrarda iki mavi, bir sarı ve bir yeşil boncuk var.",
  param: { label: "Tekrar sayısı", min: 3, max: 7, step: 1, init: 4 },
  steps: ["Dışarıdaki boncuklar", "Tek tekrar", "Kutunun içindeki fark"],
  draw: (repetitions, step) => {
    const counts = beadCounts(repetitions);
    const box = [
      seg(v(0.4, 0), v(4.8, 0), { tone: "muted" }),
      seg(v(8.5, 0), v(13.6, 0), { tone: "muted" }),
      rect(4.8, -0.85, 3.7, 1.7, "muted"),
      txt(v(6.65, 0), "Kutu", "c", { bold: true }),
      ...row(counts.left, 1.5),
      ...row(counts.right, 9.4),
    ];
    const readouts = [
      `Dışarıda ${tally(counts.outside, "M")} mavi, ${tally(counts.outside, "S")} sarı, ${tally(counts.outside, "Y")} yeşil boncuk var. Mavi − sarı farkı ${counts.outsideGap}.`,
      `Bir tekrar ${cycle.length} boncuk içerir. Mavi − sarı farkı ${tally(cycle, "M")} − ${tally(cycle, "S")} = ${gap(cycle)}.`,
      `${repetitions} tekrarda toplam fark ${repetitions * gap(cycle)}. İç fark ${repetitions * gap(cycle)} − ${counts.outsideGap} = ${counts.insideGap}. İpte ${counts.total} boncuk var.`,
    ];
    return { els: step === 1 ? row(cycle, 3.9) : box, readout: [readouts[step]] };
  },
};

const example: WorkedExample = {
  title: beadRepeatExampleTitle,
  prompt: "Bir ipte 2 mavi, 1 sarı, 1 yeşil dizilişi aynı sırayla tekrarlanıyor. Kutunun dışında sol uçta 2 mavi, sağ uçta 1 mavi, 1 sarı, 1 yeşil var. Kutudaki mavi boncuk sayısı sarıdan 3 fazla. İpte toplam kaç boncuk var?",
  strategy: "Mavi ile sarı arasındaki farkı say. İçerideki ve dışarıdaki katkıları toplayıp tekrar sayısını bul.",
  steps: [
    { label: "Dış farkı say", explanation: "Dışarıda toplam 3 mavi ve 1 sarı var. Fark 2.", figureTitle: beadRepeatTitle },
    { label: "Tam farkı bul", explanation: "İç fark 3 ve dış fark 2. İpin bütününde fark 5.", figureTitle: beadRepeatTitle },
    { label: "Tekrardan toplamı hesapla", explanation: "Her tekrar farka 1 ekler ve 4 boncuk içerir. Beş tekrar 5 × 4 = 20 boncuk eder." },
  ],
  answer: "20 boncuk.",
  check: "Beş tekrarda 10 mavi ve 5 sarı var. Dıştaki 3 mavi ve 1 sarıyı çıkarınca içeride 7 mavi ve 4 sarı kalır. Fark 3.",
  pitfall: "Kutuda verilen farkı ipin bütününe uygulamak. Dıştaki boncuklar da farka katkı verir.",
};

export const beadRepeatSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: beadRepeatTitle,
  figureTitle: beadRepeatTitle,
  paragraphs: [
    "Bir tekrarın mavi ve sarı sayılarını ayrı say. İpin kutu içinde kalan kısmında tekrar sınırı görünmese bile içerideki ve dışarıdaki farklar toplanabilir.",
    "Dışarıdaki uçların tam tekrar olması gerekmez. Her uçta gördüğün renkleri doğrudan say ve dış farkı tek bir değer olarak kullan.",
  ],
  summary: "Bütün ipin farkı, iç ve dış farkın toplamıdır. Bir tekrarın farka katkısıyla tekrar sayısını bul.",
  appendSection: true,
  examples: [example],
};
