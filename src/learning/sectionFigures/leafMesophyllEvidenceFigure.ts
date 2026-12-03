import { A, C, L, R, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const steps = [
  { label: "Mezofil sınırı", text: "Üst ve alt epidermis yaprağın yüzeylerini örter. İkisinin arasındaki palizat ve sünger parankiması bu kesitte mezofili oluşturur." },
  { label: "Kloroplastlar", text: "Üste yakın uzun palizat hücreleri ve daha aralıklı sünger hücreleri kloroplast taşır. Bu şemadaki kloroplast noktaları hücre başına sayım verisi değildir." },
  { label: "Havanın yolu", text: "Ok, alt epidermisteki stomadan mezofilin hücreler arası boşluklarına uzanır. Buradan CO₂ fotosentez yapan hücrelerin yüzeyine ulaşabilir." },
] as const;

const spongyCells = [[43, 160], [85, 184], [128, 157], [172, 184], [219, 157], [261, 188], [221, 218], [123, 224], [51, 222]];

export const leafMesophyllEvidenceFigure = mk({
  caption: "Aynı yaprak kesitinde mezofilin sınırını, kloroplastları ve stomadan gelen havanın yolunu sırayla incele.",
  alt: "Üst epidermisin altında uzun palizat hücreleri vardır. Daha aşağıda, sünger hücrelerinin arasında geniş boşluklar görülür. Alt epidermisteki stoma bu boşluklara açılır.",
  h: 308,
  steps: steps.map(({ label }) => label),
  draw: (_value, step) => {
    const showBoundary = step === 0;
    const showChloroplasts = step === 1;
    const showAir = step === 2;
    const epidermis = { tone: "b", fill: showBoundary ? "b" : undefined } as const;
    const cell = { tone: "c", fill: showChloroplasts ? "c" : undefined } as const;
    const els: El[] = [];
    for (let x = 18; x < 288; x += 30) {
      els.push(R(x, 32, x + 30, 56, epidermis));
      if (x !== 168) els.push(R(x, 250, x + 30, 273, epidermis));
    }
    for (let x = 21; x < 280; x += 30) {
      els.push(R(x, 64, x + 24, 127, cell));
      if (showChloroplasts) {
        for (const [dx, y] of [[6, 78], [17, 95], [8, 113]]) els.push(C(x + dx, y, 4, { tone: "a", fill: "a" }));
      }
    }
    for (const [x, y] of spongyCells) {
      els.push(S([[x - 16, y], [x - 5, y - 15], [x + 14, y - 9], [x + 15, y + 10], [x - 4, y + 14]], cell));
      if (showChloroplasts) els.push(C(x + 3, y - 4, 4, { tone: "a", fill: "a" }), C(x - 7, y + 5, 3, { tone: "a", fill: "a" }));
    }
    els.push(
      S([[168, 251], [180, 246], [179, 267], [168, 272]], { tone: "warn", fill: "warn" }),
      S([[198, 251], [186, 246], [187, 267], [198, 272]], { tone: "warn", fill: "warn" }),
      ...lead(286, 44, 358, 36, "Üst epidermis", "ink", showBoundary),
      ...lead(280, 95, 358, 88, "Palizat", "ink", showChloroplasts),
      ...lead(273, 184, 358, 189, "Sünger doku", "ink", showChloroplasts),
      ...lead(284, 263, 358, 250, "Alt epidermis", "ink", showBoundary),
      ...lead(184, 267, 358, 288, "Stoma", "warn", showAir),
    );
    if (showBoundary) {
      els.push(L(306, 60, 306, 245, { tone: "b", bold: true }), L(299, 60, 306, 60, { tone: "b" }), L(299, 245, 306, 245, { tone: "b" }), T(355, 139, "Mezofil", "e", { tone: "b", bold: true }));
    }
    if (showAir) {
      els.push(A(184, 301, 184, 213, "a", { bold: true }), A(182, 213, 149, 204, "a"), A(188, 211, 209, 198, "a"));
    }
    return { els, readout: [steps[step].text] };
  },
});
