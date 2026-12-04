import { capillary026 } from "./forge026Physics";
import type { WorkedExample } from "./guides/types";

export const capillaryLevelsTitle = "İki boruda kılcal düzey farkı";
export const capillaryLevelsSolutionTitle = "Yarıçap iki kat, yükselme yarı";

export const capillaryModes = [
  { label: "Su ve temiz cam", angle: 0, tension: .072, density: 1000, tone: "b" },
  { label: "90° sınırı", angle: 90, tension: .072, density: 1000, tone: "b" },
  { label: "Cıva ve cam", angle: 140, tension: .485, density: 13500, tone: "warn" },
] as const;

export const capillaryRadii = [.5, 1] as const;

export function capillaryLevelsFor(mode: number) {
  const { angle, tension, density } = capillaryModes[mode];
  return capillaryRadii.map((radius) => capillary026(radius, tension, angle, density).heightMm);
}

const capillaryLevelsExample: WorkedExample = {
  title: "İki cam boru aynı haznede ne kadar yükselir?",
  prompt: "Modelde iki dik cam borunun yarıçapları 0,5 mm ve 1 mm. Su için γ = 0,072 N/m, ρ = 1.000 kg/m³, g = 10 m/s² ve temas açısı 0°. İdeal denge düzeyi farklarını karşılaştır.",
  strategy: "Yarıçapları metreye çevir. Aynı sıvı ve yüzey olduğundan yalnız yarıçap değişir.",
  steps: [
    { label: "İdeal dengeyi kur", expression: "h = 2γcosθ/(ρgr)", explanation: "Boru dik ve dairesel, dış hazne geniş ve sıvı dengede." },
    { label: "İki boruyu karşılaştır", expression: "h₁ = 28,8 mm; h₂ = 14,4 mm", explanation: "Yarıçap iki kat olunca yükselme yarıya iner.", figureTitle: capillaryLevelsSolutionTitle },
  ],
  answer: "0,5 mm yarıçaplı boruda 28,8 mm, 1 mm yarıçaplı boruda 14,4 mm yükselir.",
  check: "İki değer de pozitif. Aynı koşullarda h × r çarpımı ikisinde eşit.",
  pitfall: "Çapı yarıçap yerine kullanmak veya statik yüksekliği akış hızı sanmak.",
};

export const capillaryLevelsSupplement = {
  title: capillaryLevelsTitle,
  figureTitle: capillaryLevelsTitle,
  paragraphs: [
    "Kılcal borunun içindeki ve dışındaki durgun sıvı düzeylerini karşılaştır. Temas açısını sıvı içinden ölç. Temiz camdaki su için yaklaşık 0° örneğinde sıvı yükselir ve menisküs çukurdur. Cıva için seçilen 140° örneğinde sıvı alçalır ve menisküs tümsektir.",
    "90°’de düşey denge farkı sıfırdır. Yüzey gerilimi hâlâ vardır. Aynı sıvı, aynı yüzey ve aynı çekim alanında düzey farkının büyüklüğü boru yarıçapıyla ters orantılıdır. Bir gerçek yüzeyin açısı, temizliğine ve kaplamasına göre değişebilir.",
    "Sünger, kâğıt havlu ve fitil gözeneklerinde kılcallık etkilidir. Bitkilerde suyun yukarı taşınmasında terleme ve su sütununun sürekliliği de önemlidir. Denge yüksekliği, yükselme hızını vermez.",
  ],
  summary: "0° örneğinde yükselir, 90°’de fark sıfır, 140° örneğinde alçalır. Aynı koşullarda |h|, yarıçapla ters orantılıdır.",
  appendSection: true as const,
  examples: [capillaryLevelsExample],
};
