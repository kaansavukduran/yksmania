import { A, C, L, R, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const stages = [
  { title: "Mukus ve siller", detail: "Bowman bezinin salgısı epitel yüzeyine ulaşır. Mukusta çözünen koku molekülleri, reseptör nöronun sillerindeki alıcılarla etkileşir." },
  { title: "Kalburlu kemik", detail: "Reseptör nöronun aksonu epitelden çıkar. Akson demetleri kalburlu kemikteki küçük deliklerden geçer." },
  { title: "Koku soğancığı", detail: "Aksonlar koku soğancığına ulaşır ve oradaki nöronlarla sinaps yapar. Şemada sinapsın bulunduğu bölge üstteki işaretle gösterilir." },
] as const;

export const olfactoryPlateFigure = mk({
  caption: "Burun boşluğunun üstündeki koku alanının şematik kesiti. Bir koku sinyalini epitel yüzeyinden koku soğancığına kadar izle.",
  alt: "Altta mukus, ortada koku epiteli ve üzerindeki bağ doku. Bir Bowman bezi salgısını ince bir kanalla mukusa verir. Reseptör silleri aşağıda, aksonu yukarıda. Akson kalburlu kemikteki bir açıklıktan koku soğancığına ulaşır.",
  h: 329,
  steps: stages.map(stage => stage.title),
  draw: (_value, step) => {
    const els: El[] = [
      R(53, 254, 324, 290, { tone: "c", fill: "c" }),
      R(53, 171, 324, 254, { tone: "muted", fill: "muted" }),
      R(53, 112, 324, 171, { tone: "muted", dash: true, thin: true }),
      R(53, 93, 216, 108, { tone: "muted", fill: "muted" }),
      R(235, 93, 324, 108, { tone: "muted", fill: "muted" }),
      S([[166, 56], [171, 37], [223, 26], [278, 37], [283, 54], [248, 70], [190, 68]], { tone: "b", fill: "b" }),
      S([[224, 250], [212, 204], [226, 183], [240, 204], [228, 251]], { tone: "a", fill: "a", bold: step === 0 }),
      S([[226, 186], [226, 113], [226, 94], [224, 67], [224, 53]], { tone: "a", open: true, bold: step > 0 }),
      C(224, 52, 6, { tone: "warn", fill: "warn", bold: step === 2 }),
      S([[134, 145], [153, 140], [166, 151], [162, 168], [142, 166]], { tone: "c", fill: "c", bold: step === 0 }),
      A(151, 164, 151, 271, "c", { thin: true }),
      T(85, 308, "Burun boşluğu", "e", { tone: "muted" }),
    ];
    for (const dx of [-15, -5, 5, 15]) els.push(L(226 + dx * 0.25, 249, 226 + dx, 275, { tone: "a", thin: true }));
    for (const x of [179, 197, 273]) els.push(C(x, 275, 3, { tone: "warn", fill: "warn" }));
    els.push(...lead(270, 51, 348, 48, "Koku soğancığı", step === 2 ? "a" : "ink", step === 2));
    els.push(...lead(312, 101, 348, 101, "Kalburlu kemik", step === 1 ? "a" : "ink", step === 1));
    els.push(...lead(133, 153, 20, 122, "Bowman bezi", step === 0 ? "c" : "ink", step === 0, "e"));
    els.push(...lead(237, 212, 349, 211, "Reseptör nöron", "a"));
    els.push(...lead(313, 275, 349, 276, "Mukus", "c", step === 0));
    return { els, readout: [stages[step].detail] };
  },
});
