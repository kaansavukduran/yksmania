import { sourcePolarityModels, sourcePolarityVectors } from "../mebiWaterBoranePolarity";
import { ball, circle, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

export const mebiWaterBoraneFigure: FigureDef = {
  caption: "Molekülü değiştirip eş katkıların yönlerine bak. Her adım kendi molekülü içinde eş oklar kullanır. Ok uzunluğu ölçülmüş dipol değeri değildir.",
  alt: "Açısal suda oksijenin iki yalnız çifti noktalarla görünür. İki bağ katkısı yukarı doğru birleşir. Düzlem üçgen BH₃’te üç eş katkı 120 derece aralıklıdır ve toplamı sıfırdır.",
  steps: sourcePolarityModels.map(({ label }) => label),
  draw: (_value, step) => {
    const model = sourcePolarityModels[step];
    const { bonds, sum } = sourcePolarityVectors(model);
    const origin = v(0, 0);
    const els: El[] = [];
    for (const [x, y] of bonds) {
      const hydrogen = v(1.45 * x, 1.45 * y);
      const near = v(0.46 * x - y * 0.18, 0.46 * y + x * 0.18);
      const far = v(1.09 * x - y * 0.18, 1.09 * y + x * 0.18);
      els.push(seg(origin, hydrogen, { tone: "muted", bold: true }), vec(model.towardCenter ? far : near, model.towardCenter ? near : far, { tone: "c" }), ball(hydrogen, 0.23, "b", "H"));
    }
    els.push(ball(origin, 0.3, model.towardCenter ? "warn" : "a", model.center));
    if (model.lonePairs === 2) {
      for (const x of [-0.48, -0.35, 0.35, 0.48]) els.push(circle(v(x, 0.45), 0.045, { fill: "b", tone: "b" }));
    }
    const net = Math.hypot(...sum);
    if (net > 0) els.push(vec(v(0, 0.44), v(sum[0] * 0.78, 0.44 + sum[1] * 0.78), { tone: "warn", bold: true }));
    const angleText = String(model.bondAngle).replace(".", ",");
    els.push(txt(v(0, -1.95), `${model.geometry} · ${angleText}°`, "c", { small: true, bold: true }));
    els.push(txt(v(0, -2.59), net > 0 ? "Net ok var" : "Net ok = 0", "c", { tone: "a", small: true }));
    return {
      els,
      readout: net > 0 ? ["H₂O: iki yan bileşen dengelenir. O yönünde net dipol kalır."]
        : ["BH₃: eş üç katkı 120° arayla toplamda sıfırdır. İdeal tek molekül apolardır."],
    };
  },
};
