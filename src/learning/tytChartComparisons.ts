import type { WorkedExample } from "./guides/types";

export const chartOrderTitle = "Üç çizgiyi aynı x değerinde karşılaştır";
export const chartOrderExampleTitle = "Düşey okumayla grafiklerin sırasını bul";
export const chartOrderLabels = ["F", "G", "H"];
export const chartFunctions = [(x: number) => Math.sqrt(2 * x), (x: number) => x, (x: number) => x ** 2 / 2];

export const dualPieTitle = "Adet ve kütle dilimlerinden birim kütleyi karşılaştır";
export const dualPieExampleTitle = "İki daireden top başına kütleyi sırala";
export const groupLabels = ["A", "B", "C"];
const groupCounts = [12, 8, 20];

function orderByValue(labels: readonly string[], values: readonly number[]) {
  const ordered = labels.map((label, index) => ({ label, value: values[index] })).sort((a, b) => a.value - b.value);
  return ordered.reduce((result, { label, value }, index) => {
    if (index === 0) return label;
    const sign = ordered[index - 1].value === value ? "=" : "<";
    return `${result} ${sign} ${label}`;
  }, "");
}

export function chartComparison(x: number) {
  const heights = chartFunctions.map((f) => f(x));
  return { heights, order: orderByValue(chartOrderLabels, heights) };
}

export function ballDistributions(firstMass: number) {
  const units = [firstMass, 2, 1];
  const masses = groupCounts.map((count, index) => count * units[index]);
  const angles = (counts: readonly number[]) => {
    const total = counts.reduce((sum, value) => sum + value, 0);
    return counts.map((value) => 360 * value / total);
  };
  const order = orderByValue(groupLabels, units);
  return { counts: groupCounts, masses, units, countAngles: angles(groupCounts), massAngles: angles(masses), order };
}

export const chartOrderExample: WorkedExample = {
  title: chartOrderExampleTitle,
  prompt: "Modelde F(x) = √(2x), G(x) = x, H(x) = x²/2. Önce x = 1’de, sonra x = 3’te üç yüksekliği küçükten büyüğe sırala.",
  strategy: "Karşılaştırmak istediğin aynı x’te bir düşey doğru düşün. Üç kesişimin y değerini oku.",
  steps: [
    { label: "Birinci kesiti oku", explanation: "x = 1’de H = 0,5, G = 1 ve F = √2. Yükseklik sırası H < G < F.", figureTitle: chartOrderTitle },
    { label: "Ortak noktayı denetle", explanation: "x = 2’de üçü de 2 olur. Kesişimden geçince ilk sırayı yeniden denetlemek gerekir." },
    { label: "İkinci kesiti oku", explanation: "x = 3’te F = √6 ≈ 2,45, G = 3 ve H = 4,5. Yükseklik sırası F < G < H." },
  ],
  answer: "x = 1’de H < G < F. x = 3’te F < G < H.",
  check: "Yatay eksende aynı x’te kal. Daha yüksekteki noktanın y değeri daha büyüktür.",
  pitfall: "Farklı x değerlerindeki yükseklikleri karşılaştırırsan aynı girdideki sıralamayı bulamazsın.",
};

export const dualPieExample: WorkedExample = {
  title: dualPieExampleTitle,
  prompt: "Adet dairesinde A, B, C açıları 108°, 72°, 180°. Kütle dairesinde aynı grupların açıları 180°, 80°, 100°. Her grupta toplar eş kütleli. Top başına kütleleri sırala.",
  strategy: "Her grup için kütle payını adet payına böl. Dairelerdeki toplamlar ortak bir katsayı olarak sıralamayı korur.",
  steps: [
    { label: "Aynı grubu iki dairede bul", explanation: "Kütle payı ile adet payını karşılaştır. İki payın da paydası 360° olduğundan açıların bölümü yeterli.", figureTitle: dualPieTitle },
    { label: "Üç oranı yaz", explanation: "A için 180/108 = 5/3, B için 80/72 = 10/9, C için 100/180 = 5/9." },
    { label: "Birim kütleleri sırala", explanation: "5/9 < 10/9 < 5/3. Ortak toplam kütle / toplam adet çarpanı pozitif olduğu için sıra korunur." },
  ],
  answer: "C < B < A.",
  check: "Modelin başlangıcında A 36 g / 12, B 16 g / 8, C 20 g / 20. Top başına 3 g, 2 g, 1 g.",
  pitfall: "Toplam kütle dilimi büyük olan grupta daha çok top bulunabilir. Grup kütlesini kendi adedine böl.",
};
