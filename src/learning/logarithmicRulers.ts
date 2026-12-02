import type { WorkedExample } from "./guides/types";

export const logarithmicRulersTitle = "İki logaritmik cetvelde aynı oranı bul";
export const logarithmicRulersExampleTitle = "Cetveldeki ikinci hizayı hesapla";
export const rulerPairs = [27, 36];

export function logRulerAlignment(ratio: number) {
  return { shift: Math.log10(ratio), matches: rulerPairs.map((value) => value / ratio) };
}

export const logarithmicRulersExample: WorkedExample = {
  title: logarithmicRulersExampleTitle,
  prompt: "İki özdeş cetvelde n sayısı 1’den log₁₀ n birim uzakta. Üstteki 36 alttaki 24 ile aynı hizadaysa, üstteki 27 alttaki hangi sayıyla hizalanır?",
  strategy: "Alt cetvelin her işareti aynı mesafe kadar sağa kayar. Aynı logaritma farkı aynı bölümü verir.",
  steps: [
    { label: "İlk hizadan kaymayı bul", explanation: "log₁₀ 36 − log₁₀ 24 = log₁₀(36/24) = log₁₀(3/2).", figureTitle: logarithmicRulersTitle },
    { label: "İkinci hizada aynı farkı yaz", explanation: "log₁₀ 27 − log₁₀ x = log₁₀(3/2). Tabanlar aynı olduğundan 27/x = 3/2." },
    { label: "Alt işareti hesapla", explanation: "x = 27 × 2/3 = 18." },
  ],
  answer: "18.",
  check: "36/24 = 27/18 = 3/2. İki dik kılavuz aynı kaymayı gösterir.",
  pitfall: "Sayı farklarını eşitleme. Cetveldeki eşit uzaklık, sayıların sabit bir oranda değişmesi demektir.",
};
