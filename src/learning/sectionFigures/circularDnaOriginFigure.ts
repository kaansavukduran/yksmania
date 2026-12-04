import { C, PL, T, mk } from "./biologyFigures060Kit";

const center = [266, 202] as const;
const radius = 127;
const point = (angle: number, r: number): [number, number] => [center[0] + r * Math.cos(angle), center[1] + r * Math.sin(angle)];
const arc = (start: number, end: number, r: number) => Array.from({ length: 45 }, (_, i) => point(start + (end - start) * i / 44, r));

export const circularDnaOriginFigure = mk({
  caption: "Tek orijinli halkasal DNA’nın nitel modeli. İki çatal başlangıçtan karşı yönlerde ilerler.",
  alt: "Başta bir DNA halkası ve üstte bir orijin. Ara değerlerde iki çatal halkada iki ayrı yöne ilerler ve kopyalanan yay iki çizgi olur. Bitişte iki ayrı daire tamamlanmış DNA moleküllerini gösterir.",
  h: 388,
  param: { label: "Eşlenme ilerlemesi", min: 0, max: 100, step: 5, init: 25, unit: "%", plain: true },
  draw: (percent) => {
    if (percent === 100) {
      return { els: [
        T(266, 43, "İki tamamlanmış halka DNA", "c", { bold: true }),
        C(148, 202, 81, { tone: "b", bold: true }),
        C(148, 202, 71, { tone: "a", bold: true }),
        C(384, 202, 81, { tone: "a", bold: true }),
        C(384, 202, 71, { tone: "b", bold: true }),
        T(148, 315, "Birinci kopya", "c"),
        T(384, 315, "İkinci kopya", "c"),
      ], readout: ["İki çatal karşılaştı. İki ayrı halka DNA oluştu. Her eşlenmiş çiftte bir önceki zincir korunur."] };
    }
    const start = -Math.PI / 2;
    const radiusAngle = percent / 100 * Math.PI;
    const left = point(start - radiusAngle, radius);
    const right = point(start + radiusAngle, radius);
    return { els: [
      T(266, 34, "Orijin", "c", { bold: true }),
      C(...point(start, radius), 7, { tone: "b", fill: "b" }),
      ...(percent > 0 ? [
        PL(arc(start + radiusAngle, start + 2 * Math.PI - radiusAngle, radius), { tone: "muted", open: true, bold: true }),
        PL(arc(start - radiusAngle, start + radiusAngle, radius - 8), { tone: "a", open: true, bold: true }),
        PL(arc(start - radiusAngle, start + radiusAngle, radius + 8), { tone: "b", open: true, bold: true }),
        C(...left, 7, { tone: "warn", fill: "warn" }),
        C(...right, 7, { tone: "warn", fill: "warn" }),
      ] : [C(...center, radius, { tone: "muted", thin: true })]),
      T(266, 366, "Halkasal DNA", "c"),
    ], readout: [percent === 0 ? "Halkada bir orijin var. Kopyalanma henüz başlamadı." : "İki çatal işaretini izle. Aralarında iki renkli yay, kopyalanan bölgeyi gösterir."] };
  },
});
