import type { El } from "./figureKit";
import { C, L, S, T, lead, mk } from "./biologyFigures060Kit";

const woundStages = [
  {
    label: "Açık yara",
    radius: 33,
    text: "Mide iç yüzeyinde açık bir yara görülüyor. Şema yüzey kaybını büyüterek gösterir.",
  },
  {
    label: "Yara alanı küçülüyor",
    radius: 24,
    text: "Yenilenen doku kenarlardan ilerlerken açık yüzeyin alanı azalabilir.",
  },
  {
    label: "Kapanmaya yakın",
    radius: 12,
    text: "Yüzeyin küçük bir bölümü açık kalır. Kesin süre çizimden hesaplanamaz.",
  },
  {
    label: "Yüzey kapalı",
    radius: 0,
    text: "Bu örnekte yüzey kapanır. İyileşen yerde önceki dokudan farklı görünen bir iz kalabilir.",
  },
] as const;

export const ulcerRepairFigure = mk({
  caption:
    "Mide yüzeyi ve yara kapanmasının dört şematik görünümü. Adımlar eşit süreyi ya da belirli bir kişinin iyileşmesini temsil etmez.",
  alt: "Mide biçiminin içinde geniş açık yara, küçülen yara, küçük açıklık ve kapanmış yüzey sırayla gösterilir. Kapanmış örnekte silik bir iz bulunur.",
  h: 360,
  steps: woundStages.map(({ label }) => label),
  draw: (_value, step) => {
    const { radius, text } = woundStages[step];
    const els: El[] = [
      S(
        [
          [162, 47],
          [199, 45],
          [200, 80],
          [235, 88],
          [281, 89],
          [322, 114],
          [343, 171],
          [325, 235],
          [290, 292],
          [236, 309],
          [171, 298],
          [118, 282],
          [85, 298],
          [71, 270],
          [93, 242],
          [137, 236],
          [159, 211],
          [178, 173],
          [174, 122],
          [154, 89],
        ],
        { tone: "warn", fill: "warn", bold: true },
      ),
      S(
        [
          [180, 138],
          [203, 116],
          [250, 107],
          [284, 137],
          [294, 183],
          [272, 239],
          [235, 269],
          [198, 259],
          [173, 222],
        ],
        { tone: "a", fill: "a" },
      ),
      C(233, 192, 35, { tone: "a", fill: "a" }),
      ...lead(282, 139, 308, 68, "Mide iç yüzeyi", "a", true),
    ];
    if (radius > 0) {
      els.push(
        C(233, 192, radius, { tone: "warn", fill: "warn", bold: true }),
        ...lead(233 + radius, 193, 322, 208, "Açık yüzey", "warn", true),
      );
    } else {
      els.push(
        S(
          [
            [207, 201],
            [226, 193],
            [243, 197],
            [261, 183],
          ],
          { tone: "muted", open: true, dash: true },
        ),
        ...lead(247, 195, 322, 207, "İyileşme izi", "muted", true),
      );
    }
    return { els, readout: [text] };
  },
});

const cushionRegions = [
  {
    label: "İç bölge",
    point: [197, 126] as const,
    readout:
      "İç yastıkçık dişli çizginin üstündeki anal kanal duvarında bulunur.",
  },
  {
    label: "Dış bölge",
    point: [209, 251] as const,
    readout:
      "Dış yastıkçık dişli çizginin altında, anüs çevresine yakın dokudadır.",
  },
] as const;

export const analCushionLocationFigure = mk({
  caption:
    "Anal kanalın şematik ön kesiti. Kesik çizgi iç ve dış bölgelerin sınırını yerleştirmeye yardım eder.",
  alt: "Üstte rektumun sonu, altta anüs. Anal kanalda dişli çizginin üstündeki iç yastıkçık ile çizginin altında anüse yakın dış yastıkçık ayrı adımlarda vurgulanır.",
  h: 329,
  steps: cushionRegions.map(({ label }) => label),
  draw: (_value, step) => {
    const region = cushionRegions[step];
    const [x, y] = region.point;
    const els: El[] = [
      S(
        [
          [151, 43],
          [171, 105],
          [159, 166],
          [167, 224],
          [152, 288],
          [190, 291],
          [207, 244],
          [218, 216],
          [238, 216],
          [253, 245],
          [270, 290],
          [307, 280],
          [285, 229],
          [291, 163],
          [283, 110],
          [304, 43],
        ],
        { tone: "warn", fill: "warn" },
      ),
      S(
        [
          [203, 43],
          [211, 102],
          [207, 169],
          [221, 204],
          [220, 240],
          [211, 275],
        ],
        { tone: "muted", open: true, bold: true },
      ),
      S(
        [
          [251, 43],
          [240, 105],
          [246, 169],
          [237, 205],
          [240, 238],
          [251, 275],
        ],
        { tone: "muted", open: true, bold: true },
      ),
      L(182, 188, 271, 188, { tone: "muted", dash: true }),
      T(226, 25, "Rektum", "c", { tone: "muted" }),
      ...lead(268, 188, 328, 184, "Dişli çizgi", "muted", true),
      ...lead(235, 282, 326, 297, "Anüs", "muted", true),
      C(197, 126, 11, {
        tone: step === 0 ? "a" : "muted",
        fill: step === 0 ? "a" : "muted",
      }),
      C(209, 251, 11, {
        tone: step === 1 ? "a" : "muted",
        fill: step === 1 ? "a" : "muted",
      }),
      ...lead(
        x,
        y,
        327,
        step === 0 ? 112 : 243,
        region.label,
        "a",
        true,
      ),
    ];
    return { els, readout: [region.readout] };
  },
});
