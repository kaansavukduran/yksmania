import type { WorkedExample } from "./guides/types";

export const inputRuleTitle = "Bir girdi hangi noktayı belirler?";
export const choices = ["f(x) = 2x + 1", "g(x) = x² − 1"];
export const numberText = (n: number) => String(n).replace("-", "−");

export function readRule(x: number, square: boolean) {
  if (!Number.isInteger(x) || Math.abs(x) > 2) throw new RangeError("Tabloda bulunmayan girdi.");
  const points = [-2, -1, 0, 1, 2].map(input => ({
    input, output: square ? input * input - 1 : 2 * input + 1,
  }));
  const y = points[x + 2].output;
  const input = numberText(x);
  const term = (n: number) => n < 0 ? "(" + numberText(n) + ")" : String(n);
  const calculation = square
    ? term(x) + "² − 1 = " + term(x - 1) + " × " + term(x + 1)
    : "2 × " + term(x) + " + 1";
  const pair = "(" + input + ", " + numberText(y) + ")";
  const reason = !square ? "Girdi 1 arttığında çıktı 2 artar."
    : !y ? (x < 0 ? "x + 1" : "x − 1") + " sıfır. Çarpım da sıfır. Nokta x ekseninde."
    : x === 0 ? "Çarpanların işaretleri zıt. Çarpım negatif, nokta x ekseninin altında."
    : "İki çarpanın işareti aynı. Çarpım pozitif. −2 ve 2 aynı çıktıyı verir.";
  return { x, y, points, calculation, pair, reason, rule: choices[Number(square)] };
}

const graphExample: WorkedExample = {
  title: "Eksi birin görüntüsü",
  prompt: "x = −1 doğrusu f(x) = 2x + 1 grafiğini hangi noktada keser?",
  strategy: "Yatay konumu sabit tut. Düşey konumu bulmak için x yerine −1 yaz.",
  steps: [
    { label: "Girdi", expression: "x = −1", explanation: "Başlangıç noktasından yatayda bir birim sola git." },
    { label: "Kural", expression: "2 × (−1) + 1 = −2 + 1 = −1", explanation: "Önce ikiyle çarp, sonra bir ekle." },
    { label: "Çıktı", expression: "y = −1", explanation: "Düşeyde bir birim aşağı in. Tablo satırı ile grafikteki nokta aynı ikiliyi verir." },
  ],
  answer: "Kesişim (−1, −1) noktasıdır.",
  check: "Komşu girdi 0 için çıktı 1. Girdi 1 artınca çıktı 2 arttı.",
  pitfall: "Önce bir ekleyip sonra ikiyle çarpmak. 2(x + 1) farklı bir kuraldır.",
};

const zeroExample: WorkedExample = {
  title: "Bir çıktı, iki kök",
  prompt: "g(x) = x² − 1 grafiğinin x eksenini kestiği noktaları çarpanlara ayırarak bul.",
  strategy: "x ekseninde çıktı sıfır olmalı. İki kare farkını çarpıma dönüştür.",
  steps: [
    { label: "Kareleri ayır", expression: "x² − 1² = (x − 1)(x + 1)", explanation: "Çarptığında +x ve −x birbirini götürür." },
    { label: "İlk çarpanı sıfırla", expression: "x − 1 = 0", explanation: "x = 1 için çarpım 0 × 2 olur." },
    { label: "Diğer olasılığı dene", expression: "x + 1 = 0", explanation: "x = −1 için çarpım (−2) × 0 olur. Sıfır çarpım için tek çarpanın sıfır olması yeter." },
  ],
  answer: "Kesişimler (−1, 0) ve (1, 0).",
  check: "g(−1) = g(1) = 0. İki farklı girdinin aynı çıktıyı vermesi fonksiyon olmayı engellemez.",
  pitfall: "x − 1’e bölmek. Bu işlem x = 1 seçeneğini kaybettirir.",
};

const shared = {
  title: inputRuleTitle, figureTitle: inputRuleTitle, appendSection: true as const,
};
export const inputRuleSupplement = {
  ...shared, examples: [graphExample],
  paragraphs: [
    "Bir fonksiyon, tanım kümesindeki her girdiye yalnız bir çıktı verir. f(x), x girdisinin çıktısıdır. Yatay eksende x’i, düşey eksende f(x)’i bul. Bu ikisi grafikte bir nokta belirler.",
    "Tanım ve değer kümeleri gerçek sayılar kümesidir. Çizim −2 ile 2 arasını, tablo beş örneği gösterir. Girdiyi değiştirirken düşey çizginin grafiği yalnız bir noktada kestiğine bak.",
  ],
  summary: "f(x) = 2x + 1 için x = −1 seç. Çıktı −1, nokta (−1, −1). Yatay eksen girdiyi, düşey eksen çıktıyı verir.",
};
export const factorRuleSupplement = {
  ...shared, examples: [zeroExample],
  paragraphs: [
    "g(x) = x² − 1 kuralı, her gerçek sayı girdisine bir çıktı verir. x² − 1 iki karenin farkıdır. (x − 1)(x + 1) olarak yazınca hangi çarpanın sıfır olacağını görebilirsin.",
    "Önce −1, sonra 1 gir. Farklı çarpanlar sıfırlanır. Her iki nokta da x eksenindedir çünkü yükseklikleri sıfırdır.",
  ],
  summary: "x² − 1 = (x − 1)(x + 1). Çarpanlardan biri sıfır olduğunda grafikteki nokta x eksenindedir. Kökler −1 ve 1.",
};
