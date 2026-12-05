import { lampBrightness, lampBrightnessExampleTitle, lampBrightnessLayouts, lampBrightnessTitle } from "../lampBrightnessConnections";
import { formatOhmMeasurement as f } from "../ohmFixedResistance";
import { battery } from "./circuitElements";
import { circle, seg, txt, v, type El, type FigureDef, type Tone } from "./figureKit";

type Reading = ReturnType<typeof lampBrightness>[number];
const left = -3.7;
const right = 3.7;
const sourceY = -2.35;
const laneY = [.05, 1.53, 3.01] as const;
const radius = .37;

function bulb(x: number, y: number, lamp: Reading, tone: Tone): El[] {
  const d = .23;
  return [
    circle(v(x, y), radius, { tone }),
    seg(v(x - d, y - d), v(x + d, y + d), { tone }),
    seg(v(x - d, y + d), v(x + d, y - d), { tone }),
    txt(v(x, y + .7), `${lamp.name} · ${f(lamp.current)} A`, "c", { small: true, tone, bold: true }),
  ];
}

function lane(y: number, lamps: readonly Reading[]): El[] {
  if (lamps.length === 1) return [
    seg(v(left, y), v(-radius, y)),
    ...bulb(0, y, lamps[0], "a"),
    seg(v(radius, y), v(right, y)),
  ];
  return [
    seg(v(left, y), v(-1.5 - radius, y)),
    ...bulb(-1.5, y, lamps[0], "b"),
    seg(v(-1.5 + radius, y), v(1.5 - radius, y)),
    ...bulb(1.5, y, lamps[1], "b"),
    seg(v(1.5 + radius, y), v(right, y)),
  ];
}

function draw(layout: number, source: number) {
  const lamps = lampBrightness(layout, source);
  const [k, l, m] = lamps;
  const elements: El[] = [...battery(v(right, sourceY), v(left, sourceY), `${source} V`)];
  if (layout === 0) {
    const join = .7;
    elements.push(
      seg(v(left, sourceY), v(left, laneY[2])),
      seg(v(right, sourceY), v(right, laneY[1])),
      seg(v(join, laneY[0]), v(join, laneY[2])),
      ...[k, l].flatMap((lamp, index) => {
        const y = index === 0 ? laneY[2] : laneY[0];
        return [
          seg(v(left, y), v(-1.65 - radius, y)),
          ...bulb(-1.65, y, lamp, "a"),
          seg(v(-1.65 + radius, y), v(join, y)),
        ];
      }),
      seg(v(join, laneY[1]), v(2.18 - radius, laneY[1])),
      ...bulb(2.18, laneY[1], m, "b"),
      seg(v(2.18 + radius, laneY[1]), v(right, laneY[1])),
      circle(v(join, laneY[1]), .08, { fill: "ink" }),
    );
  } else {
    elements.push(
      seg(v(left, sourceY), v(left, laneY[2])),
      seg(v(right, sourceY), v(right, laneY[2])),
      ...lane(laneY[2], [k]),
      ...lane(laneY[0], layout === 1 ? [m] : [l, m]),
    );
    if (layout === 1) elements.push(...lane(laneY[1], [l]));
  }
  return {
    els: elements,
    readout: lamps.map(lamp => `${lamp.name}. ${f(lamp.voltage)} V × ${f(lamp.current)} A = ${f(lamp.power)} W.`),
  };
}

export const lampBrightnessFigures = {
  [lampBrightnessTitle]: {
    caption: "Kolların birleştiği noktalara bak. Kaynağı değiştir ve üç lambanın güçlerini karşılaştır.",
    alt: "Üç özdeş lamba. Seçilen bağlantıda lambaların akımı ve güçleri, K, L ve M etiketleriyle verilir.",
    steps: lampBrightnessLayouts.map(item => item.name),
    param: { label: "Kaynak gerilimi", unit: " V", min: 12, max: 24, step: 6, init: 18 },
    draw: (source, step) => draw(step, source),
  },
  [lampBrightnessExampleTitle]: {
    caption: "Aynı 18 V kaynaktan beslenen Şekil I ve Şekil II. L ve M’nin gerilim ve güç farkını karşılaştır.",
    alt: "Şekil I’de üç lamba ayrı kollarda. Şekil II’de K tek başına, L ile M başka bir kolda birbirine seri.",
    steps: lampBrightnessLayouts.slice(1).map(item => item.name),
    draw: (_source, step) => draw(step + 1, 18),
  },
} satisfies Record<string, FigureDef>;
