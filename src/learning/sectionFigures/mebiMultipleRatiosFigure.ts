import { multipleRatioCases, multipleRatiosScale } from "../mebiMultipleRatios";
import { hbars } from "./chemistryFigures060Kit";
import { txt, v, type FigureDef } from "./figureKit";
import { pad } from "./physicsFigures058Kit";

export const mebiMultipleRatiosFigure: FigureDef = {
  caption: "CO hep üstte, CO₂ altta. Eşitlenen elementi değiştir ve karşılaştırılan elementin kütlesini oku.",
  alt: "İlk adımda eşit karbon kütlesi için oksijen çubukları 16 ve 32 gramdır. İkinci adımda eşit oksijen kütlesi için karbon çubukları 24 ve 12 gramdır.",
  steps: multipleRatioCases.map(({ label }) => label),
  draw: (_value, step) => {
    const { reference, equalMass, compared, first, second, ratio } = multipleRatioCases[step];
    return {
      els: [
        txt(v(3.0, 3.0), `${reference} sabit: ${equalMass} g`, "c", { small: true, bold: true }),
        ...hbars([
          { label: "CO", value: first, tone: "b", text: `${first} g` },
          { label: "CO₂", value: second, tone: "warn", text: `${second} g` },
        ], { x0: 1.1, y0: 2.0, w: 5.0, max: multipleRatiosScale }),
        txt(v(3.0, 0.60), `${compared} oranı ${ratio}`, "c", { small: true }),
        ...pad(-0.4, 3.5, 7.6, 0.25),
      ],
      readout: [`${compared}, CO örneği / CO₂ örneği = ${first}/${second} = ${ratio}.`],
    };
  },
};
