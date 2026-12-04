import { A, B, T, mk } from "./biologyFigures060Kit";

const routes = [
  {
    title: "Kanın izlediği yol",
    nodes: ["Doku kılcalı", "Ana toplardamarlar", "Sağ kulakçık ve sağ karıncık", "Akciğer atardamarı", "Akciğer kılcalı"],
    detail: "Dokuda oluşan CO₂, doku sıvısından kılcal kana geçebilir. Kan ana toplardamarlarla sağ kalbe ve akciğer atardamarıyla akciğer kılcalına gider.",
  },
  {
    title: "Çözünmüş CO₂",
    nodes: ["Plazmada çözünmüş CO₂", "Alveol havasında CO₂", "Soluk verme"],
    detail: "Çözünmüş CO₂ akciğer kılcalından alveol havasına difüze olur ve soluk verme sırasında dışarı taşınır.",
  },
  {
    title: "Hemoglobine bağlı CO₂",
    nodes: ["Karbaminohemoglobin", "Hb + CO₂", "Plazma", "Alveol havası"],
    detail: "CO₂ hemoglobinin amino grubundan ayrılıp plazmaya geçer. Uygun kısmi basınç farkıyla alveol havasına ulaşır.",
  },
  {
    title: "Bikarbonat",
    nodes: ["Plazmadan alyuvara HCO₃⁻", "H⁺ + HCO₃⁻ → H₂CO₃", "H₂CO₃ → CO₂ + H₂O", "Plazma ve alveol havası"],
    detail: "Akciğer kılcalında bikarbonat alyuvara girerken klorür plazmaya çıkar. Hemoglobin H⁺ bırakabilir. Karbonik anhidraz tersinir dönüşümü hızlandırır ve oluşan CO₂ alveole taşınır.",
  },
];

export const carbonDioxideReturnFigure = mk({
  caption: "Nitel modelde doku kılcalından akciğere giden kanı ve CO₂’nin üç taşınma biçiminden alveole ulaşmasını izle.",
  alt: "Dört seçim kanın sağ kalpten akciğere yolunu, çözünmüş CO₂’nin geçişini, hemoglobinden ayrılmayı ve bikarbonatın tepkime sırasını gösterir. Oklar belirtilen ortamda izlenen net yönü gösterir.",
  h: 456,
  steps: routes.map(({ title }) => title),
  draw: (_value, step) => {
    const route = routes[step];
    const els = route.nodes.flatMap((label, index) => {
      const y = 51 + index * 79;
      const last = index === route.nodes.length - 1;
      return [
        ...B(252, y, label, { w: 342, h: 49, tone: last ? "c" : "b", fill: last ? "c" : "b", bold: true }),
        ...(last ? [] : [A(252, y + 27, 252, y + 51, "a", { bold: true })]),
      ];
    });
    if (step === 3) {
      els.push(T(266, 408, "Cl⁻ → plazma", "c", { tone: "warn", bold: true }));
    }
    return { els, readout: [route.detail] };
  },
});
