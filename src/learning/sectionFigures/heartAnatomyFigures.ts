import type { El, Tone } from "./figureKit";
import { A, C, L, S, T, lead, mk } from "./biologyFigures060Kit";

const bodyPlacement = (): El[] => [
  S(
    [
      [66, 106],
      [118, 62],
      [186, 56],
      [232, 74],
      [272, 76],
      [325, 56],
      [384, 62],
      [442, 106],
      [440, 250],
      [415, 320],
      [92, 320],
      [68, 259],
    ],
    { tone: "muted", fill: "muted" },
  ),
  S(
    [
      [121, 245],
      [105, 204],
      [119, 145],
      [141, 110],
      [178, 98],
      [206, 125],
      [211, 181],
      [193, 227],
      [166, 258],
    ],
    { tone: "a", fill: "a" },
  ),
  S(
    [
      [293, 112],
      [323, 99],
      [356, 123],
      [376, 167],
      [384, 210],
      [372, 242],
      [342, 260],
      [309, 247],
      [289, 201],
    ],
    { tone: "a", fill: "a" },
  ),
  S(
    [
      [240, 81],
      [257, 82],
      [258, 142],
      [254, 192],
      [246, 201],
      [238, 183],
    ],
    { tone: "muted", dash: true },
  ),
  S(
    [
      [230, 159],
      [255, 150],
      [282, 166],
      [307, 172],
      [321, 205],
      [316, 242],
      [292, 277],
      [268, 251],
      [230, 227],
      [215, 191],
    ],
    { tone: "warn", fill: "warn", bold: true },
  ),
  ...lead(251, 116, 267, 42, "Göğüs kemiği", "muted", true),
  ...lead(128, 162, 114, 132, "Akciğer", "a", true, "w"),
  ...lead(313, 236, 352, 282, "Kalp", "warn", true),
];

const wallLayers = (): El[] => [
  S(
    [
      [67, 256],
      [91, 161],
      [143, 93],
      [228, 67],
      [306, 93],
      [344, 148],
      [360, 251],
    ],
    { tone: "muted", open: true, bold: true },
  ),
  S(
    [
      [82, 256],
      [110, 167],
      [156, 112],
      [228, 91],
      [292, 114],
      [327, 160],
      [344, 252],
    ],
    { tone: "a", open: true, bold: true },
  ),
  S(
    [
      [99, 258],
      [124, 179],
      [162, 131],
      [229, 110],
      [280, 136],
      [311, 177],
      [330, 257],
      [298, 262],
      [277, 195],
      [242, 163],
      [198, 162],
      [165, 202],
      [149, 267],
    ],
    { tone: "warn", fill: "warn", bold: true },
  ),
  S(
    [
      [149, 267],
      [166, 203],
      [199, 162],
      [243, 163],
      [277, 195],
      [298, 262],
    ],
    { tone: "c", open: true, bold: true },
  ),
  T(224, 235, "Odacık", "c", { tone: "muted" }),
  ...lead(257, 73, 330, 65, "Perikart", "muted", true),
  ...lead(302, 128, 355, 119, "Epikart", "a", true),
  ...lead(303, 186, 362, 174, "Miyokart", "warn", true),
  ...lead(282, 200, 355, 258, "Endokart", "c", true),
];

export const heartPositionFigure = mk({
  caption:
    "Ölçeksiz modelde kalbin önden yerleşimi ve duvarın büyütülmüş kesiti. Göğüs kemiği yarı saydam konum işaretidir.",
  alt: "İlk görünümde kalp iki akciğer arasında ve göğüs kemiğinin arkasında. İkinci görünüm kesenin çevresinden kalbin iç yüzüne perikart, epikart, miyokart ve endokartı sıralar.",
  h: 340,
  steps: ["Göğüste yerleşim", "Duvar ve çevreleyen kese"],
  draw: (_value, step) =>
    step === 0
      ? {
          els: bodyPlacement(),
          readout: [
            "Kalp iki akciğerin arasındadır. Önden bakınca ucu çizimin sağında, yani bireyin soluna doğru uzanır.",
          ],
        }
      : {
          els: wallLayers(),
          readout: [
            "Perikart çevreleyen kesedir. Miyokart kas dokusudur. Endokart odacığın iç yüzünü döşer.",
          ],
        },
});

const chamberSides = [
  {
    side: "Sağ",
    tone: "a",
    x: 181,
    name: "Akciğere giden",
    source: "Ana toplardamarlar",
    outlet: "Akciğer atardamarı",
    readout:
      "Sağ kulakçık vücuttan gelen kanı alır. Sağ karıncık bu kanı akciğer atardamarına gönderir.",
  },
  {
    side: "Sol",
    tone: "warn",
    x: 327,
    name: "Vücuda giden",
    source: "Akciğer toplardamarları",
    outlet: "Aort",
    readout:
      "Sol kulakçık akciğerden dönen kanı alır. Kalın kas duvarlı sol karıncık kanı aorta taşır.",
  },
] as const;

export const heartChambersFigure = mk({
  caption:
    "Dört odacığın nitel ve ölçekli olmayan önden kesiti. Bireyin sağı çizimin solundadır. Oklar seçili yarının kan giriş ve çıkışını gösterir.",
  alt: "Solda sağ kulakçık ve karıncık, sağda sol kulakçık ve duvarı daha kalın olan sol karıncık. Septum sağ ve sol odacıkları birbirinden ayırır. İki adımda vücuttan akciğere ve akciğerden vücuda giden kan gösterilir.",
  h: 410,
  steps: chamberSides.map(({ name }) => name),
  draw: (_value, step) => {
    const side = chamberSides[step];
    const rightTone: Tone = step === 0 ? "a" : "muted";
    const leftTone: Tone = step === 1 ? "warn" : "muted";
    const els: El[] = [
      S(
        [
          [115, 133],
          [150, 89],
          [209, 92],
          [251, 118],
          [311, 88],
          [374, 99],
          [402, 144],
          [413, 214],
          [397, 279],
          [350, 364],
          [311, 388],
          [253, 362],
          [204, 322],
          [146, 285],
          [115, 234],
        ],
        { tone: "muted", fill: "muted", bold: true },
      ),
      S(
        [
          [134, 182],
          [132, 149],
          [151, 124],
          [190, 122],
          [218, 146],
          [218, 176],
          [190, 190],
          [156, 192],
        ],
        { tone: rightTone, fill: rightTone },
      ),
      S(
        [
          [148, 216],
          [174, 198],
          [216, 198],
          [243, 215],
          [254, 257],
          [277, 300],
          [260, 319],
          [222, 299],
          [186, 277],
          [160, 254],
        ],
        { tone: rightTone, fill: rightTone },
      ),
      S(
        [
          [277, 162],
          [280, 135],
          [313, 119],
          [356, 127],
          [379, 151],
          [374, 170],
          [342, 186],
          [308, 185],
        ],
        { tone: leftTone, fill: leftTone },
      ),
      S(
        [
          [294, 219],
          [323, 195],
          [354, 198],
          [374, 224],
          [364, 262],
          [339, 311],
          [314, 342],
          [290, 312],
          [271, 262],
          [273, 235],
        ],
        { tone: leftTone, fill: leftTone, bold: true },
      ),
      S(
        [
          [248, 147],
          [246, 201],
          [257, 248],
          [281, 292],
          [303, 345],
        ],
        { tone: "ink", open: true, bold: true },
      ),
      ...lead(263, 257, 241, 376, "Septum", "ink", true, "w"),
      T(184, 154, "Sağ kulakçık", "c", { tone: rightTone, bold: true }),
      T(172, 226, "Sağ karıncık", "c", { tone: rightTone, bold: true }),
      T(331, 156, "Sol kulakçık", "c", { tone: leftTone, bold: true }),
      T(343, 237, "Sol karıncık", "c", { tone: leftTone, bold: true }),
      T(143, 45, side.source, "c", { tone: side.tone, bold: true }),
      T(384, 45, side.outlet, "c", { tone: side.tone, bold: true }),
      A(126, 62, side.x - 16, 126, side.tone),
      A(side.x, 177, side.x, 212, side.tone, { bold: true }),
      S(
        [
          [side.x + 16, 268],
          [side.x + 39, 251],
          [side.x + 57, 209],
          [side.x + 70, 171],
          [side.x + 75, 117],
        ],
        { tone: side.tone, open: true },
      ),
      A(side.x + 75, 116, 382, 63, side.tone),
    ];
    return { els, readout: [side.readout] };
  },
});

const valvePositions = [
  {
    label: "Triküspit",
    at: [166, 210] as const,
    leaflets: 3,
    group: 0,
    tone: "a",
  },
  {
    label: "Mitral",
    at: [343, 210] as const,
    leaflets: 2,
    group: 0,
    tone: "warn",
  },
  {
    label: "Pulmoner",
    at: [171, 100] as const,
    leaflets: 3,
    group: 1,
    tone: "a",
  },
  {
    label: "Aort kapağı",
    at: [288, 120] as const,
    leaflets: 3,
    group: 1,
    tone: "warn",
  },
] as const;

export const heartValvesFigure = mk({
  caption:
    "Kalbin tabanındaki dört kapağın yer ilişkisi üstten şematik görünümde karşılaştırılır. Yaprakçık çizgileri örnek kapalı konumu gösterir.",
  alt: "Üstte üç yaprakçıklı pulmoner ve aort kapakları, altta üç yaprakçıklı triküspit ile iki yaprakçıklı mitral kapak. Birinci adım kulakçık–karıncık, ikinci adım karıncık–atardamar bağlantılarını vurgular.",
  h: 320,
  steps: ["Kulakçık ile karıncık arasında", "Karıncık çıkışlarında"],
  draw: (_value, step) => {
    const els: El[] = [
      S(
        [
          [102, 249],
          [95, 183],
          [117, 115],
          [173, 54],
          [233, 65],
          [288, 76],
          [357, 101],
          [398, 144],
          [417, 217],
          [376, 267],
          [299, 282],
          [205, 276],
          [143, 273],
        ],
        { tone: "muted", fill: "muted" },
      ),
    ];
    valvePositions.forEach(({ label, at: [x, y], leaflets, group, tone }) => {
      const active = step === group;
      const color: Tone = active ? tone : "muted";
      const radius = group === 0 ? 35 : 26;
      els.push(C(x, y, radius, { tone: color, fill: color, bold: active }));
      for (let n = 0; n < leaflets; n++) {
        const angle = -Math.PI / 2 + (2 * Math.PI * n) / leaflets;
        els.push(
          L(x, y, x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, {
            tone: color,
            bold: active,
          }),
        );
      }
      const isLeft = x < 240;
      els.push(
        ...lead(
          x,
          y,
          isLeft ? 113 : 362,
          group === 0 ? 258 : 60,
          label,
          color,
          active,
          isLeft ? "w" : "e",
        ),
      );
    });
    return {
      els,
      readout: [
        step === 0
          ? "Sağ AV kapağı triküspit, sol AV kapağı mitraldir. Korda ve papiller kas yaprakçıkları destekler."
          : "Pulmoner kapak sağ karıncığın, aort kapağı sol karıncığın çıkışındadır. Yarımay kapaklarında korda yer almaz.",
      ],
    };
  },
});
