import { brassicaForms, insectSelectionRounds } from "../selectionObservations";
import { C, L, PL, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El, Tone } from "./figureKit";

export const insectSelectionFigure = mk({
  caption: "Varsayımsal seçilim modeli. Eşkenar dörtgen dirençli, yuvarlak duyarlı bireyi gösterir. Kesikli yuvarlak, canlı sayımına katılmayan bireydir.",
  alt: "Üç adımda ilk on birey, hayatta kalan dört birey ve yeni kuşaktaki sekiz birey karşılaştırılır. Canlı dirençli payı önce onda iki, sonra dörtte iki, yeni kuşakta sekizde dörttür.",
  h: 205,
  steps: insectSelectionRounds.map(round => round.title),
  draw: (_value, step) => {
    const round = insectSelectionRounds[step];
    const alive = round.resistant + round.susceptible;
    const els: El[] = [];
    for (let index = 0; index < alive + round.missing; index++) {
      const x = 66 + (index % 5) * 100;
      const y = index < 5 ? 65 : 116;
      if (index < round.resistant) {
        els.push(PL([[x, y - 16], [x + 15, y], [x, y + 16], [x - 15, y]], { tone: "b", fill: "b", bold: true }));
      } else {
        els.push(C(x, y, 13, index < alive ? { tone: "warn", fill: "warn" } : { tone: "muted", dash: true }));
      }
    }
    const share = 100 * round.resistant / alive;
    els.push(T(266, 172, `Dirençli payı ${round.resistant}/${alive} = %${share}`, "c", { tone: "b", bold: true }));
    return { els, readout: [`Dirençli ${round.resistant}, duyarlı ${round.susceptible}, canlı toplam ${alive}.`] };
  },
});

function leaf(x: number, y: number, tx: number, ty: number, tone: Tone = "a") {
  const direction = Math.sign(tx - x);
  return S([[x, y], [x + direction * 23, y - 45], [tx, ty], [tx + direction * 12, ty + 32], [x + direction * 25, y - 9]], { tone, fill: tone });
}

function flowerHead(tone: Tone): El[] {
  return [
    C(143, 106, 34, { tone, fill: tone, bold: true }),
    C(116, 115, 22, { tone, fill: tone }),
    C(125, 90, 23, { tone, fill: tone }),
    C(155, 83, 22, { tone, fill: tone }),
    C(173, 112, 24, { tone, fill: tone }),
  ];
}

const organPositions = [
  { x: 151, y: 111, label: "Çiçek taslakları" },
  { x: 164, y: 176, label: "Kalın gövde" },
  { x: 163, y: 126, label: "Yan tomurcuk" },
  { x: 155, y: 94, label: "Uç tomurcuk" },
  { x: 169, y: 112, label: "Tomurcuklar" },
  { x: 188, y: 110, label: "Geniş yaprak" },
] as const;

export const brassicaSelectionFigure = mk({
  caption: "Bu şema altı Brassica oleracea biçiminin belirgin organını aynı toprak çizgisiyle karşılaştırır. Etiket çizgisi seçilen organa bağlanır.",
  alt: "Karnabaharda sık çiçek taslakları, alabaşta toprak üstü kalın gövde, Brüksel lahanasında yan tomurcuklar, baş lahanada uç tomurcuk, brokolide çiçek tomurcukları ve sap, karalahanada geniş yapraklar.",
  h: 294,
  steps: brassicaForms.map(form => form.name),
  draw: (_value, step) => {
    const form = brassicaForms[step];
    const organ = organPositions[step];
    const els: El[] = [
      L(36, 226, 245, 226, { tone: "muted", bold: true }),
      T(260, 226, "Toprak yüzeyi", "e", { tone: "muted" }),
      L(143, 181, 143, 226, { tone: "a", bold: true }),
      PL([[143, 226], [130, 247], [123, 275]], { open: true, tone: "warn" }),
      PL([[143, 226], [150, 254], [165, 267]], { open: true, tone: "warn" }),
    ];
    switch (step) {
      case 0:
        els.push(L(143, 185, 143, 115, { tone: "a", bold: true }), leaf(143, 169, 84, 130), leaf(143, 167, 201, 125), ...flowerHead("warn"));
        break;
      case 1:
        els.push(C(143, 181, 37, { tone: "b", fill: "b", bold: true }), leaf(129, 159, 90, 79), leaf(154, 155, 190, 72));
        break;
      case 2:
        els.push(L(143, 187, 143, 70, { tone: "a", bold: true }), leaf(142, 83, 105, 42), leaf(142, 83, 186, 41));
        for (const y of [104, 130, 156, 182]) {
          els.push(L(123, y, 162, y - 4, { tone: "a" }), C(123, y, 10, { tone: "b", fill: "b" }), C(163, y - 4, 10, { tone: "b", fill: "b" }));
        }
        break;
      case 3:
        els.push(C(143, 129, 48, { tone: "b", fill: "b", bold: true }), leaf(146, 149, 100, 86), leaf(143, 162, 182, 83), leaf(143, 171, 103, 114));
        break;
      case 4:
        els.push(PL([[128, 184], [131, 123], [155, 123], [159, 184]], { tone: "a", fill: "a", bold: true }), leaf(143, 185, 211, 154), ...flowerHead("b"));
        break;
      case 5:
        els.push(leaf(143, 179, 77, 80, "b"), leaf(145, 172, 131, 48, "b"), leaf(145, 166, 196, 78, "b"), leaf(151, 190, 215, 132, "b"));
        break;
    }
    els.push(...lead(organ.x, organ.y, 294, 95, organ.label, "ink", true));
    return { els, readout: [form.explanation] };
  },
});
