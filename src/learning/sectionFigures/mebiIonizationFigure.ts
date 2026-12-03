import { largestIonizationRatio, sourceIonizationSeries } from "../mebiIonization";
import { poly, seg, txt, v, type El, type FigureDef } from "./figureKit";

const subscripts = ["₁", "₂", "₃", "₄", "₅"];
const formatRatio = (ratio: number) => ratio.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const ionizationSeriesFigure: FigureDef = {
  caption: "Koparılan her elektron için enerji çubuğunu oku. Z dizisinin çözümlü örneği başlangıçta açık. X ve Y’yi seçip en büyük oranın yerini karşılaştır. Tüm çubuklar aynı kJ/mol ölçeğini kullanır.",
  alt: "İE₁ ile İE₅ arasındaki enerji çubukları. X ve Y’nin veri olmayan basamakları çizilmez. En büyük artışın öncesi ve sonrası vurgulanır, oran aşağıda okunur.",
  picks: sourceIonizationSeries.map(({ label, energy }) => {
    const { released, ratio } = largestIonizationRatio(energy);
    return { label, title: `${label} için enerji dizisi`, detail: [`En büyük oran yaklaşık ${formatRatio(ratio)}. Sıçrama ${released}. elektrondan sonra gelir.`] };
  }),
  draw: (_val, _step, pick = -1) => {
    const { label, energy } = sourceIonizationSeries[pick >= 0 ? pick : 2];
    const { released, ratio } = largestIonizationRatio(energy);
    const scale = 3.3 / 35000;
    const els: El[] = [seg(v(0.03, 0), v(7.2, 0), { tone: "muted", thin: true }), txt(v(3.6, 4.01), `${label} · kJ/mol`, "c", { bold: true })];
    for (const [index, value] of energy.entries()) {
      const x = 0.34 + index * 1.45;
      const y = value * scale;
      const highlighted = index === released - 1 || index === released;
      const tone = highlighted ? "a" : "b";
      els.push(poly([v(x, 0), v(x + 0.81, 0), v(x + 0.81, y), v(x, y)], { tone, fill: tone, thin: true }));
      els.push(txt(v(x + 0.405, y + 0.27), String(value), "c", { small: true, bold: highlighted }));
      els.push(txt(v(x + 0.405, -0.37), `İE${subscripts[index]}`, "c", { small: true }));
    }
    sourceIonizationSeries.forEach(({ label: option }, index) => {
      els.push(txt(v(1.1 + index * 2.4, -1.08), option, "c", { bold: pick === index, pick: index }));
    });
    els.push(txt(v(-0.25, 4.35), " ", "c"), txt(v(7.48, -1.5), " ", "c"));
    return { els, readout: [`${label}: İE${subscripts[released]} ÷ İE${subscripts[released - 1]} ≈ ${formatRatio(ratio)}.`, `Bu ana grup örneğinde ${released} değerlik elektronu vardır.`] };
  },
};
