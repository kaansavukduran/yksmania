import "./physicsWeightLatitudeFigure.css";
import { approximateGravitySites, latitudeMass, latitudeWeightAt, weightLatitudeSolutionTitle, weightLatitudeTitle } from "../mebiWeightLatitude";
import { fmt, poly, seg, txt, v, type FigureDef } from "./figureKit";

function draw(mass: number, site: number) {
  const { gravity, weight } = latitudeWeightAt(mass, site);
  const length = .5 + weight / 36;
  const coil = Array.from({ length: 13 }, (_, index) =>
    v(index === 0 || index === 12 ? 0 : index % 2 === 0 ? .19 : -.19, 1.85 - index * length / 12),
  );
  const bottom = 1.85 - length;
  return {
    els: [
      seg(v(-.7, 2.14), v(.7, 2.14), { tone: "muted", bold: true }),
      seg(v(0, 2.14), v(0, 1.85), { tone: "ink" }),
      poly(coil, { tone: "b", open: true, bold: true }),
      seg(v(0, bottom), v(0, bottom - .25), { tone: "ink" }),
      poly([v(-.43, bottom - .25), v(.43, bottom - .25), v(.43, bottom - .96), v(-.43, bottom - .96)], { tone: "a", fill: "a" }),
      txt(v(0, bottom - 1.2), `${fmt(mass)} kg`, "c"),
      txt(v(0, 2.7), `${fmt(weight, 2)} N`, "c", { bold: true }),
    ],
    readout: [`${approximateGravitySites[site].name}. g = ${fmt(gravity, 2)} N/kg. Kütle ${fmt(mass)} kg. Dengede kuvvet okuması ${fmt(weight, 2)} N.`],
  };
}

export const weightLatitudeFigures = {
  [weightLatitudeTitle]: {
    caption: "Konumu seç, sonra kütleyi değiştir. Asılı cisim dengedeyken dinamometrenin kuvvet okumasını izle.",
    alt: "Sabit desteğe asılı yaylı dinamometre, altta kutu ve yanında newton cinsinden kuvvet okuması.",
    steps: approximateGravitySites.map(site => site.name),
    param: latitudeMass,
    draw,
  },
  [weightLatitudeSolutionTitle]: {
    caption: "4 kg için kutuptaki okuma 39,36 N. Ekvatordaki 39,12 N’a göre 0,24 N fazla.",
    alt: "Kutupta dengede asılı 4 kilogramlık kutu için dinamometre 39,36 newton gösteriyor.",
    draw: () => draw(4, 2),
  },
} satisfies Record<string, FigureDef>;
