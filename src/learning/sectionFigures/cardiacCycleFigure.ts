import type { El, Tone } from "./figureKit";
import { L, R, T, mk } from "./biologyFigures060Kit";

const phases = [
  {
    label: "Kulakçık kasılması",
    hundredths: 15,
    tone: "a",
    readout:
      "Kulakçıklar kasıldığında açık AV kapaklarından karıncıklara bir miktar daha kan geçer. Yarımay kapakları bu sırada kapalıdır.",
  },
  {
    label: "Karıncık kasılması",
    hundredths: 30,
    tone: "warn",
    readout:
      "Önce AV kapakları kapanır (S1). Karıncık basıncı atardamar basıncını geçince yarımay kapakları açılır ve fırlatma başlar.",
  },
  {
    label: "İki grubun gevşemesi",
    hundredths: 40,
    tone: "b",
    readout:
      "Karıncık basıncı azalınca yarımay kapakları kapanır (S2). Ardından karıncık basıncı kulakçıktan düşük olduğunda AV kapakları açılır.",
  },
] as const;

const total = phases.reduce((sum, phase) => sum + phase.hundredths, 0);
const formatSeconds = (hundredths: number) =>
  (hundredths / 100).toLocaleString("tr-TR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const position = (value: number) => 46 + (446 * value) / total;
const beginnings = phases.map((_phase, index) =>
  phases.slice(0, index).reduce((sum, item) => sum + item.hundredths, 0),
);

export const cardiacCycleClockFigure = mk({
  caption:
    "Kaynaktaki süre örneğinin ölçekli zaman çizelgesi. Seçili bölüm vurgulanır. S1 ve S2 evre sınırlarındaki kapak seslerini işaretler.",
  alt: "Soldan sağa 0,15 saniye kulakçık kasılması, 0,30 saniye karıncık kasılması ve 0,40 saniye ortak gevşeme. İlk sınır S1, ikinci sınır S2, toplam 0,85 saniye.",
  h: 300,
  steps: phases.map(({ label }) => label),
  draw: (_value, step) => {
    const selected = phases[step];
    const els: El[] = [
      T(269, 248, `Örnek atım: ${formatSeconds(total)} s`, "c", { bold: true }),
    ];
    phases.forEach((phase, index) => {
      const start = position(beginnings[index]);
      const end = position(beginnings[index] + phase.hundredths);
      const tone: Tone = index === step ? phase.tone : "muted";
      els.push(
        R(start, 108, end, 151, { tone, fill: tone, bold: index === step }),
      );
      els.push(
        T((start + end) / 2, 179, `${formatSeconds(phase.hundredths)} s`, "c", {
          tone,
          bold: index === step,
        }),
      );
    });
    for (const [index, label] of [
      [1, "S1"],
      [2, "S2"],
    ] as const) {
      const x = position(beginnings[index]);
      els.push(
        L(x, 65, x, 108, { tone: "c", thin: true }),
        T(x, 49, label, "c", { tone: "c", bold: true }),
      );
    }
    els.push(
      T(46, 214, "0", "c", { tone: "muted" }),
      T(493, 214, `${formatSeconds(total)} s`, "c", { tone: "muted" }),
    );
    return {
      els,
      readout: [
        `${selected.label}: ${formatSeconds(selected.hundredths)} s.`,
        selected.readout,
      ],
    };
  },
});
