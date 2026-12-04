import type { El, Tone } from "./figureKit";
import { A, L, S, T, lead, mk } from "./biologyFigures060Kit";

const levels = [
  {
    name: "Baş kılcalları",
    y: 71,
    detail:
      "Aorttan çıkan bir kol baş dokusuna kan götürür. Toplardamarlar kanı üst ana toplardamarla kalbe döndürür.",
  },
  {
    name: "Bağırsak ve karaciğer",
    y: 278,
    detail:
      "Bağırsak kılcallarından gelen kan, kapı toplardamarıyla karaciğer kılcallarına taşınır. Karaciğer atardamarı da ayrı bir giriş sağlar.",
  },
  {
    name: "Böbrek kılcalları",
    y: 341,
    detail:
      "Böbrek atardamarıyla gelen kan böbrek kılcallarından geçip böbrek toplardamarıyla alt ana toplardamara ulaşır.",
  },
  {
    name: "Bacak kılcalları",
    y: 404,
    detail:
      "Bacak kılcallarına atardamar kolları kan getirir. Alt ana toplardamar, alt vücuttan dönen kanı sağ kulakçığa iletir.",
  },
] as const;

const capillaryBed = (x: number, y: number, tone: Tone): El[] =>
  [-10, 0, 10].map((dy) =>
    S(
      [
        [x - 17, y],
        [x - 9, y + dy],
        [x + 7, y + dy],
        [x + 17, y],
      ],
      { tone, open: true, thin: true },
    ),
  );

export const circulationBranchesFigure = mk({
  caption:
    "Dolaşımın ölçekli olmayan önden modeli. Doku ağları paralel kollardır. Seçili çizgi kanın kalbe göre yönünü vurgular.",
  alt: "Ortada kalp ve iki akciğer. Yukarıdaki baş kılcallarıyla alttaki bağırsak, karaciğer, böbrek ve bacak kılcalları aort ve ana toplardamarlara bağlı. Bağırsaktan karaciğere kapı toplardamarı vardır.",
  h: 450,
  steps: ["Küçük dolaşım", ...levels.map(({ name }) => name)],
  draw: (_value, step) => {
    const pulmonary = step === 0;
    const p: Tone = pulmonary ? "a" : "muted";
    const oxygenated: Tone = pulmonary ? "muted" : "warn";
    const returning: Tone = pulmonary ? "muted" : "b";
    const els: El[] = [
      S(
        [
          [248, 196],
          [269, 174],
          [289, 189],
          [316, 177],
          [342, 195],
          [337, 233],
          [302, 256],
          [266, 245],
          [246, 222],
        ],
        { tone: "ink", fill: "muted" },
      ),
      T(294, 219, "Kalp", "c", { tone: "ink", bold: true }),
      S(
        [
          [185, 120],
          [161, 126],
          [146, 155],
          [151, 183],
          [171, 190],
          [190, 168],
        ],
        { tone: p, fill: p },
      ),
      S(
        [
          [366, 117],
          [389, 122],
          [405, 150],
          [397, 178],
          [376, 185],
          [359, 160],
        ],
        { tone: p, fill: p },
      ),
      S(
        [
          [269, 209],
          [269, 174],
          [272, 146],
          [272, 127],
        ],
        { tone: p, open: true, bold: pulmonary },
      ),
      A(272, 127, 184, 148, p, { bold: pulmonary }),
      A(272, 127, 376, 145, p, { bold: pulmonary }),
      S(
        [
          [188, 169],
          [227, 176],
          [274, 177],
        ],
        { tone: pulmonary ? "warn" : "muted", open: true, bold: pulmonary },
      ),
      A(274, 177, 314, 189, pulmonary ? "warn" : "muted", { bold: pulmonary }),
      A(376, 171, 318, 190, pulmonary ? "warn" : "muted", { bold: pulmonary }),
      S(
        [
          [309, 185],
          [316, 144],
          [313, 97],
          [314, 71],
        ],
        { tone: oxygenated, open: true, bold: !pulmonary },
      ),
      S(
        [
          [268, 194],
          [249, 150],
          [249, 98],
          [249, 71],
        ],
        { tone: returning, open: true, bold: !pulmonary },
      ),
      S(
        [
          [325, 233],
          [362, 259],
          [367, 320],
          [367, 402],
        ],
        { tone: oxygenated, open: true, bold: !pulmonary },
      ),
      S(
        [
          [268, 236],
          [224, 263],
          [222, 321],
          [222, 404],
        ],
        { tone: returning, open: true, bold: !pulmonary },
      ),
    ];
    levels.forEach(({ name, y }, index) => {
      const active = step === index + 1;
      const tone: Tone = active ? "c" : "muted";
      const fromIntestine = index === 1;
      const left = index === 0 ? 249 : 222;
      const right = index === 0 ? 314 : 367;
      els.push(...capillaryBed(286, y, tone));
      if (active) {
        els.push(A(right, y, 306, y, oxygenated, { bold: true }));
        if (!fromIntestine)
          els.push(A(267, y, left, y, returning, { bold: true }));
        els.push(
          T(
            274,
            y + (index === 0 ? -27 : 30),
            fromIntestine ? "Bağırsak kılcalları" : name,
            "c",
            { tone, bold: true },
          ),
        );
      } else {
        els.push(L(right, y, 302, y, { tone: "muted" }));
        if (!fromIntestine) els.push(L(269, y, left, y, { tone: "muted" }));
      }
    });
    if (pulmonary) {
      els.push(...lead(168, 149, 123, 105, "Akciğer", "a", true, "w"));
      els.push(...lead(384, 149, 417, 102, "Akciğer", "a", true));
    } else if (step === 2) {
      els.push(
        ...capillaryBed(251, 254, "b"),
        A(269, 278, 262, 258, "b", { bold: true }),
        A(358, 258, 270, 254, "warn"),
        A(234, 254, 225, 266, "b"),
        ...lead(263, 270, 140, 246, "Kapı damarı", "b", true, "w"),
        ...lead(253, 252, 360, 236, "Karaciğer", "b", true),
      );
    }
    return {
      els,
      readout: [
        pulmonary
          ? "Sağ karıncık kanı akciğer kılcallarına gönderir. Kan akciğer toplardamarlarıyla sol kulakçığa döner."
          : levels[step - 1].detail,
      ],
    };
  },
});
