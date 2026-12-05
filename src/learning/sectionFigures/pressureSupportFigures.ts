import { cutPressure, hollowPressureTitle, lowerContactArea, materialDensity, prismHeightPressureTitle, sectionPressure, stackedPressure, upperBrickModes, upperBrickTitle } from "../pressureSupportAndCut";
import { circle, fmt, poly, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

function outline(left: number, bottom: number, right: number, top: number, tone: Tone): El {
  return poly([v(left, bottom), v(right, bottom), v(right, top), v(left, top)], { tone, fill: tone });
}

function stacked(step: number) {
  const state = stackedPressure();
  const mode = upperBrickModes[step];
  const angle = mode.angle * Math.PI / 180;
  const corners = [v(-.36, -.77), v(.36, -.77), v(.36, .77), v(-.36, .77)].map(([x, y]) =>
    v(x * Math.cos(angle) - y * Math.sin(angle), x * Math.sin(angle) + y * Math.cos(angle)),
  );
  const shift = 1 - Math.min(...corners.map(point => point[1]));
  const upper = poly(corners.map(([x, y]) => v(x, y + shift)), { tone: "b", fill: "b" });
  const braceTop = v(corners[1][0], corners[1][1] + shift);
  return {
    els: [
      seg(v(-2.23, 0), v(2.23, 0), { tone: "muted" }),
      outline(-1.16, 0, 1.16, 1, "a"),
      ...(step === 2 ? [poly([v(.53, 1), v(1.05, 1), braceTop], { tone: "muted", fill: "muted" }),
        txt(v(1.32, 1.33), "Dayanak", "e", { small: true })] : []),
      upper,
      txt(v(0, shift), `L · ${state.upperLoad} N`, "c", { small: true, bold: true }),
      txt(v(0, .5), `K · ${state.lowerWeight} N`, "c", { small: true, bold: true }),
      seg(v(-1.16, 0), v(1.16, 0), { tone: "c", bold: true }),
      vec(v(0, -.13), v(0, -.93), { tone: "warn", bold: true }),
      txt(v(0, -1.19), `Zemine ${state.force} N`, "c", { bold: true }),
      txt(v(0, -1.58), `${fmt(state.pressure, 0)} Pa`, "c", { small: true, tone: "c", bold: true }),
    ],
    readout: [
      `L’nin K’ye teması: ${mode.contact}. Zemine ${state.force} N, ${fmt(lowerContactArea, 2)} m² ve ${fmt(state.pressure, 0)} Pa.`,
    ],
  };
}

function cut(percent: number, step: number) {
  const { full, ring, core } = cutPressure(percent, .25);
  const after = step === 1;
  const radius = .87;
  const innerRadius = Math.sqrt(percent / 100) * radius;
  const center = v(after ? -1.42 : 0, .11);
  const selected = after ? ring : full;
  const rim = (r: number, reverse = false) => Array.from({ length: 49 }, (_, index) => {
    const angle = (reverse ? -index : index) / 24 * Math.PI;
    return v(center[0] + r * Math.cos(angle), center[1] + r * Math.sin(angle));
  });
  return {
    els: [
      after ? poly([...rim(radius), ...rim(innerRadius, true)], { tone: "a", fill: "a" })
        : circle(center, radius, { tone: "a", fill: "a" }),
      circle(center, innerRadius, { tone: "c", dash: true }),
      ...(after ? [circle(v(1.43, .11), innerRadius, { tone: "b", fill: "b" }),
        txt(v(1.43, 1.28), "Çıkan çekirdek", "c", { small: true, bold: true }),
        txt(v(1.43, -1.11), `${fmt(core.area, 3)} m² · ${fmt(core.force, 0)} N`, "c", { small: true }),
        txt(v(center[0], center[1]), "Boşluk", "c", { small: true })] : []),
      txt(v(center[0], 1.28), after ? "Kalan halka" : "Tam taban", "c", { small: true, bold: true }),
      txt(v(center[0], -1.11), `${fmt(selected.area, 3)} m² · ${fmt(selected.force, 0)} N`, "c", { small: true }),
      txt(v(0, -1.62), `h = 0,25 m · P = ${fmt(full.pressure, 0)} Pa`, "c", { small: true, bold: true }),
    ],
    readout: [after
      ? `Halka: ${fmt(ring.area, 3)} m² ve ${fmt(ring.force, 0)} N. Çekirdek: ${fmt(core.area, 3)} m² ve ${fmt(core.force, 0)} N. İkisinde de ${fmt(full.pressure, 0)} Pa.`
      : `Tam taban: ${fmt(full.area, 3)} m² ve ${fmt(full.force, 0)} N. Ortalama ${fmt(full.pressure, 0)} Pa.`],
  };
}

function height(step: number) {
  const same = step === 0;
  const left = sectionPressure(.015, .25);
  const right = sectionPressure(.035, same ? .25 : .5);
  const width = 1.37 * Math.sqrt(right.area / left.area);
  const high = right.height / left.height * .89;
  return {
    els: [
      seg(v(-2.65, 0), v(2.65, 0), { tone: "muted" }),
      outline(-1.98, 0, -.61, .89, "a"),
      outline(.51, 0, .51 + width, high, "b"),
      txt(v(-1.27, .44), "A₁", "c", { small: true }),
      txt(v(1.31, high / 2), "A₂", "c", { small: true }),
      txt(v(-1.27, 1.18), "h", "c", { small: true }),
      txt(v(1.31, high + .29), same ? "h" : "2h", "c", { small: true }),
      txt(v(-1.38, -.42), `${fmt(left.pressure, 0)} Pa`, "c", { small: true, bold: true }),
      txt(v(1.43, -.42), `${fmt(right.pressure, 0)} Pa`, "c", { small: true, bold: true }),
    ],
    readout: [`Yoğunluk ${fmt(materialDensity, 0)} kg/m³. Yükseklikler ${fmt(left.height, 2)} ve ${fmt(right.height, 2)} m. Basınçlar ${fmt(left.pressure, 0)} ve ${fmt(right.pressure, 0)} Pa.`],
  };
}

export const pressureSupportFigures = {
  [upperBrickTitle]: {
    caption: "Üst tuğlanın duruşunu değiştir. Zemin, K’nin aynı tabanından iki tuğlanın yükünü taşır.",
    alt: "Alttaki K zeminde aynı yüzünde. Üst L dik, yatay veya küçük bir dayanağa eğik. Toplam zemin yükü ve K’nin taban alanı aynıdır.",
    steps: upperBrickModes.map(item => item.label),
    draw: (_unused, step) => stacked(step),
  },
  [hollowPressureTitle]: {
    caption: "Tam silindir ve içinden çekirdek çıkarıldıktan sonraki ayrı tabanları karşılaştır.",
    alt: "Tam dairenin içinden eş yükseklikli daire çıkarılır. Farklı alanlı halka ile çekirdek, ayrı ayrı aynı ortalama basıncı uygular.",
    steps: ["Tam silindir", "Ayrı halka ve çekirdek"],
    param: { label: "Çekirdeğin tam tabana oranı", unit: "%", min: 15, max: 60, step: 5, init: 25 },
    draw: cut,
  },
  [prismHeightPressureTitle]: {
    caption: "Yükseklikleri eşitle ve sonra sağ prizmanın yüksekliğini iki katına çıkar.",
    alt: "Aynı malzemeli iki dik prizmanın taban alanları farklı. Sağ prizmanın yüksekliği iki katına çıkarılınca basıncı iki katına çıkar.",
    steps: ["Eş yükseklik", "Sağda iki kat yükseklik"],
    draw: (_unused, step) => height(step),
  },
} satisfies Record<string, FigureDef>;
