import { arrow, box, pad } from "./biologyFigures059Kit";
import { ball, fmt, poly, seg, txt, v, vec, type FigureDef } from "./figureKit";

const fuelRoutes = [
  {
    label: "Karbonhidrat",
    routes: [["Glikoz", "Glikoliz"], ["Piruvat", "Asetil-CoA"]],
    detail: "Glikoz glikolize girer ve piruvat oluşur. Piruvat oksitlenince asetil-CoA döngüye katılabilir.",
  },
  {
    label: "Trigliserit",
    routes: [["Gliserol", "Trioz fosfat"], ["Yağ asitleri", "Asetil-CoA"]],
    detail: "Gliserol uygun dönüşümlerle glikoliz ara ürünlerine, yaygın çift karbonlu yağ asitleri β-oksidasyonla asetil-CoA’ya katılır.",
  },
  {
    label: "Protein",
    routes: [["Amino asit", "Piruvat"], ["Amino asit", "Asetil-CoA"], ["Amino asit", "Krebs ara ürünü"]],
    detail: "Azot uzaklaştırıldıktan sonra farklı karbon iskeletleri farklı noktalara katılabilir. Giriş noktası molekülün yapısına ve enzim yoluna bağlıdır.",
  },
  {
    label: "Ortak çıktılar",
    routes: [["Karbon iskeleti", "CO₂"], ["Taşıyıcı e⁻", "Su oluşumu"], ["Proton farkı", "ATP sentezi"]],
    detail: "Karbonun bir bölümü piruvat oksidasyonu ve Krebs döngüsünde CO₂ olarak çıkar. Taşıyıcıların elektronları zincire verilir, oksijen su oluşumunda kullanılır. Proton farkı ATP sentezini sağlar ve açığa çıkan enerjinin bir bölümü ısı olarak yayılır.",
  },
] as const;

export const respirationInputsFigure: FigureDef = {
  caption: "Modelin son adımında karbonu, elektron aktarımını ve proton farkını karşılaştır.",
  alt: "Her adım besinin parçalarını ve solunuma katıldıkları noktaları oklarla eşleştirir. Son adım karbonun, elektronların ve proton farkının ayrı sonuçlarını gösterir.",
  steps: fuelRoutes.map(({ label }) => label),
  draw: (_value, step) => {
    const { routes, detail } = fuelRoutes[step];
    return {
      els: [
        ...pad(v(-5.10, -2.85), v(5.10, 2.85)),
        txt(v(-2.90, 2.44), step === 3 ? "Girdi" : "Başlangıç", "c", { bold: true }),
        txt(v(2.90, 2.44), step === 3 ? "Sonuç" : "Sonraki nokta", "c", { bold: true }),
        ...routes.flatMap(([start, end], index) => {
          const y = 1.30 - index * 1.55;
          return [
            ...box(-2.88, y, 3.85, 0.91, start, { fill: "a", tone: "a" }),
            arrow(v(-0.79, y), v(0.79, y), index === 0 ? "a" : "b"),
            ...box(2.88, y, 3.85, 0.91, end, { fill: "b", tone: "b" }),
          ];
        }),
      ],
      readout: [detail],
    };
  },
};

const peaScenarios = [
  { label: "CO₂ tutuluyor", active: true, capture: true },
  { label: "CO₂ gazda kalıyor", active: true, capture: false },
  { label: "Canlı olmayan kontrol", active: false, capture: true },
] as const;

const chamberRadius = 1.41;
const halfTubeWidth = 0.35;
const chamberMouthAngle = Math.asin(halfTubeWidth / chamberRadius);
const chamberWall = Array.from({ length: 33 }, (_, index) => {
  const angle = chamberMouthAngle + index * (2 * Math.PI - 2 * chamberMouthAngle) / 32;
  return v(-2.78 + chamberRadius * Math.cos(angle), 0.50 + chamberRadius * Math.sin(angle));
});

export function respirationGasChange(step: number) {
  const { active, capture } = peaScenarios[step];
  const oxygenUsed = active ? 6 : 0;
  const carbonDioxideInGas = capture ? 0 : oxygenUsed;
  return { oxygenUsed, carbonDioxideInGas, change: carbonDioxideInGas - oxygenUsed };
}

export const respirationPeasFigure: FigureDef = {
  caption: "Model eşit O₂ tüketimi ve CO₂ üretimi varsayar. Sıcaklık ve dış basınç sabittir.",
  alt: "Solda kapalı tohum haznesi ve CO₂ tutucu. Sağa uzanan kılcal borudaki sıvı, gaz hacmi azalırsa hazneye doğru ilerler. Her adım hazneyi ve CO₂ koşulunu karşılaştırır.",
  steps: peaScenarios.map(({ label }) => label),
  draw: (_value, step) => {
    const { active, capture } = peaScenarios[step];
    const { oxygenUsed, carbonDioxideInGas, change } = respirationGasChange(step);
    const baseline = 2.7;
    const liquid = baseline + change * 0.24;
    return {
      els: [
        ...pad(v(-5.04, -2.9), v(5.04, 2.95)),
        txt(v(-2.77, 2.48), active ? "Çimlenen tohum" : "Canlı olmayan örnek", "c", { bold: true, small: true }),
        poly(chamberWall, { open: true, tone: "ink" }),
        seg(chamberWall[0], v(4.25, 0.85), { tone: "ink" }),
        seg(chamberWall[chamberWall.length - 1], v(4.25, 0.15), { tone: "ink" }),
        ...[-3.36, -2.78, -2.2].map((x) => ball(v(x, 0.58), 0.16, active ? "a" : "muted")),
        ...(capture ? [
          seg(v(-3.25, -0.20), v(-2.31, -0.20), { tone: "b", bold: true }),
          txt(v(-2.78, -1.41), "CO₂ tutucu", "c", { tone: "b", small: true }),
        ] : []),
        seg(v(baseline, 0.93), v(baseline, 0.07), { tone: "muted", dash: true, thin: true }),
        ball(v(liquid, 0.5), 0.20, "warn"),
        ...(change < 0 ? [vec(v(baseline - 0.05, 1.30), v(liquid, 1.30), { tone: "warn" })] : []),
        txt(v(2.49, -0.29), "Renkli sıvı", "c", { tone: "warn", small: true }),
        txt(v(0, -2.27), `Gaz hacmi değişimi: ${fmt(change)} birim`, "c", { bold: true }),
      ],
      readout: [
        `Tüketilen O₂: ${oxygenUsed} birim. Gazda kalan CO₂: ${carbonDioxideInGas} birim.`,
        change < 0 ? "Renkli sıvı hazneye doğru ilerler." : "Bu modelde renkli sıvının konumu değişmez.",
      ],
    };
  },
};
