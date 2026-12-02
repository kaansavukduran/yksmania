import type { GuideSection, WorkedExample } from "./guides/types";
import { hump } from "./sectionFigures/chemistryFigures059Kinetics";
import { poly, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";
import { axes, ytick } from "./sectionFigures/physicsFigures058Kit";

export const reactionStageBarriersTitle = "Her tepeyi hemen önceki düzeyden ölç";
export const reactionStageBarriersExampleTitle = "Yüksek tepe mi, büyük engel mi?";

const energies = { initial: 20, peak1: 68, intermediate: 40, peak2: 82, final: 30 };

export function reactionStageBarriers(e: typeof energies) {
  return {
    first: e.peak1 - e.initial,
    second: e.peak2 - e.intermediate,
    net: e.final - e.initial,
  };
}

const values = reactionStageBarriers(energies);
const scale = (energy: number) => energy * 0.068;
const firstCurve = hump(0.35, 4.2, scale(energies.initial), scale(energies.peak1), scale(energies.intermediate));
const secondCurve = hump(4.2, 8.05, scale(energies.intermediate), scale(energies.peak2), scale(energies.final));
const comparisons = [
  { from: energies.initial, to: energies.peak1, x: 1.1, guideX: 2.25, name: "İlk engel", sign: "" },
  { from: energies.intermediate, to: energies.peak2, x: 4.65, guideX: 6.1, name: "İkinci engel", sign: "" },
  { from: energies.initial, to: energies.final, x: 8.65, guideX: 7.9, name: "Toplam ΔH", sign: "+" },
];

export const reactionStageBarriersFigure: FigureDef = {
  caption: "İleri ile iki engeli ayrı ölç. Son adımda yalnız giren ve ürün düzeylerini karşılaştır. Düşey ölçek tüm adımlarda aynı.",
  alt: "Enerji grafiği 20’den 68’e yükseliyor, 40’a iniyor, 82’ye yükseliyor, sonra 30 kJ/mol’de bitiyor. Engeller her tepenin hemen önceki düzeyinden ölçülüyor.",
  steps: ["İlk engel", "İkinci engel", "Toplam enerji farkı"],
  draw: (_, step) => {
    const els = [
      ...axes(v(0, 0), 9.3, 6.1, "Tepkime yolu", "E (kJ/mol)"),
      ...Object.values(energies).flatMap((energy) => ytick(0, scale(energy), String(energy))),
      poly([...firstCurve, ...secondCurve.slice(1)], { tone: "c", open: true, smooth: true, bold: true }),
    ];
    const { from, to, x, guideX, name, sign } = comparisons[step];
    els.push(
      seg(v(x, scale(to)), v(guideX, scale(to)), { tone: "muted", dash: true, thin: true }),
      vec(v(x, scale(from)), v(x, scale(to)), { tone: "b", bold: true }),
      txt(v(x, scale((from + to) / 2)), `${sign}${to - from}`, "e", { small: true, bold: true, tone: "b" }),
    );
    if (step === 2) els.push(seg(v(0.35, scale(from)), v(x, scale(from)), { tone: "muted", dash: true, thin: true }));
    return {
      els,
      readout: [`${name} ${to} − ${from} = ${sign}${to - from} kJ/mol.`, "İkinci tepe daha yüksektir. İlk tepenin kendi başlangıcından olan farkı daha büyüktür."],
    };
  },
};

const example: WorkedExample = {
  title: reactionStageBarriersExampleTitle,
  prompt: "Giren 20, ilk tepe 68, ara ürün 40, ikinci tepe 82 ve ürün 30 kJ/mol düzeyindedir. İki ileri engeli ve toplam entalpi değişimini bul.",
  strategy: "İleri engel için tepe ile hemen önceki çukuru, ΔH için yalnız ilk ve son düzeyi karşılaştır.",
  steps: [
    { label: "İlk yükselişi ölç", explanation: "İlk basamak 20’den başlar. 68 − 20 = 48 kJ/mol.", figureTitle: reactionStageBarriersTitle },
    { label: "İkinci yükselişi ölç", explanation: "İkinci basamak 40’tan başlar. 82 − 40 = 42 kJ/mol. İkinci tepe yüksek olsa da ikinci engel küçüktür.", figureTitle: reactionStageBarriersTitle },
    { label: "Başlangıç ve bitişi karşılaştır", explanation: "Ürünler 30, girenler 20 kJ/mol. ΔH = +10 kJ/mol, toplam tepkime endotermiktir.", figureTitle: reactionStageBarriersTitle },
  ],
  answer: "İlk engel 48 kJ/mol, ikinci engel 42 kJ/mol. ΔH = +10 kJ/mol.",
  check: "İki tepe iki basamak, aradaki çukur ara üründür. Çukur ilk ve son düzeylerin farkını değiştirmez.",
  pitfall: "İkinci engeli 82 − 20 ile hesaplamak. İkinci basamağın başlangıcı 40’tır.",
};

export const reactionStageBarriersSupplement: GuideSection & { summary: string; appendSection: true; examples: WorkedExample[] } = {
  title: reactionStageBarriersTitle,
  figureTitle: reactionStageBarriersTitle,
  paragraphs: [
    "Tepkime yolu boyunca her tepe bir geçiş durumunu gösterir. İki tepe arasındaki çukur, ara ürünün bulunduğu düzeydir.",
    "Bir basamağın ileri etkinleşme enerjisi kendi tepe yüksekliği ile hemen önceki düzeyin farkıdır. Toplam ΔH ise ürün ile ilk giren düzeyi arasındaki işaretli farktır.",
  ],
  table: {
    headers: ["Okuma", "Enerji farkı"],
    rows: [["İlk engel", `${values.first} kJ/mol`], ["İkinci engel", `${values.second} kJ/mol`], ["Toplam ΔH", `+${values.net} kJ/mol`]],
    layout: "table",
  },
  summary: "İleri engel yerel bir yükseliştir. Toplam ΔH için tepe ve ara ürün düzeylerini kullanma.",
  appendSection: true,
  examples: [example],
};
