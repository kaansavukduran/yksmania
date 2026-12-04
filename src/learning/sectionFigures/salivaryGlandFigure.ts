import { A, C, S, lead, mk } from "./biologyFigures060Kit";
import type { Tone } from "./figureKit";

const glands = [
  {
    label: "Kulak altı",
    tone: "a",
    front: [122, 182],
    side: [252, 182],
    size: 15,
  },
  {
    label: "Dil altı",
    tone: "b",
    front: [164, 232],
    side: [151, 251],
    size: 8,
  },
  {
    label: "Çene altı",
    tone: "c",
    front: [147, 269],
    side: [192, 282],
    size: 12,
  },
] as const satisfies readonly {
  label: string;
  tone: Tone;
  front: [number, number];
  side: [number, number];
  size: number;
}[];

export const salivaryGlandFigure = mk({
  caption:
    "Önden görünüş üç çifti, yandan görünüş tek taraftaki bezleri ve ağza doğru salgı yollarını gösterir. Şemada küçük kanallar birer okla özetlenir.",
  alt: "Kulak altı bezleri kulağın ön-alt yanında, dil altı bezleri ağız tabanında, çene altı bezleri alt çenenin altında yer alır. Üç çift sağa ve sola dağılır. Yandan görünümde üç bölgeden ağıza yönelen oklar vardır.",
  h: 350,
  steps: ["Önden: üç çift", "Yandan: ağza açılan yollar"],
  draw: (_value, step) => {
    const front = step === 0;
    const center = 192;
    const els = front
      ? [
          S(
            [
              [119, 126],
              [133, 85],
              [168, 67],
              [214, 67],
              [249, 85],
              [264, 126],
              [264, 190],
              [249, 248],
              [218, 284],
              [169, 284],
              [138, 248],
              [120, 192],
            ],
            { tone: "muted", fill: "muted" },
          ),
          S(
            [
              [120, 142],
              [107, 143],
              [105, 156],
              [110, 171],
              [120, 174],
            ],
            { tone: "muted", open: true },
          ),
          S(
            [
              [264, 142],
              [277, 143],
              [279, 156],
              [274, 171],
              [264, 174],
            ],
            { tone: "muted", open: true },
          ),
          S(
            [
              [154, 215],
              [170, 208],
              [192, 208],
              [214, 208],
              [230, 215],
              [211, 225],
              [192, 229],
              [168, 225],
            ],
            { tone: "muted" },
          ),
        ]
      : [
          S(
            [
              [295, 334],
              [280, 280],
              [286, 228],
              [304, 184],
              [307, 135],
              [282, 103],
              [241, 76],
              [184, 76],
              [146, 97],
              [125, 131],
              [120, 152],
              [101, 180],
              [120, 189],
              [117, 206],
              [125, 217],
              [129, 239],
              [148, 258],
              [160, 270],
              [165, 330],
            ],
            { tone: "muted", fill: "muted" },
          ),
          S(
            [
              [137, 213],
              [162, 208],
              [191, 212],
              [211, 224],
              [201, 242],
              [168, 243],
              [144, 230],
            ],
            { tone: "muted" },
          ),
          S(
            [
              [255, 177],
              [248, 166],
              [250, 152],
              [261, 146],
              [268, 153],
              [266, 166],
              [259, 177],
            ],
            { tone: "muted", open: true },
          ),
          A(235, 188, 179, 219, "a"),
          A(155, 242, 168, 230, "b"),
          A(181, 275, 174, 240, "c"),
        ];
    glands.forEach(({ label, tone, front: frontPoint, side, size }, index) => {
      const [x, y] = front ? frontPoint : side;
      const right = front ? 2 * center - x : x;
      els.push(C(x, y, size, { tone, fill: tone, bold: true }));
      if (front) els.push(C(right, y, size, { tone, fill: tone, bold: true }));
      els.push(...lead(right, y, 321, 165 + index * 64, label, tone, true));
    });
    return {
      els,
      readout: [
        front
          ? "Her renkte iki bez var. Kulak altı bezleri yanakta, dil altı bezleri ağız tabanında, çene altı bezleri daha aşağıda yer alır."
          : "Kulak altı bezi yanağın iç yüzüne açılır. Çene altı kanalı ve dil altı bezinin küçük kanalları tükürüğü ağız tabanına verir.",
      ],
    };
  },
});

export const hepatopancreaticJunctionFigure = mk({
  caption:
    "Önden şema, bireyin sağı çizimin solunda. Seçili yol kalınlaşır. Bu örnekte iki kanal duodenum duvarından ortak açılır.",
  alt: "Üstte karaciğer ve onun altında kese. Koledok aşağı iner. Alttaki pankreasın içinden gelen Wirsung, koledokla duodenumun iç kenarında buluşur. Kanal birleşimleri kişiden kişiye değişebilir.",
  h: 396,
  steps: ["Safra yolu", "Pankreas yolu"],
  draw: (_value, step) => {
    const bile = step === 0;
    const bileTone = bile ? "c" : "muted";
    const pancreaticTone = bile ? "muted" : "a";
    return {
      els: [
        S(
          [
            [102, 67],
            [151, 51],
            [233, 63],
            [276, 102],
            [250, 132],
            [207, 147],
            [140, 163],
            [104, 150],
            [88, 111],
          ],
          { tone: "warn", fill: "warn" },
        ),
        S(
          [
            [128, 151],
            [109, 171],
            [113, 192],
            [137, 198],
            [157, 179],
            [152, 161],
          ],
          { tone: bileTone, fill: bileTone },
        ),
        S(
          [
            [222, 225],
            [188, 223],
            [174, 259],
            [178, 295],
            [201, 330],
            [246, 339],
            [272, 326],
          ],
          { tone: "b", open: true, bold: true },
        ),
        S(
          [
            [239, 241],
            [286, 220],
            [328, 214],
            [391, 191],
            [419, 207],
            [404, 233],
            [356, 258],
            [296, 281],
            [241, 285],
            [218, 269],
          ],
          { tone: "warn", fill: "warn" },
        ),
        S(
          [
            [141, 176],
            [163, 165],
            [184, 157],
            [192, 140],
          ],
          { tone: bileTone, open: true, bold: bile },
        ),
        S(
          [
            [190, 128],
            [187, 160],
            [189, 196],
            [201, 228],
            [217, 266],
          ],
          { tone: bileTone, open: true, bold: bile },
        ),
        S(
          [
            [390, 222],
            [337, 244],
            [278, 252],
            [240, 259],
            [217, 266],
          ],
          { tone: pancreaticTone, open: true, bold: !bile },
        ),
        A(218, 267, 198, 274, bile ? bileTone : pancreaticTone, { bold: true }),
        ...lead(233, 85, 280, 55, "Karaciğer", "warn", true),
        ...lead(144, 178, 162, 198, "Safra kesesi", bileTone, true, "w"),
        ...lead(188, 197, 132, 222, "Koledok", bileTone, true),
        ...lead(323, 240, 326, 157, "Pankreas", "warn", true),
        ...lead(324, 247, 325, 302, "Wirsung", pancreaticTone, true),
        ...lead(224, 329, 254, 376, "Onikiparmak bağırsağı", "b", true),
        ...(!bile
          ? lead(198, 274, 195, 318, "Vater kabarcığı", "a", true)
          : []),
      ],
      readout: [
        bile
          ? "Safra karaciğerden gelir. Kesenin boşalttığı safra da koledok yoluyla duodenuma ulaşır."
          : "Pankreas sıvısı Wirsung kanalını izler. Bu çizimde ortak kanalın duodenum iç yüzündeki açılma bölgesi Vater kabarcığıdır.",
      ],
    };
  },
});
