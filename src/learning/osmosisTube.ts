import type { WorkedExample } from "./guides/types";

export const osmosisTubeTitle = "U borusunda su hangi kola geçer?";
export const osmosisTubeExampleTitle = "Sağ kol 10 mL su alırsa";
const initialVolume = 100;

export const osmosisTubeCases = [
  { name: "Sağ daha derişik", masses: [4, 10] },
  { name: "Sol daha derişik", masses: [10, 4] },
  { name: "Başlangıç derişimleri eşit", masses: [6, 6] },
] as const;

export function osmosisTubeState(caseIndex: number, amount: number) {
  const { masses } = osmosisTubeCases[caseIndex] ?? osmosisTubeCases[0];
  const [leftMass, rightMass] = masses;
  const direction = Math.sign(rightMass - leftMass);
  const transfer = direction * amount;
  const volumes = [initialVolume - transfer, initialVolume + transfer] as const;
  const concentrations = [100 * leftMass / volumes[0], 100 * rightMass / volumes[1]] as const;
  return { direction, masses, volumes, concentrations };
}

export function formatOsmosisTube(value: number) {
  return value.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
}

const example: WorkedExample = {
  title: osmosisTubeExampleTitle,
  prompt: "Eşit hacimdeki iki kolda başlangıçta 100’er mL çözelti var. Solda 4 g, sağda 10 g geçemeyen şeker bulunuyor. Yalnız suyu geçiren zardan sağ kola 10 mL su geçtiği anı düşün. Hacimler ve derişimler nasıl değişir?",
  strategy: "Suyu ve çözünmüş şekeri ayrı izle. Suyun geçişi hacimleri değiştirir, geçemeyen şekerin her koldaki miktarı sabit kalır.",
  steps: [
    { label: "Hacimleri bul", expression: "Sol 100 − 10 = 90 mL · Sağ 100 + 10 = 110 mL", explanation: "İki hacmin toplamı yine 200 mL.", figureTitle: osmosisTubeExampleTitle },
    { label: "Derişimleri karşılaştır", expression: "Sol 100 × 4 / 90 ≈ 4,44 · Sağ 100 × 10 / 110 ≈ 9,09", explanation: "Birim 100 mL çözeltideki şeker gramıdır. Sağ kol su aldıkça seyrelir." },
  ],
  answer: "Sol kolun hacmi azalır ve derişimi artar. Sağ kolun hacmi artar ve derişimi azalır.",
  check: "4 g ve 10 g şeker aynı kollarda kaldı. Eş kesitli kollarda seviye, hacimle aynı yönde değişir.",
  pitfall: "Seviye yükseldi diye şekerin de o tarafa geçtiğini düşünmek.",
};

export const osmosisTubeSupplement = {
  title: osmosisTubeTitle,
  figureTitle: osmosisTubeTitle,
  paragraphs: [
    "U borusunun altındaki zar suyu geçirir. Çözünmüş şeker kendi kolunda kalır. Başlangıç hacimleri ve zardaki basınçlar eşit kabul edildiğinde su, şeker derişimi daha yüksek kola doğru net geçer.",
    "Daha derişik kol su aldığında seviyesi yükselir ve çözeltisi seyrelir. Karşı kol su kaybedip derişir. Yükselti farkının oluşturduğu karşı basınç ozmotik harekete karşı koyabilir.",
    "Sürgünün her adımı, derişimler farklıyken bir mililitre daha suyun geçtiği örnek bir anı gösterir. Gerçekte aktarım hızı ve denge düzeyi basınca ve zarın özelliklerine de bağlıdır.",
  ],
  summary: "Su ve şekeri ayrı takip et. Derişim değişirken geçemeyen şekerin miktarı her kolda sabit kalır.",
  table: {
    headers: ["Başlangıç", "İlk net su yönü", "Sonraki seviye eğilimi"],
    rows: [
      ["Sağ daha derişik", "Soldan sağa", "Sağ yükselir, sol alçalır."],
      ["Sol daha derişik", "Sağdan sola", "Sol yükselir, sağ alçalır."],
      ["İkisi eşit", "Net geçiş sıfır", "Toplam hacimler aynı kalır."],
    ],
  },
  appendSection: true as const,
  examples: [example],
};
