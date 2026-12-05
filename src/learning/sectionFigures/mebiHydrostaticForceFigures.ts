import { fillingBaseArea, fillingShapes } from "../mebiHydrostaticFilling";
import { baseForceTitle, hingedTank, loadedSurfaces, surfaceForce, surfaceForceTitle } from "../mebiHydrostaticForces";
import { add, circle, mul, poly, seg, txt, unit, v, vec, type FigureDef, type V } from "./figureKit";

const number = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 3 });
const format = (value: number) => number.format(value);

export const mebiHydrostaticForceFigures: Record<string, FigureDef> = {
  [surfaceForceTitle]: {
    caption: "Her ok yüzeye diktir. Bir yüzeyi seçince geometrik merkezinin derinliği ve gerçek alanı kullanılır.",
    alt: "Su kesiti solda dik duvar, altta yatay taban, sağda eğik duvardan oluşuyor. Su bu yüzeylere sırayla sola, aşağı ve eğik olarak sağa aşağı kuvvet uygular.",
    param: { label: "Derinlik birimi h (m)", min: 0.25, max: 0.75, step: 0.25, init: 0.5 },
    steps: loadedSurfaces.map(({ label }) => label),
    draw: (h, step) => {
      const top = 4 * h;
      const baseRight = 4.5;
      const slope = 0.55;
      const rightTop = baseRight + slope * top;
      const points: V[] = [v(0, top / 2), v(baseRight / 2, 0), v((baseRight + rightTop) / 2, top / 2)];
      const normals: V[] = [v(-1, 0), v(0, -1), unit(v(1, -slope))];
      const { depth, area, force } = surfaceForce(h, step);
      return {
        els: [
          poly([v(0, 0), v(baseRight, 0), v(rightTop, top), v(0, top)], { fill: "b", tone: "b", thin: true }),
          poly([v(0, top + 0.7), v(0, 0), v(baseRight, 0), v(rightTop + slope * 0.7, top + 0.7)], { open: true, tone: "ink", bold: true }),
          txt(v(rightTop / 2, top + 0.13), "Serbest yüzey", "n", { small: true }),
          ...points.flatMap((point, i) => {
            const end = add(point, mul(normals[i], 0.006 * surfaceForce(h, i).force));
            const tone = i === step ? "a" : "muted";
            return [vec(point, end, { tone, bold: i === step }), txt(end, ["F₁", "F₂", "F₃"][i], i === 0 ? "w" : i === 1 ? "s" : "e", { small: true, tone })];
          }),
        ],
        readout: [`${loadedSurfaces[step].label}: merkez derinliği ${format(depth)} m, alan ${format(area)} m².`, `Kuvvet ${format(force)} N.`],
      };
    },
  },
  [baseForceTitle]: {
    caption: "Sağ duvar tabandaki mafsaldan dönüyor. Su miktarı ve taban alanı sabitken yüksekliği ve taban kuvvetini karşılaştır.",
    alt: "Sol duvar ve taban sabit. Sağ duvar alt mafsaldan sağa ya da sola döner. Su yüzeyi yatay kalır ve aşağı ok taban kuvvetini gösterir.",
    steps: fillingShapes.map(({ label }) => label),
    draw: (_, step) => {
      const { depth, volume, pressure, weight, baseForce, bottomWidth, wallLength, wallTop, wallX, waterX, slope } = hingedTank(step);
      const floorRight = v(bottomWidth, 0);
      const forceY = -baseForce / weight;
      return {
        els: [
          poly([v(0, 0), floorRight, v(waterX, depth), v(0, depth)], { tone: "b", fill: "b" }),
          poly([v(0, wallLength), v(0, 0), floorRight, v(wallX, wallTop)], { tone: "ink", open: true, bold: true }),
          ...(slope === 0 ? [] : [seg(floorRight, v(bottomWidth, wallLength), { tone: "muted", dash: true })]),
          seg(v(0, depth), v(waterX, depth), { tone: "b", bold: true }),
          circle(floorRight, .075, { tone: "ink", fill: "c" }),
          txt(v(bottomWidth + .16, -.23), "Sağ mafsal", "e", { small: true }),
          vec(v(bottomWidth / 2, 0), v(bottomWidth / 2, forceY), { tone: "a", bold: true }),
          txt(v(bottomWidth / 2, forceY - .16), "Taban kuvveti", "s", { small: true }),
          txt(v(waterX / 2, depth - .28), `h = ${format(depth)} m`, "c", { small: true }),
        ],
        readout: [
          `Su ${format(volume)} m³, ağırlığı ${format(weight / 1000)} kN. Taban alanı ${fillingBaseArea} m².`,
          `Taban basıncı ${format(pressure)} kPa. Taban kuvveti ${format(baseForce / 1000)} kN.`,
          slope === 0 ? "Sağ duvar dik." : slope > 0 ? "Sağ duvar mafsaldan dışa döndü." : "Sağ duvar mafsaldan içe döndü.",
        ],
      };
    },
  },
};
