import { hardnessBand, hardnessBands } from "../mebiWaterHardness";
import { seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";
import { box, pad, xtick } from "./physicsFigures058Kit";

const end = 240;
const x = (value: number) => value / 38;
const tones: readonly Tone[] = ["b", "a", "c", "warn"];

export const mebiWaterHardnessFigure: FigureDef = {
  caption: "Tam sayı olarak verilen CaCO₃ eşdeğerini kaydırıcıyla değiştir. Sayı ve ait olduğu USGS sertlik sınıfı birlikte görünür.",
  alt: "0–240 mg/L sertlik ölçeğinde dört bant vardır. 60, 120 ve 180 mg/L sınırları işaretlenir. Seçilen değer aşağı yönlü okla gösterilir.",
  param: { label: "CaCO₃ eşdeğeri", min: 0, max: end, step: 1, init: 60, unit: " mg/L" },
  draw: (equivalent) => {
    let start = 0;
    const cls = hardnessBand(equivalent);
    const els: El[] = [];
    for (const [index, { max }] of hardnessBands.entries()) {
      const limit = max === null ? end : max + 0.5;
      els.push(box(x(start), 0.1, x(limit), 0.67, tones[index]));
      if (index > 0) els.push(seg(v(x(start), 0.1), v(x(start), 0.67), { tone: "ink", thin: true }));
      start = limit;
    }
    for (const tick of [0, 60, 120, 180, 240]) els.push(...xtick(x(tick), 0.1, String(tick)));
    els.push(
      vec(v(x(equivalent), 1.3), v(x(equivalent), 0.73), { tone: "ink", bold: true }),
      txt(v(x(equivalent), 1.48), String(equivalent), "n", { small: true, bold: true }),
      txt(v(x(120), -0.50), "mg/L CaCO₃ eşdeğeri", "s", { small: true }),
      ...pad(-0.6, 2.05, x(end) + 0.65, -1.03),
    );
    return {
      els,
      readout: [`${equivalent} mg/L CaCO₃ eşdeğeri · ${cls.name}.`, "Sertlik sınıfı kullanım amacına uygunluk için tek başına yeterli ölçüm değildir."],
    };
  },
};
