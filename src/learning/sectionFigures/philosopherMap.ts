import { landRings, turkeyRings } from "../geo/geoRings";
import { philosopherPlaces } from "../philosopherPlaces";
import { circle, poly, txt, v, type FigureDef, type V } from "./figureKit";

const turkeyPoint = (lon: number, lat: number): V => v((lon - 35) * Math.cos(39 * Math.PI / 180), lat - 39);
const worldPoint = (lon: number, lat: number): V => v(lon, lat);
const outlines = {
  Türkiye: turkeyRings().map((ring) => poly(ring.map(([lon, lat]) => turkeyPoint(lon, lat)), { tone: "muted", fill: "muted" })),
  Dünya: landRings().filter((ring) => ring.length >= 12)
    .map((ring) => poly(ring.map(([lon, lat]) => worldPoint(lon, lat)), { tone: "muted", fill: "muted", thin: true })),
};

export const philosopherMap: FigureDef = {
  caption: "Her adım belgelenmiş tek bir çalışma veya öğrenim durağını işaretler. Kent işaretleri yaklaşık merkezdedir. Harita tabanı Natural Earth.",
  alt: "İlk iki adım Türkiye haritasında İstanbul ve Ankara’yı gösterir. Diğer adımlar dünya haritasında Paris’i ve New Haven’ı gösterir. Seçili kişinin tarihi ve çalışması haritanın altında okunur.",
  steps: philosopherPlaces.map(({ person, city }) => `${person} · ${city}`),
  draw: (_values, step) => {
    const item = philosopherPlaces[step];
    const isTurkey = item.map === "Türkiye";
    const point = isTurkey ? turkeyPoint(item.lon, item.lat) : worldPoint(item.lon, item.lat);
    return {
      els: [
        ...outlines[item.map],
        circle(point, isTurkey ? 0.24 : 3.5, { tone: "a", fill: "a", bold: true }),
        txt(point, item.city, "n", { bold: true }),
      ],
      readout: [`${item.person} · ${item.city} · ${item.when}`, item.work],
    };
  },
};
