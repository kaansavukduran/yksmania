import { A, C, L, S, T, B, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const fields = [
  { name: "Sol görme alanı", cortical: "Sağ görme korteksi", sceneX: 122, leftRetinaX: 168, rightRetinaX: 416, targetX: 398, detail: "Sol görme alanı iki gözün sağ yarı retinasına düşer. Sol gözün burun tarafındaki lifler çaprazlanır. Sağ gözün şakak tarafındaki lifler aynı tarafta kalır. İki yol sağ görme korteksine ulaşır." },
  { name: "Sağ görme alanı", cortical: "Sol görme korteksi", sceneX: 409, leftRetinaX: 120, rightRetinaX: 368, targetX: 133, detail: "Sağ görme alanı iki gözün sol yarı retinasına düşer. Sağ gözün burun tarafındaki lifler çaprazlanır. Sol gözün şakak tarafındaki lifler aynı tarafta kalır. İki yol sol görme korteksine ulaşır." },
] as const;

export const visualFieldsFigure = mk({
  caption: "Görme alanı, göz ve beyin yarısı ayrı konumlardır. Bir görme alanını seçip iki gözden gelen sinyalleri birlikte izle.",
  alt: "Üstte iki görme yarı alanı, ortada sol ve sağ göz, altta iki görme korteksi. Seçilen görme alanından gelen bilgi iki gözde karşı yarı retinaya düşer. Burun tarafındaki lif orta çizgide çaprazlanır, şakak tarafındaki lif kendi yanında kalır.",
  h: 343,
  steps: fields.map(({ name }) => name),
  draw: (_value, step) => {
    const f = fields[step];
    const tone = step === 0 ? "a" : "b";
    const sameEyeX = step === 0 ? 392 : 144;
    const crossedEyeX = step === 0 ? 144 : 392;
    const els: El[] = [
      ...B(122, 35, "Sol görme alanı", { tone: step === 0 ? tone : "muted", fill: step === 0 ? tone : undefined, bold: step === 0 }),
      ...B(409, 35, "Sağ görme alanı", { tone: step === 1 ? tone : "muted", fill: step === 1 ? tone : undefined, bold: step === 1 }),
      C(144, 139, 41, { tone: "muted" }), C(392, 139, 41, { tone: "muted" }),
      L(144, 102, 144, 174, { tone: "muted", dash: true }), L(392, 102, 392, 174, { tone: "muted", dash: true }),
      T(63, 138, "Sol göz", "c", { bold: true }), T(470, 138, "Sağ göz", "c", { bold: true }),
      T(263, 182, "Burun", "c", { tone: "muted" }),
      ...B(133, 316, "Sol görme korteksi", { tone: step === 1 ? tone : "muted", fill: step === 1 ? tone : undefined }),
      ...B(398, 316, "Sağ görme korteksi", { tone: step === 0 ? tone : "muted", fill: step === 0 ? tone : undefined }),
      A(f.sceneX, 57, f.leftRetinaX, 133, "warn", { thin: true }), A(f.sceneX, 57, f.rightRetinaX, 133, "warn", { thin: true }),
      C(f.leftRetinaX, 139, 6, { tone, fill: tone }), C(f.rightRetinaX, 139, 6, { tone, fill: tone }),
      S([[step === 0 ? f.leftRetinaX : f.rightRetinaX, 148], [crossedEyeX, 185], [266, 213], [f.targetX, 264], [f.targetX, 291]], { tone, open: true, dash: true, bold: true }),
      S([[step === 0 ? f.rightRetinaX : f.leftRetinaX, 148], [sameEyeX, 188], [f.targetX, 264], [f.targetX, 291]], { tone, open: true, bold: true }),
      C(266, 213, 8, { tone: "warn" }),
      T(266, 251, "Optik kiyazma", "c", { tone: "warn", bold: true }),
    ];
    return { els, readout: [f.detail, `${f.name} → ${f.cortical}. Kesik hat çaprazlanan burun tarafı lifidir.`] };
  },
});
