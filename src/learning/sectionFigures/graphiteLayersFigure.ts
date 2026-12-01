import { graphiteBonds, graphiteCenter, graphiteNeighbors, sameSite } from "../graphiteLayers";
import { A, C, L, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const graphiteLayersFigure = mk({
  h: 230,
  caption: "İşaretli C’den çıkan üç bağlantıyı say. Alt tabakayı sürgüyle kaydır ve üstteki bağları yeniden say. Noktalar atomları, kesik çizgiler tabakalar arasındaki zayıf etkileşimi gösterir. Şema ölçekli değildir.",
  alt: "Üstte ve altta altıgenlerden oluşan iki karbon tabakası. Üst tabakadaki bir C ve aynı düzlemdeki üç komşusu vurgulanmış. Alt tabaka sağa veya sola kayarken üstteki üç bağlantı yerinde kalır.",
  param: { label: "Alt tabakanın konumu", min: -2, max: 2, step: 1, init: 0, unit: " birim" },
  draw: (value) => {
    const offset = value * 24;
    const els: El[] = [
      T(10, 14, "Üst tabaka", "e", { bold: true }),
      T(10, 205, "Alt tabaka", "e", { bold: true }),
    ];
    const position = ([x, y]: readonly [number, number], lower = false): [number, number] => [
      126 + x * 50 + (lower ? offset : 0), (lower ? 150 : 66) - y * 17,
    ];
    for (const x of [0, 2, 4]) {
      els.push(L(...position([x, -2]), ...position([x, 2], true), { tone: "c", dash: true, thin: true }));
    }
    for (const [a, b] of graphiteBonds) {
      const highlighted = sameSite(a, graphiteCenter) || sameSite(b, graphiteCenter);
      els.push(
        L(...position(a), ...position(b), { tone: highlighted ? "a" : "ink", bold: highlighted }),
        L(...position(a, true), ...position(b, true), { tone: "muted" }),
      );
    }
    for (const neighbor of graphiteNeighbors) els.push(C(...position(neighbor), 7, { tone: "a", fill: "a" }));
    const [cx, cy] = position(graphiteCenter);
    els.push(C(cx, cy, 13, { tone: "warn", fill: "warn" }), T(cx, cy, "C", "c", { bold: true }));
    if (value !== 0) {
      const sign = Math.sign(value);
      els.push(A(438 - sign * 24, 201, 438 + sign * 24, 201, "c"));
    }
    const positionText = value === 0
      ? "Alt tabaka başlangıç konumunda."
      : `Alt tabaka ${Math.abs(value)} birim ${value < 0 ? "sola" : "sağa"} kaydı.`;
    return {
      els,
      readout: [
        `${positionText} Üstteki karbonun ${graphiteNeighbors.length} kovalent bağı aynı.`,
        "Bağlar tabaka içinde güçlüdür. Tabakalar arasındaki daha zayıf etkileşim, tabakaların birbirine göre kaymasına izin verir.",
      ],
    };
  },
});
