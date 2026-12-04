import { menstrual020 } from "../forge020Biology";
import { C, L, PL, S, T, mk } from "./biologyFigures060Kit";
import type { El, Tone } from "./figureKit";

const days = Array.from({ length: 28 }, (_, index) => index + 1);
const samples = days.map(day => menstrual020(day, false));
const x = (day: number) => 38 + ((day - 1) / 27) * 456;

const pituitary = [
  { key: "fsh", label: "FSH", tone: "a", dashed: true },
  { key: "lh", label: "LH", tone: "warn", dashed: false },
] as const;
const ovaries = [
  { key: "estrogen", label: "Östrojen", tone: "c", dashed: true },
  { key: "progesterone", label: "Progesteron", tone: "b", dashed: false },
] as const;

function hormoneBand(
  top: number,
  title: string,
  curves: typeof pituitary | typeof ovaries,
  day: number,
): El[] {
  const base = top + 136;
  const y = (value: number) => base - value * 0.88;
  const result: El[] = [
    T(x(1), top, title, "e", { tone: "ink", bold: true }),
    L(x(1), base, x(28), base, { tone: "muted", thin: true }),
  ];
  curves.forEach(({ key, label, tone, dashed }, index) => {
    const legendX = index === 0 ? x(1) : x(15);
    result.push(
      L(legendX, top + 29, legendX + 33, top + 29, { tone, dash: dashed, bold: true }),
      T(legendX + 42, top + 29, label, "e", { tone }),
      PL(samples.map(sample => [x(sample.day), y(sample[key])]), { tone, dash: dashed, bold: true, open: true }),
      C(x(day), y(samples[day - 1][key]), 6, { tone, fill: tone, bold: true }),
    );
  });
  return result;
}

const tissueAnchors = [
  [1, 76], [3, 46], [5, 21], [7, 24], [10, 37], [14, 49],
  [17, 61], [21, 77], [25, 85], [28, 81],
] as const;

function tissueHeight(day: number) {
  const index = tissueAnchors.findIndex(([atDay]) => atDay >= day);
  if (index === 0) return tissueAnchors[0][1];
  const [startDay, startHeight] = tissueAnchors[index - 1];
  const [endDay, endHeight] = tissueAnchors[index];
  return startHeight + (endHeight - startHeight) * (day - startDay) / (endDay - startDay);
}

type Follicle = readonly [day: number, radius: number];
const earlierFollicles: Follicle[] = [[3, 8], [8, 13], [12, 18]];
const laterFollicles: Follicle[] = [[18, 12], [23, 10], [27, 6]];

function ovaryBand(day: number): El[] {
  const centre = 395;
  const phase = samples[day - 1].ovarian;
  const tone: Tone = day < 14 ? "a" : day === 14 ? "warn" : "b";
  const elements: El[] = [
    T(x(1), 341, "Yumurtalık", "e", { bold: true }),
    T(x(28), 341, phase, "w", { tone }),
    L(x(1), centre + 29, x(28), centre + 29, { tone: "muted", thin: true }),
    T(x(7), 445, "Büyüyen folikül", "c", { tone: "a" }),
    T(x(23), 445, "Korpus luteum", "c", { tone: "b" }),
    C(x(14), centre, 16, { tone: "a", fill: "a", dash: true }),
    C(x(14) + 10, centre - 15, 5, { tone: "warn", fill: "warn", bold: true }),
  ];
  for (const [stage, radius] of earlierFollicles) {
    elements.push(
      C(x(stage), centre, radius, { tone: "a", fill: "a" }),
      C(x(stage) - radius * 0.25, centre, 4, { tone: "a", bold: true }),
    );
  }
  for (const [stage, radius] of laterFollicles) {
    const cx = x(stage);
    elements.push(S([
      [cx - radius, centre], [cx - radius / 2, centre - radius],
      [cx + radius / 2, centre - radius * 0.75], [cx + radius, centre + 1],
      [cx + radius / 3, centre + radius], [cx - radius / 2, centre + radius],
    ], { tone: "b", fill: "b" }));
  }
  return elements;
}

function endometriumBand(day: number): El[] {
  const base = 579;
  const phase = samples[day - 1].uterine;
  const line = days.map((at): [number, number] => [x(at), base - tissueHeight(at)]);
  const tone: Tone = phase === "Kanama" ? "warn" : "c";
  const elements: El[] = [
    T(x(1), 478, "Rahim iç tabakası", "e", { bold: true }),
    T(x(28), 478, phase, "w", { tone }),
    PL([[x(1), base], ...line, [x(28), base]], { fill: "c", tone: "c" }),
    L(x(1), base, x(28), base, { tone: "ink", thin: true }),
  ];
  for (const at of [3, 8, 12, 16, 20, 24, 27]) {
    const cx = x(at);
    const capture = tissueHeight(at);
    const depth = capture * 0.52;
    elements.push(S([
      [cx, base - capture + 6], [cx + 6, base - capture + depth * 0.5],
      [cx - 4, base - capture + depth], [cx + 3, base - capture + depth + 4],
    ], { open: true, tone: "c", thin: true }));
  }
  return elements;
}

export const menstrualCycleTimelineFigure = mk({
  caption: "Aynı günü dört sırada izle. Örnek 28 gün sürer ve ilk gün kanamayla başlar. Kesikli ve düz eğriler ayrı göreli ölçeklerle çizilmiştir. Endometriyum kesitinin kalınlığı şematiktir.",
  alt: "Ortak gün ekseniyle FSH ve LH, östrojen ve progesteron, yumurtalık ve rahim iç tabakası alt alta. Günü seçince dört sırayı aynı düşey çizgi keser. Yumurtalıkta büyüyen folikül, oositin ayrılması ve korpus luteum görünür.",
  h: 656,
  param: { label: "Gün", min: 1, max: 28, step: 1, init: 14, unit: "" },
  draw: (day) => {
    const sample = samples[day - 1];
    const xDay = x(day);
    const els: El[] = [
      L(xDay, 59, xDay, 589, { tone: "muted", dash: true }),
      ...hormoneBand(16, "Hipofiz hormonları", pituitary, day),
      ...hormoneBand(176, "Yumurtalık hormonları", ovaries, day),
      ...ovaryBand(day),
      ...endometriumBand(day),
      C(xDay, 424, 5, { tone: "ink", fill: "ink" }),
      C(xDay, 579 - tissueHeight(day), 6, { tone: "ink", fill: "ink", bold: true }),
    ];
    for (const tick of [1, 7, 14, 21, 28]) {
      els.push(L(x(tick), 579, x(tick), 590, { tone: "ink", thin: true }));
      els.push(T(x(tick), 607, String(tick), "c", { tone: tick === day ? "ink" : "muted", bold: tick === day }));
    }
    els.push(T(266, 636, "Gün", "c", { tone: "muted" }));
    return {
      els,
      readout: [
        `Gün ${day}. Yumurtalık: ${sample.ovarian}. Rahim: ${sample.uterine}.`,
        `FSH ${Math.round(sample.fsh)}, LH ${Math.round(sample.lh)}, östrojen ${Math.round(sample.estrogen)}, progesteron ${Math.round(sample.progesterone)}. Her hormonun göreli ölçeği ayrıdır.`,
        `Korpus luteum: ${sample.corpus}. ${sample.feedback}.`,
      ],
    };
  },
});
