import type { El } from "./figureKit";
import { A, C, L, R, S, T, mk } from "./biologyFigures060Kit";

const tubules = [
  { label: "Proksimal tüp", title: "Süzüntünün ilk tüpü", detail: ["Süzülen su ve çözünmüş maddelerin önemli bölümü burada geri emilir. Mikrovilluslar emilim yüzeyini artırır."], points: [[151, 151], [166, 126], [181, 173], [204, 133], [218, 192]], labelAt: [147, 95] },
  { label: "İnen kol", title: "İnen ince kol", detail: ["Suya geçirgendir. Medulla çevresi daha yoğun olduğunda su tüpten dışarı geçebilir."], points: [[218, 192], [223, 333], [257, 378]], labelAt: [123, 328] },
  { label: "Çıkan kol", title: "Çıkan ince ve kalın kol", detail: ["Çıkan kolda su geçirgenliği düşüktür. Tuz geri alınır ve tüp sıvısı seyrelebilir."], points: [[257, 378], [292, 331], [297, 183], [318, 154]], labelAt: [356, 321] },
  { label: "Erken distal", title: "Distal tüpün ilk bölümü", detail: ["Tuz geri emilirken su geçirgenliği düşüktür. Tüp sıvısının seyrelmesine katkı verir."], points: [[318, 154], [336, 186], [354, 143]], labelAt: [332, 96] },
  { label: "Geç distal", title: "Distal tüpün son bölümü", detail: ["Aldosteron sodyum geri emilimini ve potasyum salgılanmasını destekleyebilir. Su geçirgenliği ve asit-baz düzeni hücreye ve hormona göre değişir."], points: [[354, 143], [378, 163], [420, 171]], labelAt: [423, 50] },
] satisfies Array<{ label: string; title: string; detail: string[]; points: [number, number][]; labelAt: [number, number] }>;

const tubulePath = tubules.flatMap(({ points }, index) => index === 0 ? points : points.slice(1));

export const nephronOutlineFigure = mk({
  caption: "Nefronun başlangıcından toplama kanalına kadar ilerle. Korteks ve medulla sınırı kesik çizgiyle gösterilir.",
  alt: "Üstte kortekste Bowman kapsülü, proksimal ve distal tüpler. Henle kulpu aşağıdaki medullaya inip geri çıkar. Sağdaki toplama kanalı medullaya doğru uzanır.",
  h: 477,
  steps: ["Bowman kapsülü", "Nefron tüpü", "Toplama kanalı"],
  draw: (_value, step) => {
    const els: El[] = [
      R(14, 24, 518, 235, { tone: "muted", fill: "muted" }),
      L(20, 235, 515, 235, { tone: "ink", dash: true, thin: true }),
      T(54, 59, "Korteks", "e", { bold: true }),
      T(54, 268, "Medulla", "e", { bold: true }),
      C(115, 149, 42, { tone: step === 0 ? "warn" : "muted", fill: step === 0 ? "warn" : undefined, bold: true }),
      C(115, 149, 23, { tone: "warn", thin: true }),
      S(tubulePath, {
        open: true, tone: step === 1 ? "a" : "muted", bold: true,
      }),
      A(420, 97, 420, 378, step === 2 ? "c" : "muted", { bold: true }),
      T(115, 208, "Bowman", "c", { bold: step === 0 }),
      T(207, 92, "Proksimal", "c", { bold: step === 1 }),
      T(331, 102, "Distal", "c", { bold: step === 1 }),
      T(254, 414, "Henle kulpu", "c", { bold: step === 1 }),
      T(415, 439, "Toplama kanalı", "c", { bold: step === 2 }),
    ];
    const descriptions = [
      "Glomerulus ve Bowman kapsülü kortekste bulunur. Bu ikisi böbrek cisimciğini oluşturur. Süzüntü Bowman aralığına geçer.",
      "Süzüntü proksimal tüpten Henle kulpuna ve distal tüpe ilerler. Henle kulpu medullaya inip kortekse döner.",
      "Distal tüpten çıkan sıvı toplama sistemine katılır. Bir toplama kanalına farklı nefronlardan sıvı gelebilir.",
    ];
    return { els, readout: [descriptions[step]] };
  },
});

export const nephronTubuleFigure = mk({
  caption: "Beş tüp bölgesinden birinin adını seç. Seçtiğin bölüm çizgide vurgulanır ve burada taşınan maddeler açıklanır.",
  alt: "Solda Bowman kapsülü ve proksimal tüp. Ortada Henle kulpu medullaya inip geri döner. Sağda distal tüpün ilk ve son parçaları ile toplama kanalı görülür. Beş seçimle ilgili tüp parçası vurgulanır.",
  h: 449,
  picks: tubules,
  draw: (_value, _step, pick) => {
    const els: El[] = [
      R(14, 24, 518, 235, { tone: "muted", fill: "muted" }),
      L(20, 235, 515, 235, { tone: "ink", dash: true, thin: true }),
      T(54, 59, "Korteks", "e", { bold: true }),
      T(54, 268, "Medulla", "e", { bold: true }),
      C(115, 149, 42, { tone: "muted" }),
      A(420, 97, 420, 378, "muted", { bold: true }),
      T(420, 408, "Toplama kanalı", "c"),
    ];
    for (const [index, segment] of tubules.entries()) {
      els.push(S(segment.points, { open: true, tone: index === pick ? "a" : "muted", bold: true }));
    }
    for (const [index, { label, labelAt: [x, y] }] of tubules.entries()) {
      const selected = index === pick;
      els.push(T(x, y, label, "c", { pick: index, tone: selected ? "a" : "ink", bold: selected }));
    }
    return { els };
  },
});

export const glomerulusPathsFigure = mk({
  caption: "Glomerulusun damar yolunu ve Bowman aralığındaki süzüntü yolunu ayrı izle.",
  alt: "Solda getirici damar glomerulusa giriyor, götürücü damar glomerulustan çıkıyor. Glomerulus Bowman kapsülüyle çevrili. Süzüntü kapsülün boşluğundan sağdaki proksimal tüpe ilerliyor.",
  h: 421,
  steps: ["Kan akışı", "Süzüntü akışı"],
  draw: (_value, step) => {
    const bloodTone = step === 0 ? "warn" : "muted";
    const fluidTone = step === 1 ? "c" : "muted";
    const els: El[] = [
      S([[157, 153], [144, 115], [207, 80], [301, 92], [342, 162], [382, 181], [429, 183], [429, 232], [380, 233], [338, 244], [300, 294], [203, 307], [155, 278], [158, 243]], {
        open: true, tone: fluidTone, bold: true,
      }),
      S([[177, 151], [218, 137], [222, 195], [258, 177], [244, 132], [290, 128], [308, 174], [275, 212], [294, 246], [243, 264], [211, 223], [173, 242]], {
        open: true, tone: bloodTone, bold: true,
      }),
      A(46, 147, 171, 151, bloodTone, { bold: true }),
      A(172, 242, 52, 247, bloodTone, { bold: true }),
      A(323, 212, 454, 208, fluidTone, { dash: true, bold: true }),
      T(93, 106, "Getirici", "c", { bold: true }),
      T(91, 283, "Götürücü", "c", { bold: true }),
      T(270, 61, "Bowman kapsülü", "c", { bold: true }),
      T(243, 344, "Glomerulus", "c", { bold: true }),
      T(414, 276, "Proksimal tüp", "c", { bold: true }),
    ];
    if (step === 1) els.push(T(425, 153, "Süzüntü", "c", { tone: "c", bold: true }));
    return {
      els,
      readout: [step === 0
        ? "Kan getirici arteriyolden glomerulus kılcallarına girer. Götürücü arteriyol kanı kılcallardan çıkarır."
        : "Sıvı ve geçebilen küçük maddeler kılcallardan Bowman aralığına süzülür. Süzüntü proksimal tüpe ilerler. Kan hücreleri olağan koşullarda damar yolunda kalır."],
    };
  },
});
