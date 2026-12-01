import { slitModes, slitScreenProfile, slitWidthLabels, slitWidths } from "../slitObservation";
import { A, L, P, R, T, mk } from "./biologyFigures060Kit";
import { poly, type El } from "./figureKit";

const screenCenter = 271;
const screenHalfWidth = 205;

export const slitObservationFigure = mk({
  h: 292,
  caption: "Işığın rengini ve ekran uzaklığını sabit tut. İdeal çift yarıkta iki dar açıklığın aralığını değiştir. Tek yarıkta bir açıklığın genişliğini değiştir.",
  alt: "Üstte bir ya da iki açıklığı olan maske, altında ekranda konuma göre bağıl parlaklık grafiği. Çift yarık deseni tekrar eden tepeler, tek yarık deseni geniş bir merkez ve daha küçük yan tepeler gösterir.",
  steps: [...slitModes],
  param: { label: "Yarık ölçüsü", min: 1, max: 3, step: 1, init: 2 },
  draw: (scale, step) => {
    const single = step === 1;
    const width = slitWidths[scale - 1] ?? slitWidths[1];
    const shape = slitWidthLabels[scale - 1] ?? slitWidthLabels[1];
    const { profile } = slitScreenProfile(width, single);
    const left = screenCenter - 32 * width;
    const right = screenCenter + 32 * width;
    const bars = single
      ? [[150, screenCenter - 15 * width], [screenCenter + 15 * width, 392]]
      : [[150, left - 5], [left + 5, right - 5], [right + 5, 392]];
    const els: El[] = [
      T(screenCenter, 25, single ? "Tek açıklığın genişliği" : "İki açıklığın merkez aralığı", "c", { bold: true }),
      ...bars.map(([a, b]) => R(a, 47, b, 65, { tone: "ink", fill: "muted" })),
      A(65, 232, 489, 232),
      A(65, 232, 65, 114),
      T(70, 100, "Bağıl parlaklık", "e", { bold: true }),
      T(screenCenter, 270, "Ekrandaki konum", "c", { bold: true }),
      L(screenCenter, 118, screenCenter, 232, { tone: "muted", dash: true }),
      poly(profile.filter((_, i) => i % 5 === 0).map(({ yMm, intensity }) =>
        P(screenCenter + yMm * screenHalfWidth / 15, 232 - intensity * 103),
      ), { tone: "a", open: true, bold: true }),
    ];
    const feature = single ? "Merkezdeki aydınlık bölüm" : "Komşu aydınlık saçakların aralığı";
    const relation = scale === 1 ? "orta ayara göre daha geniş" : scale === 3 ? "orta ayara göre daha dar" : "orta ayarda";
    return { els, readout: [`${single ? "Açıklık" : "Merkez aralığı"}: ${shape}.`, `${feature} ${relation}.`] };
  },
});
