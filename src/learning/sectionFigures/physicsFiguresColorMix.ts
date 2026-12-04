import { addLights214, colours214, commonChannels214, lightText214, type ColourName214, type Rgb214 } from "../depth214";
import { dist, mid, mul, poly, regular, rot, sub, txt, unit, v, type FigureDef, type V } from "./figureKit";

type ColorSwatch = `#${string}`;
type Mix = "lights" | "paints";
const swatch = (channels: Rgb214): ColorSwatch => `#${channels.map(channel => channel ? "ff" : "00").join("")}`;
const radius = 1.72;
const centers = [v(-1.15, 0.58), v(1.15, 0.58), v(0, -1.42)];
const outerLabels = [v(-2.35, 1.48), v(2.35, 1.48), v(0, -2.66)];
const initials: Record<ColourName214, string> = {
  kırmızı: "K", yeşil: "Y", mavi: "M", sarı: "S", camgöbeği: "C", macenta: "Ma", beyaz: "B",
};

// The common region of equal circles is convex. Walk its sampled arcs and
// include the exact boundary intersections so adjoining sectors meet cleanly.
function overlap(circles: V[]): V[] {
  const boundary = circles.flatMap(center => regular(circles.length === 1 ? 120 : 96, radius, 90, center));
  circles.forEach((a, index) => {
    for (const b of circles.slice(index + 1)) {
      const normal = rot(unit(sub(b, a)), 90);
      const offset = mul(normal, Math.sqrt(radius ** 2 - (dist(a, b) / 2) ** 2));
      const middle = mid(a, b);
      boundary.push(sub(middle, offset), sub(middle, mul(offset, -1)));
    }
  });
  const vertices = boundary.filter(point => circles.every(center => dist(point, center) <= radius + 1e-8));
  const [sumX, sumY] = vertices.reduce(([x, y], point) => [x + point[0], y + point[1]], [0, 0]);
  const angle = ([x, y]: V) => Math.atan2(y - sumY / vertices.length, x - sumX / vertices.length);
  return vertices.sort((a, b) => angle(a) - angle(b));
}

const groups = [[0], [1], [2], [0, 1], [0, 2], [1, 2], [0, 1, 2]];
const regions = groups.map(indices => ({ indices, vertices: overlap(indices.map(index => centers[index])) }));
const activeByStep = [[0, 1], [0, 2], [1, 2], [0, 1, 2]];
const colorsByMix = {
  lights: ["kırmızı", "yeşil", "mavi"],
  paints: ["camgöbeği", "sarı", "macenta"],
} as const;

export function colorMixChannels(mix: Mix, indices: number[]): Rgb214 {
  const combine = mix === "lights" ? addLights214 : commonChannels214;
  const initial: Rgb214 = mix === "lights" ? [0, 0, 0] : colours214.beyaz;
  return indices.reduce((channels, index) => combine(channels, colours214[colorsByMix[mix][index]]), initial);
}

function colorMixFigure(mix: Mix): FigureDef {
  const light = mix === "lights";
  const palette = colorsByMix[mix];
  const captions = light
    ? "Aynı yüzeye düşen ışık lekelerinin örtüştüğü alanı izle. Her ek ışık, taşıdığı bileşenleri ortak alana katar."
    : "Beyaz ışık altında üst üste gelen ince boya katmanlarına bak. Her katman bir bileşeni soğurur; ortak alanda yalnız bütün katmanların bıraktığı ışık kalır.";
  return {
    caption: captions,
    alt: light
      ? "İki veya üç renkli ışık lekesi örtüşüyor. Ortak alanda bileşenler ekleniyor."
      : "İki veya üç boya katmanı örtüşüyor. Ortak alanda kalan ışık, katmanların soğurduğu bileşenlere göre değişiyor.",
    steps: activeByStep.map(indices => indices.map(index => palette[index]).join(" + ")),
    draw: (_value, step) => {
      const active = activeByStep[step];
      const visible = regions.filter(region => region.indices.every(index => active.includes(index)));
      const result = lightText214(colorMixChannels(mix, active));
      return {
        els: [
          ...visible.map(({ indices, vertices }) => poly(vertices, { swatch: swatch(colorMixChannels(mix, indices)), bare: true })),
          ...active.map(index => txt(outerLabels[index], initials[palette[index]], "c", { tone: "ink", bold: true })),
        ],
        readout: [
          `Ortak alan ${result === "ışık yok" ? "siyah görünür" : result + " görünür"}.`,
          active.map(index => `${initials[palette[index]]}: ${palette[index]}`).join(" · "),
          light ? "Işık bileşenleri eklenir." : "İdeal boya modeli. Gerçek karışımlar koyu ve renkli kalabilir.",
        ],
      };
    },
  };
}

export const additiveColorMix = colorMixFigure("lights");
export const subtractiveColorMix = colorMixFigure("paints");
