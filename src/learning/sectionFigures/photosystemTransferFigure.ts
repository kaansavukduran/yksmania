import { A, B, mk, T } from "./biologyFigures060Kit";
import type { Tone } from "./figureKit";

const phases = [
  { label: "Işığı soğur", explanation: "Yardımcı pigment bir foton soğurur ve uyarılır." },
  { label: "Enerjiyi merkeze aktar", explanation: "Uyarılma enerjisi komşu pigmentler üzerinden tepkime merkezine aktarılır." },
  { label: "Elektronun alıcısını izle", explanation: "Merkezdeki uyarılmış klorofil bir elektronu ilk alıcıya verir." },
] as const;

export const pigmentTransferFigure = mk({
  caption: "Temsilî şemada ışığın soğurulmasından ilk elektron aktarımına kadar üç adımdan geç. Her ok neyin aktarıldığını kendi etiketiyle gösterir.",
  alt: "Üstte foton, sonra yardımcı pigment ve tepkime merkezi, en altta ilk elektron alıcısı. Oklar sırasıyla ışığın soğurulmasını, enerjinin merkeze ve elektronun ilk alıcıya aktarımını gösterir.",
  steps: phases.map(({ label }) => label),
  h: 368,
  draw: (_value, step) => {
    const tone = (index: number, active: Tone): Tone => step === index ? active : "ink";
    return { els: [
      T(202, 22, "Foton", "c", { bold: true }),
      A(202, 39, 202, 76, tone(0, "warn"), { bold: step === 0 }),
      T(237, 56, "Işık", "e", { tone: tone(0, "warn"), bold: step === 0 }),
      ...B(202, 105, "Yardımcı pigment", { w: 230, tone: "c", fill: "c" }),
      A(202, 133, 202, 177, tone(1, "c"), { bold: step === 1 }),
      T(237, 154, "Uyarılma enerjisi", "e", { tone: tone(1, "c"), bold: step === 1 }),
      ...B(202, 206, "Tepkime merkezi", { w: 230, tone: "a", fill: "a" }),
      A(202, 234, 202, 286, tone(2, "b"), { bold: step === 2 }),
      T(237, 258, "Elektron", "e", { tone: tone(2, "b"), bold: step === 2 }),
      ...B(202, 315, "İlk elektron alıcısı", { w: 230, tone: "b", fill: "b" }),
    ], readout: [phases[step].explanation] };
  },
});
