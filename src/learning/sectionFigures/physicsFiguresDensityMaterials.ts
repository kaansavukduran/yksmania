import { equalVolumeMetalsTitle, preciousMetals, preciousMetalsSolutionTitle } from "../mebiDensityMaterials";
import { fmt, poly, seg, txt, v, type FigureDef } from "./figureKit";

function drawEqualVolume(volume: number) {
  const scale = Math.cbrt(volume / 2);
  const barHeight = 3.25;
  return {
    els: preciousMetals.flatMap(({ name, density, tone }, index) => {
      const x = index === 0 ? -2.1 : 2.1;
      const width = .54 * scale;
      const mass = density * volume;
      const top = barHeight * mass / (preciousMetals[0].density * 6);
      return [
        poly([v(x - width, 2.7), v(x + width, 2.7), v(x + width, 2.7 + 2 * width), v(x - width, 2.7 + 2 * width)], { tone, fill: tone }),
        txt(v(x, 2.44), `${fmt(volume)} cm³`, "c", { bold: true }),
        seg(v(x - .91, -1.48), v(x + .91, -1.48), { tone: "ink" }),
        poly([v(x - .49, -1.48), v(x + .49, -1.48), v(x + .49, top - 1.48), v(x - .49, top - 1.48)], { tone, fill: tone }),
        txt(v(x, -2.75), `${fmt(mass)} g`, "c", { bold: true }),
        txt(v(x, -1.93), name, "c", { bold: true }),
      ];
    }),
    readout: preciousMetals.map(({ name, density }) => `${name}: ${fmt(density)} g/cm³ × ${fmt(volume)} cm³ = ${fmt(volume * density)} g.`),
  };
}

export const densityMaterialFigures = {
  [equalVolumeMetalsTitle]: {
    caption: "İki örneğin ortak hacmini değiştir. Üstte eş büyüklüklü kesit kutuları, altta aynı ölçekte kütle çubukları var.",
    alt: "Altın ve gümüşün her iki hacim kutusu aynı büyüklükte. Altının kütle çubuğu daha uzun.",
    param: { label: "Ortak hacim", min: 1, max: 6, step: 1, init: 2, unit: " cm³" },
    draw: drawEqualVolume,
  },
  [preciousMetalsSolutionTitle]: {
    caption: "2 cm³ için iki kütle 38,6 ve 21 g. Aralarındaki fark 17,6 g.",
    alt: "Eşit hacim için altın kütlesi 38,6 gram, gümüş kütlesi 21 gram.",
    draw: () => drawEqualVolume(2),
  },
} satisfies Record<string, FigureDef>;
