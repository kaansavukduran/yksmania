import { bondFamilies, bondFamiliesTitle, comparableTransportTitle, transportPair } from "../bondsAndMembrane";
import { circle, pt, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { rect } from "./mathFigures060TytKit";

const bonds: FigureDef = {
  caption: "MgO, HF ve Br₂ arasında ilerle. Tam yük ile kısmi yükü, eşit ile eşit olmayan paylaşımı karşılaştır.",
  alt: "İyonik modelde zıt yüklü iki iyon çizilir. Kovalent modellerde iki atom arasında bir ortak elektron çifti vardır.",
  steps: bondFamilies.map(({ formula }) => formula),
  draw: (_value, step) => {
    const { type, parts, evidence } = bondFamilies[step] ?? bondFamilies[0];
    const ionic = step === 0;
    const rightTone = parts[0] === parts[1] ? "a" : "b";
    const els: El[] = [
      circle(v(-1.42, 0), 0.82, { tone: "a", fill: "a" }),
      circle(v(1.42, 0), 0.82, { tone: rightTone, fill: rightTone }),
      txt(v(-1.42, 0), parts[0], "c", { bold: true }),
      txt(v(1.42, 0), parts[1], "c", { bold: true }),
    ];
    if (ionic) {
      els.push(seg(v(-0.58, 0), v(0.58, 0), { tone: "muted", dash: true }));
    } else {
      const pairX = step === 1 ? 0.31 : 0;
      els.push(pt(v(pairX, 0.17), undefined, "n", "ink"), pt(v(pairX, -0.17), undefined, "n", "ink"));
      if (step === 1) {
        els.push(txt(v(-1.42, -1.07), "δ⁺", "s", { bold: true }), txt(v(1.42, -1.07), "δ⁻", "s", { bold: true }));
      }
    }
    return { els, readout: [type, evidence] };
  },
};

const membrane: FigureDef = {
  caption: "Eş hacimlerde tanecik sayısını değiştir. Oklar hep aşağı. Kanalda çoktan aza, pompada azdan çoğa geçiş var.",
  alt: "İki zar modeli yan yana. Soldaki kanal ve sağdaki ATP kullanan pompa birer proteindir. Tanecik sayıları iki panelde ters düzenlenir.",
  param: { label: "Yoğun taraftaki tanecik sayısı", min: 4, max: 8, step: 1, init: 6 },
  draw: (high) => {
    const { channel, pump } = transportPair(high);
    const els: El[] = [];
    const panels = [
      { x: 0, label: "Kanal", tone: "a", ...channel },
      { x: 4.9, label: "ATP’li pompa", tone: "b", ...pump },
    ] as const;
    for (const { x, label, tone, top, bottom, energy } of panels) {
      els.push(
        txt(v(x + 1.69, 3.75), label, "n", { bold: true }),
        rect(x, -0.2, 3.4, 0.43, "muted"),
        rect(x + 1.38, -0.41, 0.68, 0.84, tone),
        vec(v(x + 1.72, 1.85), v(x + 1.72, -1.85), { tone, bold: true }),
        txt(v(x + 1.7, -3.0), energy ? "ATP kullanır" : "Doğrudan ATP yok", "s", { bold: true }),
      );
      for (const [sign, count] of [[1, top], [-1, bottom]] as const) {
        for (let index = 0; index < count; index += 1) {
          const px = x + 0.54 + (index % 2) * 0.64;
          const py = sign * (0.7 + Math.floor(index / 2) * 0.6);
          els.push(circle(v(px, py), 0.15, { tone, fill: tone }));
        }
      }
    }
    return { els, readout: [
      `Kanal üstten alta ${channel.top} → ${channel.bottom}. Doğrudan ATP kullanılmaz.`,
      `Pompa üstten alta ${pump.top} → ${pump.bottom}. Bu pompa ATP kullanır.`,
      "Her iki çizimde bir zar proteini var.",
    ] };
  },
};

export const bondsAndMembraneFigures = {
  "kovalent-bag-polar-apolar": { [bondFamiliesTitle]: bonds },
  "hucre-zarinda-madde-alisverisleri": { [comparableTransportTitle]: membrane },
};
