import { carbonAssimilation, carbonEnergyCases } from "../carbonEnergyComparison";
import { A, B, mk } from "./biologyFigures060Kit";
import { type El } from "./figureKit";

export const carbonEnergyFigure = mk({
  caption: "İki üretim yolunun şemasında ilk koşulla sonraki üçünü karşılaştır. Sonraki her durumda ışık, kimyasal enerji veya CO₂ girdilerinden biri kesilir.",
  alt: "İki paralel yol. Solda fotosentezin girdileri ışık ve CO₂. Sağda kemosentezin girdileri kimyasal enerji ve CO₂. Her yol için koşula bağlı yeni karbon bağlama durumu altta gösterilir.",
  h: 314,
  steps: carbonEnergyCases.map(({ name }) => name),
  draw: (_value, step) => {
    const { light, chemical, carbon } = carbonEnergyCases[step];
    const { photo, chemo } = carbonAssimilation(light, chemical, carbon);
    const els: El[] = [];
    for (const [x, title, energy, carbonBound] of [
      [135, "Fotosentez", light ? "Işık var" : "Işık yok", photo],
      [397, "Kemosentez", chemical ? "Kimyasal\nenerji var" : "Kimyasal\nenerji yok", chemo],
    ] as const) {
      els.push(...B(x, 30, title, { w: 218, tone: "b", bold: true }));
      els.push(...B(x, 127, `${energy}\nCO₂ ${carbon ? "var" : "yok"}`, { w: 218, h: 104, tone: "c" }));
      els.push(A(x, 54, x, 72, "muted"), A(x, 180, x, 204, "muted"));
      els.push(...B(x, 246, carbonBound ? "Karbon\nbağlanabilir" : "Sürekli bağlama\nsürmez", { w: 218, tone: carbonBound ? "a" : "warn", bold: true }));
    }
    return { els, readout: [
      `Fotosentez yolu ${photo ? "açık" : "kapalı"}. Kemosentez yolu ${chemo ? "açık" : "kapalı"}.`,
      "Modelde gösterilenler dışındaki gereksinimler uygun kabul edilir.",
    ] };
  },
});
