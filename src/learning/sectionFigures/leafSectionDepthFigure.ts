import { A, C, L, R, S, lead, mk } from "./biologyFigures060Kit";
import type { El, Tone } from "./figureKit";

const surfaces: { y: number; height: number; tone: Tone }[] = [
  { y: 63, height: 9, tone: "warn" },
  { y: 72, height: 24, tone: "b" },
  { y: 96, height: 49, tone: "c" },
  { y: 145, height: 81, tone: "c" },
  { y: 226, height: 20, tone: "b" },
];

const explanations = [
  "En dıştaki ince kütikulanın altında üst epidermis vardır. Alt epidermis, karşı yüzeyi örter.",
  "Uzun palizat hücreleri sık dizilir. Sünger hücreleri arasındaki boşluklar daha geniştir. İki bölge mezofili oluşturur.",
  "Bir yaprak damarında ksilem ve floem ayrı iletim yollarıdır. Bu tipik kesitte ksilem üst yüze, floem alt yüze yakındır.",
  "Alt yüzeydeki stoma sünger dokunun hava boşluklarına açılır. Uygun fark varsa CO₂ bu yoldan mezofil hücrelerinin yüzeyine ulaşabilir.",
] as const;

export const leafSectionDepthFigure = mk({
  alt: "Perspektif yaprak kesitinin ön yüzünde üst kütikula ve epidermis, uzun palizat hücreleri, hava boşluklu sünger dokusu ve alt epidermis vardır. Damar mezofilin içindedir. Stoma alt yüzeydeki aralıktan hava boşluğuna açılır.",
  caption: "Üç boyutlu görünüm, yüzeylerin ve iç tabakaların birbirine bağlandığı yeri gösterir. Model ölçekli değildir.",
  h: 302,
  steps: ["Üst ve alt yüzey", "Mezofil hücreleri", "Damarın iki yolu", "Stomadan gelen hava"],
  draw: (_value, step) => {
    const els: El[] = [
      S([[40, 63], [67, 33], [279, 33], [252, 63]], { tone: "warn", fill: "warn", bold: step === 0 }),
      L(48, 56, 254, 56, { tone: "warn", thin: true }),
    ];
    for (const { y, height, tone } of surfaces) {
      els.push(S([[252, y], [279, y - 30], [279, y + height - 30], [252, y + height]], {
        tone, fill: tone, bold: step === 0 && (tone === "b" || tone === "warn"),
      }));
    }
    els.push(R(40, 63, 252, 72, { tone: "warn", fill: "warn", bold: step === 0 }));
    for (let x = 40; x < 252; x += 24) {
      els.push(R(x, 72, Math.min(x + 24, 252), 96, { tone: "b", bold: step === 0 }));
      if (x !== 112) els.push(R(x, 226, Math.min(x + 24, 252), 246, { tone: "b", bold: step === 0 }));
      els.push(R(x + 2, 99, Math.min(x + 20, 251), 143, { tone: "c", fill: step === 1 ? "c" : undefined }));
    }
    for (const [x, y] of [[61, 163], [98, 174], [131, 157], [228, 173], [69, 197], [101, 215], [137, 211], [228, 212]]) {
      els.push(S([[x - 13, y], [x - 4, y - 12], [x + 10, y - 7], [x + 13, y + 8], [x - 2, y + 11]], { tone: "c", fill: step === 1 ? "c" : undefined }));
    }
    els.push(
      C(182, 184, 27, { tone: "ink", bold: step === 2 }),
      C(174, 175, 7, { tone: "a", fill: "a" }),
      C(190, 175, 7, { tone: "a", fill: "a" }),
      C(174, 195, 5, { tone: "b", fill: "b" }),
      C(190, 195, 5, { tone: "b", fill: "b" }),
      C(115, 235, 6, { tone: "warn", fill: "warn" }),
      C(133, 235, 6, { tone: "warn", fill: "warn" }),
    );
    if (step === 0) {
      els.push(
        ...lead(246, 62, 330, 52, "kütikula", "warn", true),
        ...lead(245, 84, 330, 89, "üst epidermis", "b", true),
        ...lead(246, 236, 330, 239, "alt epidermis", "b", true),
      );
    } else if (step === 1) {
      els.push(...lead(244, 119, 330, 123, "palizat", "c", true), ...lead(231, 210, 330, 214, "sünger doku", "c", true));
    } else if (step === 2) {
      els.push(...lead(190, 175, 330, 158, "ksilem", "a", true), ...lead(190, 195, 330, 205, "floem", "b", true));
    } else {
      els.push(
        A(124, 275, 124, 244, "a", { bold: true }),
        A(124, 227, 124, 183, "a", { bold: true }),
        ...lead(123, 233, 329, 254, "stoma", "warn", true),
        ...lead(124, 183, 329, 143, "hava boşluğu", "a", true),
      );
    }
    return { els, readout: [explanations[step]] };
  },
});
