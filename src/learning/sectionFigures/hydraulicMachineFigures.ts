import { hydraulicFork, hydraulicMachinesTitle, hydraulicScissor, hydraulicTipper, scissorArmMetres } from "../mebiHydraulicMachines";
import { circle, fmt, lerp, poly, seg, txt, v, vec, type El, type FigureDef, type Tone, type V } from "./figureKit";

const rect = (left: number, bottom: number, right: number, top: number, fill: Tone) =>
  poly([v(left, bottom), v(right, bottom), v(right, top), v(left, top)], { tone: "ink", fill });
const joint = (location: V) => circle(location, .083, { tone: "ink", fill: "ink" });

function cylinder(base: V, tip: V): El[] {
  return [
    seg(base, tip, { tone: "ink", bold: true }),
    seg(lerp(base, tip, .55), tip, { tone: "a", bold: true }),
    joint(base), joint(tip),
  ];
}

function motorcycle(center: number, ground: number): El[] {
  return [
    circle(v(center - .72, ground + .21), .21, { tone: "ink", fill: "muted" }),
    circle(v(center + .81, ground + .21), .21, { tone: "ink", fill: "muted" }),
    poly([v(center - .8, ground + .47), v(center - .25, ground + .67), v(center + .23, ground + .59),
      v(center + .49, ground + .46), v(center + .08, ground + .36), v(center - .52, ground + .36)], { tone: "ink", fill: "c" }),
    seg(v(center + .48, ground + .73), v(center + .8, ground + .26), { tone: "ink", bold: true }),
    seg(v(center + .48, ground + .73), v(center + .76, ground + .78), { tone: "ink", bold: true }),
  ];
}

function scissor(position: number, tiers: number) {
  const { degrees, spread, tierHeight, height } = hydraulicScissor(position, tiers);
  const center = 2.62;
  const floor = .2;
  const scale = 1.1;
  const xLeft = center - spread * scale / 2;
  const xRight = center + spread * scale / 2;
  const top = floor + height * scale;
  const twinArms = Array.from({ length: tiers }, (_, index) => {
    const low = floor + index * tierHeight * scale;
    const high = low + tierHeight * scale;
    return [
      seg(v(xLeft, low), v(xRight, high), { tone: "ink", bold: true }),
      seg(v(xRight, low), v(xLeft, high), { tone: "ink", bold: true }),
      joint(v(center, (low + high) / 2)),
    ];
  }).flat();
  return {
    els: [
      rect(.8, .04, 4.45, floor, "muted"),
      rect(1.13, top, 4.12, top + .19, "c"),
      ...twinArms,
      ...cylinder(v(1.07, floor), lerp(v(xLeft, floor), v(xRight, floor + tierHeight * scale), .58)),
      ...(tiers === 1 ? motorcycle(center, top + .19) : [
        poly([v(1.17, top + .19), v(1.17, top + 1), v(4.08, top + 1), v(4.08, top + .19)], { tone: "ink", open: true }),
        rect(center - .4, top + .19, center + .38, top + .62, "b"),
      ]),
      txt(v(center, -.34), `Yükseklik ${fmt(height, 2)} m · ${fmt(degrees)}°`, "c", { small: true }),
    ],
    readout: [
      `Makas kolu ${scissorArmMetres} m. Yatayla açısı ${fmt(degrees)}°. Tek kat ${fmt(tierHeight, 2)} m.`,
      `${tiers} katın toplam yüksekliği ${fmt(height, 2)} m. Kolun yatay açıklığı ${fmt(spread, 2)} m.`,
    ],
  };
}

function forklift(position: number) {
  const { rise } = hydraulicFork(position);
  const platform = .68 + rise;
  return {
    els: [
      rect(.75, .32, 3.8, 1.02, "c"),
      poly([v(1.39, 1.02), v(1.39, 2.28), v(2.79, 2.28), v(3.22, 1.02)], { tone: "ink", open: true }),
      circle(v(1.21, .39), .37, { tone: "ink", fill: "muted" }),
      circle(v(3.38, .39), .37, { tone: "ink", fill: "muted" }),
      seg(v(3.8, .38), v(3.8, 2.86), { tone: "ink", bold: true }),
      seg(v(4.18, .38), v(4.18, 2.86), { tone: "ink", bold: true }),
      ...cylinder(v(3.99, .4), v(3.99, platform)),
      rect(4.01, platform - .12, 6.03, platform, "c"),
      rect(4.51, platform, 5.86, platform + .65, "b"),
      ...(rise > 0 ? [vec(v(6.3, .68), v(6.3, platform), { tone: "a", bold: true })] : []),
      txt(v(5.29, platform + .92), "Yük", "c", { small: true }),
      txt(v(3.99, 3.18), "Kılavuz ray", "c", { small: true }),
    ],
    readout: [`Taşıyıcı ray boyunca ${fmt(rise, 2)} m yükseldi. Model, silindiri taşıyıcıya doğrudan bağlı gösteriyor.`],
  };
}

function tipper(position: number) {
  const { angle, cos, sin, bed, base, joint: stop, length } = hydraulicTipper(position);
  const hinge = v(bed.x, bed.y);
  const edge = (distance: number, height: number) => v(bed.x - distance * cos + height * sin, bed.y + distance * sin + height * cos);
  return {
    els: [
      rect(.77, .36, 5.63, .78, "muted"),
      poly([v(.74, .78), v(.74, 1.82), v(2.01, 1.82), v(2.24, .78)], { fill: "c", tone: "ink" }),
      circle(v(1.32, .42), .41, { tone: "ink", fill: "muted" }),
      circle(v(4.86, .42), .41, { tone: "ink", fill: "muted" }),
      seg(v(hinge[0], .78), hinge, { tone: "ink", bold: true }),
      poly([hinge, edge(3.48, 0), edge(3.48, .64), edge(0, .64)], { fill: "b", tone: "ink" }),
      ...cylinder(v(base.x, base.y), v(stop.x, stop.y)),
      joint(hinge),
      txt(v(6.08, 1.33), "Arka mafsal", "c", { small: true }),
      txt(edge(1.95, .98), `Kasa ${fmt(angle, 1)}°`, "c", { small: true }),
    ],
    readout: [`Kasa yatayla ${fmt(angle, 1)}° açı yapıyor. Pistonun iki bağlantı noktası arasında ${fmt(length, 2)} m var.`],
  };
}

export const hydraulicMachineFigures = {
  [hydraulicMachinesTitle]: {
    caption: "Piston milini vurgulayan çizgiyi izle. Konumu değiştir ve çıkan parçanın doğrusal hareketini veya dönüşünü karşılaştır.",
    alt: "Dört adımda makaslı motosiklet lifti, makaslı platform, ray boyunca yükselen forklift taşıyıcısı ve arka mafsalda dönen damper kasası.",
    steps: ["Motosiklet lifti", "Makaslı platform", "Forklift", "Damperli kamyon"],
    param: { label: "Düzenek konumu", unit: "%", min: 0, max: 100, step: 25, init: 25 },
    draw: (position, step) => {
      if (step === 0) return scissor(position, 1);
      if (step === 1) return scissor(position, 3);
      return step === 2 ? forklift(position) : tipper(position);
    },
  },
} satisfies Record<string, FigureDef>;
