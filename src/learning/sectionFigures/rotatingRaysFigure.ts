import { rayChoices, rayPairModel, rayPairs } from "../rotatingRays";
import { A, C, L, mk, PL, T } from "./biologyFigures060Kit";
import type { Tone } from "./figureKit";

const centerX = 266;
const centerY = 168;
const tip = (turn: number, radius: number): [number, number] => {
  const rad = turn * Math.PI / 180;
  return [centerX + radius * Math.sin(rad), centerY - radius * Math.cos(rad)];
};

export const rotatingRaysFigure = mk({
  caption: "İki ışını başlangıç noktaları çakışacak biçimde taşı. Açı adımlarını seç, ardından iki diklik koşulunu sırayla sına.",
  alt: "Ortadaki noktadan yukarı başlangıç ışını çıkar. A ışını sağa doğru, B ışını sola doğru döner. Ayrı çizgiler her ışının ilk doğrultusuna göre dönüşünü gösterir.",
  steps: rayPairs.map(({ clockwiseRay, counterclockwiseRay }) => `A${clockwiseRay} ve B${counterclockwiseRay}`),
  picks: rayChoices.map(({ clockwise, counterclockwise }) => ({
    label: `A ${clockwise}° · B ${counterclockwise}°`,
    title: `Dönüşler ${clockwise}° ve ${counterclockwise}°`,
    detail: ["Her ışın aynı yönde sabit bir açı daha döner."],
  })),
  h: 400,
  draw: (_value, step, pick) => {
    const selectedIndex = pick < 0 ? 0 : pick;
    const selected = rayChoices[selectedIndex];
    const pair = rayPairs[step];
    const model = rayPairModel(selected.clockwise, selected.counterclockwise, step);
    const a = tip(model.firstTurn, 104);
    const b = tip(-model.secondTurn, 104);
    const arc = (turn: number, radius: number, tone: Tone) => PL(
      Array.from({ length: 33 }, (_, index) => tip(turn * index / 32, radius)),
      { open: true, tone, bold: true },
    );
    return {
      els: [
        C(centerX, centerY, 108, { tone: "muted", dash: true }),
        L(centerX, centerY, centerX, 53, { tone: "muted", dash: true }),
        T(centerX, 33, "İlk ışın", "c", { bold: true }),
        arc(model.firstTurn, 32, "b"),
        arc(-model.secondTurn, 48, "c"),
        A(centerX, centerY, ...a, "b", { bold: true }),
        A(centerX, centerY, ...b, "c", { bold: true }),
        T(110, 303, `A${pair.clockwiseRay} · ${model.firstTurn}°`, "c", { tone: "b", bold: true }),
        T(422, 303, `B${pair.counterclockwiseRay} · ${model.secondTurn}°`, "c", { tone: "c", bold: true }),
        T(centerX, 328, model.isPerpendicular ? "Işınlar dik" : "Işınlar dik değil", "c", { bold: true }),
        ...rayChoices.map(({ clockwise, counterclockwise }, index) =>
          T(86 + index * 180, 374, `${clockwise}° / ${counterclockwise}°`, "c", { pick: index, bold: index === selectedIndex })),
      ],
      readout: [
        `Toplam dönüş ${model.firstTurn}° + ${model.secondTurn}° = ${model.totalAngle}°. ${model.isPerpendicular ? "Işınlar dik." : "Işınlar dik değil."}`,
        `A için 180° ÷ ${selected.clockwise}° + 1 = ${model.clockwiseRayCount} ışın.`,
      ],
    };
  },
});
