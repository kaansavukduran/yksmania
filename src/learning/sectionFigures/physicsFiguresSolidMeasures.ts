import { cylinderSolutionTitle, solidMeasures, solidMeasuresTitle } from "../mebiSolidMeasures";
import { circle, fmt, poly, seg, txt, v, type El, type FigureDef } from "./figureKit";

function cuboid(a: number, b: number, c: number): El[] {
  const dx = b * .42;
  const dy = b * .25;
  const front = [v(0, 0), v(a, 0), v(a, c), v(0, c)];
  const backTopLeft = v(dx, c + dy);
  const backTopRight = v(a + dx, c + dy);
  return [
    poly(front, { tone: "b", fill: "b" }),
    poly([front[2], front[3], backTopLeft, backTopRight], { tone: "c", fill: "c" }),
    poly([front[1], front[2], backTopRight, v(a + dx, dy)], { tone: "b", fill: "b" }),
    txt(v(a / 2, -.32), `${fmt(a)} cm`, "c", { bold: true }),
    txt(v(a + dx / 2 + .28, c + dy / 2 + .14), `${fmt(b)} cm`, "ne", { bold: true }),
    txt(v(-.28, c / 2), `${fmt(c)} cm`, "w", { bold: true }),
  ];
}

function ellipse(radius: number, y: number, start: number, end: number) {
  return Array.from({ length: 25 }, (_, i) => {
    const angle = start + (end - start) * i / 24;
    return v(radius * Math.cos(angle), y + radius * Math.sin(angle) * .26);
  });
}

function sphere(r: number): El[] {
  return [
    circle(v(0, r), r, { tone: "b", fill: "b" }),
    poly(ellipse(r, r, 0, 2 * Math.PI), { tone: "c", fill: "c", thin: true }),
    seg(v(0, r), v(r, r), { tone: "ink", bold: true }),
    txt(v(0, r * .64), `r = ${fmt(r)} cm`, "c", { bold: true }),
  ];
}

function cylinder(r: number, h: number): El[] {
  return [
    poly([v(-r, h), ...ellipse(r, h, Math.PI, 2 * Math.PI), v(r, 0), ...ellipse(r, 0, 0, -Math.PI)], { tone: "b", fill: "b" }),
    poly(ellipse(r, h, 0, 2 * Math.PI), { tone: "c", fill: "c" }),
    seg(v(0, h), v(r, h), { tone: "ink", bold: true }),
    txt(v(0, h * .7), `r = ${fmt(r)} cm`, "c", { bold: true }),
    txt(v(r + .25, h / 2), `h = ${fmt(h)} cm`, "e", { bold: true }),
  ];
}

function measurement(value: number, digits: number) {
  const operator = Number(value.toFixed(digits)) === value ? "=" : "≈";
  return `${operator} ${fmt(value, digits)}`;
}

function solidFrame(value: number, index: number) {
  const model = solidMeasures[index];
  const dimensions = model.dimensions(value);
  const [a, b, c] = dimensions;
  const [section, volume] = model.calculate(dimensions);
  const shape = index < 2 ? cuboid(a, b, c) : index === 2 ? sphere(a) : cylinder(a, c);
  return {
    els: shape,
    readout: [
      `${model.name}. Kesit ${model.section} ${measurement(section, 2)} cm². Hacim ${model.volume} ${measurement(volume, 2)} cm³.`,
      `Kesit/hacim ${model.sectionOverVolume} ${measurement(section / volume, 3)} 1/cm.`,
    ],
  };
}

export const solidMeasureFigures = {
  [solidMeasuresTitle]: {
    caption: "Cismi seç ve uzunluğu değiştir. Renkli yüzey kullanılan kesiti, kalın çizgi küre ve silindirde yarıçapı gösterir.",
    alt: "Seçilen katının kenarları veya yarıçapı ile yüksekliği etiketli. Kürenin renkli kesiti merkezden geçer.",
    steps: solidMeasures.map(({ name }) => name),
    param: { label: "Temel uzunluk", min: 1, max: 5, step: 1, init: 2, unit: "cm" },
    draw: solidFrame,
  },
  [cylinderSolutionTitle]: {
    caption: "2 cm yarıçaplı tabanın alanı 4π cm². Yükseklik 4 cm olduğundan hacim 16π cm³ olur.",
    alt: "Silindirde üst kesit ve 2 cm yarıçap işaretli. Yükseklik 4 cm.",
    draw: () => solidFrame(2, 3),
  },
} satisfies Record<string, FigureDef>;
