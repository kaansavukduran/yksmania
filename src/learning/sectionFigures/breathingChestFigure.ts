import type { El } from "./figureKit";
import { A, L, PL, S, T, mk } from "./biologyFigures060Kit";

const phases = [
  {
    label: "Soluk alma",
    wide: true,
    inward: true,
    text: "Kaburgalar yukarı ve dışa, diyafram aşağı hareket eder. Göğüs hacmi artarken alveol basıncı dış havanın basıncının altına iner ve hava içeri girer.",
  },
  {
    label: "Soluk alma sonu",
    wide: true,
    inward: null,
    text: "Göğüs hacmi geniş kalır. Alveol ve dış hava basınçları eşitlendiğinde hava akışı kısa süre durur.",
  },
  {
    label: "Sakin soluk verme",
    wide: false,
    inward: false,
    text: "Kaslar gevşer, kaburgalar aşağı ve içe döner, diyafram kubbeleşir. Akciğerin elastik geri çekilmesiyle alveol basıncı dış havanın basıncını aşar ve hava çıkar.",
  },
];

export const breathingChestFigure = mk({
  caption: "Kaburga, diyafram, göğüs hacmi ve hava yönünü birlikte gösteren nitel model. Hareket ve uzaklıklar yaklaşık çizildi.",
  alt: "İki akciğerin etrafında kaburgalar, altında diyafram çizilir. Soluk almada kaburga ve diyafram göğsü genişletir; soluk sonunda hava oku kalkar. Soluk vermede göğüs daralır ve hava oku döner.",
  h: 448,
  steps: phases.map(({ label }) => label),
  draw: (_value, step) => {
    const phase = phases[step];
    const x = phase.wide ? 0 : 29;
    const y = phase.wide ? 0 : 28;
    const els: El[] = [
      PL([[266, 75], [266, 151], [216, 182]], { tone: "b", open: true, bold: true }),
      L(266, 151, 315, 182, { tone: "b", bold: true }),
      S([[238, 159], [215, 145], [168 + x, 162], [132 + x, 223], [127 + x, 299 - y], [187, 311 - y], [230, 278 - y]], { tone: "b", fill: "b" }),
      S([[294, 159], [317, 145], [364 - x, 162], [400 - x, 223], [405 - x, 299 - y], [345, 311 - y], [302, 278 - y]], { tone: "b", fill: "b" }),
      S([[105 + x, 333 - y], [175, 321 - y], [266, 313 - y], [357, 321 - y], [427 - x, 333 - y]], { tone: "warn", open: true, bold: true }),
      T(121, 103, "Kaburgalar", "c", { tone: "muted", bold: true }),
      T(266, 383, "Diyafram", "c", { tone: "warn", bold: true }),
      T(266, 426, phase.wide ? "Göğüs geniş" : "Göğüs daralır", "c", { bold: true }),
    ];
    for (const offset of [0, 42, 84]) {
      els.push(S([[114 + x, 151 + offset], [97 + x, 177 + offset], [121 + x, 196 + offset]], { tone: "muted", open: true, bold: true }));
      els.push(S([[418 - x, 151 + offset], [435 - x, 177 + offset], [411 - x, 196 + offset]], { tone: "muted", open: true, bold: true }));
    }
    if (phase.inward === null) {
      els.push(T(266, 37, "Akış durur", "c", { tone: "a", bold: true }));
    } else {
      const from = phase.inward ? 54 : 105;
      const to = phase.inward ? 105 : 54;
      els.push(A(266, from, 266, to, "a", { bold: true }));
      els.push(T(298, 38, phase.inward ? "Hava içeri" : "Hava dışarı", "e", { tone: "a", bold: true }));
    }
    return { els, readout: [phase.text] };
  },
});
