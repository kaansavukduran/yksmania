import { routeBearingExample, triangleRoute } from "../triangleBearing";
import { A, C, L, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

export const triangleBearingFigure = mk({
  h: 342,
  caption: "Yön açıları kuzeyden başlayıp saat yönünde ölçülür. B’den C’ye gidişi değiştir. Önce B’de geri bakan yolu, sonra C’den A’ya dönen yolu izle.",
  alt: "Üst sırada A ve B. A’dan B’ye yol doğuya gider. C alttadır. AB ve BC aynı uzunluktadır. Soldan sağa doğu, yukarı kuzeydir. Oklar seçilen adımdaki yolun yönünü gösterir.",
  steps: ["Gidiş yönleri", "B’deki iç açı", "C’den dönüş"],
  param: { label: "B’den C’ye yön açısı", min: 210, max: 250, step: 10, init: routeBearingExample, unit: "°", plain: true },
  draw: (bearing, step) => {
    const { c, atB, atA, returned, westOfNorth } = triangleRoute(bearing);
    const ax = 99, bx = 319, y = 80;
    const cx = ax + 220 * c[0], cy = y - 220 * c[1];
    const els: El[] = [
      A(448, 119, 448, 61, "ink", { bold: true }),
      T(448, 40, "Kuzey", "c", { bold: true }),
      L(cx, cy, ax, y, { tone: "muted", dash: step < 2 }),
      C(ax, y, 4, { fill: "ink" }),
      C(bx, y, 4, { fill: "ink" }),
      C(cx, cy, 4, { fill: "ink" }),
      T(ax - 18, y - 19, "A", "c", { bold: true }),
      T(bx + 18, y - 19, "B", "c", { bold: true }),
      T(cx + 19, cy + 20, "C", "c", { bold: true }),
    ];
    if (step === 0) els.push(A(ax, y, bx, y, "a", { bold: true }), A(bx, y, cx, cy, "a", { bold: true }));
    else {
      els.push(A(bx, y, ax, y, "b", { bold: true }), A(bx, y, cx, cy, "a", { bold: true }));
    }
    if (step >= 2) els.push(A(cx, cy, ax, y, "warn", { bold: true }));
    const readout = [`Gidiş A → B 90°, B → C ${bearing}°. İki yol eşit uzunlukta.`];
    if (step >= 1) readout.push(`B → A 270°. İki B yönü arasındaki iç açı ${atB}°.`);
    if (step >= 2) readout.push(`A ve C iç açıları ${atA}°. C → A ${returned}°, kuzeyin ${westOfNorth}° batısı.`);
    return { els, readout };
  },
});
