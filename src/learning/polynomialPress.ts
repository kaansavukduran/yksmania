import type { WorkedExample } from "./guides/types";

export const polynomialPressTitle = "Aynı kuvvetleri alt alta getir";
export const columns = ["x²", "x", "Sabit"] as const;
export const loadingOrder: readonly number[] = [1, 2, 0];
export const topRow = [2, -3, 4] as const;
export const bottomRows = [[-2, 3, -1], [-2, 5, -1], [-2, 3, -4]] as const;

export function term(coefficient: number, index: number) {
  if (!coefficient) return "0";
  const magnitude = Math.abs(coefficient);
  const digits = magnitude === 1 && index !== 2 ? "" : String(magnitude);
  return (coefficient < 0 ? "−" : "") + digits + (index === 2 ? "" : columns[index]);
}

export function expression(values: readonly number[], order: readonly number[] = [0, 1, 2]) {
  return order.reduce((text, i) => {
    const value = values[i];
    if (!value) return text;
    if (!text) return term(value, i);
    return text + (value < 0 ? " − " : " + ") + term(Math.abs(value), i);
  }, "") || "0";
}

export function pressReading(example: number, subtract: boolean) {
  const q = bottomRows[example];
  if (!q) throw new RangeError("Geçersiz polinom seçimi.");
  const symbol = subtract ? "−" : "+";
  const totals = topRow.map((p, i) => subtract ? p - q[i] : p + q[i]);
  const first = totals.findIndex(n => n !== 0);
  const degree = first === -1 ? null : 2 - first;
  const explanation = degree === null ? "Bütün terimler birbirini götürdü. Sıfır polinomunun derecesi tanımsızdır."
    : degree === 0 ? "Yalnız sıfırdan farklı sabit terim kaldı. Derece 0."
    : degree === 1 ? "x² terimleri birbirini götürdü. En büyük üs 1. Derece 1."
    : "x² katsayısı sıfırdan farklı. Derece 2.";
  const calculations = topRow.map((p, i) => {
    const right = term(q[i], i);
    return term(p, i) + " " + symbol + " " + (q[i] < 0 ? "(" + right + ")" : right) + " = " + term(totals[i], i);
  });
  return { q, symbol, totals, degree, explanation, calculations, result: expression(totals) };
}

const example: WorkedExample = {
  title: "İki ikinci derece polinomun toplamı sabit olabilir mi?",
  prompt: "P(x) = 2x² − 3x + 4 ve Q(x) = 3x − 1 − 2x². P(x) + Q(x) toplamını ve derecesini bul.",
  strategy: "İlk yazılan terimleri toplarsan 2x² ile 3x yan yana gelir. Bunların üsleri farklı. Önce her terimi işaretiyle birlikte kendi sütununa taşı.",
  steps: [
    { label: "İkinci satırı sırala", expression: "Q(x) = −2x² + 3x − 1", explanation: "Eksi işareti 2x² ile birlikte taşınır." },
    { label: "Aynı kuvvetleri topla", expression: "2x² + (−2x²) = 0 ve −3x + 3x = 0", explanation: "Her sütunda karşıt katsayılar birbirini götürür." },
    { label: "Sabitleri birleştir", expression: "4 + (−1) = 3", explanation: "Sıfırdan farklı sabit polinomun derecesi 0’dır." },
  ],
  answer: "Toplam 3, derecesi 0.",
  check: "x = 2 için P(2) = 6 ve Q(2) = −3. Toplam 3. Bu tek değer bir kontrol sağlar. Her x için geçerli sonucu katsayıları toplayarak bulduk.",
  pitfall: "Toplamın derecesini baştaki polinomlardan okumak. Önce sıfırlanan katsayıları ayır.",
};

export const polynomialPressSupplement = {
  title: polynomialPressTitle, figureTitle: polynomialPressTitle, appendSection: true as const,
  paragraphs: [
    "3x teriminde 3 katsayıdır. x’in yazılmayan üssü 1’dir. 3x ile 2x toplanırsa 5x olur. 3x ile 2x² ise farklı kuvvetler içerir ve ayrı kalır. Yanında x olmayan sayıya sabit terim denir.",
    "Önce Q’nun terimlerini işaretleriyle yerleştir. Toplamada her sütunun katsayılarını topla. Çıkarmada Q’nun bütün terimlerinin işareti değişir. İki işlemde de üsler yerinde kalır.",
  ],
  examples: [example],
  summary: "Q(x) = 3x − 1 − 2x² ise −Q(x) = 2x² − 3x + 1. Çıkarma yaparken her terimin işaretini değiştirip topla. Sadeleştirdikten sonra katsayısı sıfırdan farklı en büyük üs dereceyi verir.",
};
