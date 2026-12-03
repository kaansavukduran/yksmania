import { organicCarbonPaths } from "../mebiPhotosynthesisPhases";
import { chain, mk, T } from "./biologyFigures060Kit";

export const organicCarbonFigure = mk({
  caption: "Karbonun izlediği yolu seç. Bu nitel şemadaki kutular ara tepkimeleri özetler.",
  alt: "Üç kutu yukarıdan aşağıya oklarla bağlı. İlk kutu her seçimde trioz fosfat. Sonraki kutular seçilen şeker, yağ veya azotlu yapı taşı yolunu gösterir.",
  steps: organicCarbonPaths.map(({ label }) => label),
  h: 326,
  draw: (_value, step) => {
    const path = organicCarbonPaths[step];
    const diagram = chain([
      { label: path.nodes[0], tone: "b", fill: "b", bold: true },
      { label: path.nodes[1], tone: "c" },
      { label: path.nodes[2], tone: "a", fill: "a", bold: true },
    ], { cx: 266, w: 380, gap: 53, y0: 18 });
    if (step === 2) diagram.els.push(T(266, 302, "Azot kaynağı da gerekir", "c", { tone: "warn", bold: true }));
    return { els: diagram.els, readout: [path.readout] };
  },
});
