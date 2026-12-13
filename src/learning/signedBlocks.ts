import type { WorkedExample } from "./guides/types";
import { numberKind, sequence } from "./mathModels";

export const signedTitle = "Negatif sayılar toplamın tekliğini değiştirir mi?";
export const runTitle = "Bir blok daha ekleyince toplam tek mi olur?";
export type BlockSet = { start: number; count: number; step: 1 | 2 };
export const starts = {
  sign: { start: -3, count: 3, step: 1 },
  run: { start: -3, count: 4, step: 2 },
} as const;
export const signedText = (value: number) => String(value).replace("-", "−");

export function readBlocks({ start, count, step }: BlockSet) {
  if (!Number.isInteger(start) || start < -6 || start > 3 || !Number.isInteger(count)
    || count < 1 || count > 7 || (step !== 1 && step !== 2)) throw new RangeError("Blok sınırları dışında.");
  const { terms, last, sum } = sequence(start, count, step);
  const blocks = terms.map(n => ({
    n, sign: Math.sign(n), pairs: Math.floor(Math.abs(n) / 2), odd: numberKind(n).parity === "Tek",
  }));
  const oddIndexes = blocks.flatMap((b, i) => b.odd ? [i] : []);
  const { sign, parity } = numberKind(sum);
  const next = last + step;
  const equation = terms.map((n, i) => !i ? signedText(n)
    : (n < 0 ? " − " : " + ") + Math.abs(n)).join("") + " = " + signedText(sum);
  const proof = oddIndexes.length === 0 ? "Her terim ikili gruplara ayrılıyor. Artan birim yok."
    : oddIndexes.length % 2 === 1 ? "Teklerden kalan birimler eşleşince bir birim artıyor. Toplam tek."
    : "Teklerden kalan birimler de ikişer eşleşiyor. Toplam çift.";
  const description = blocks.map(b => signedText(b.n) + " için " + b.pairs + " çift"
    + (b.odd ? (b.n < 0 ? " ve bir eksi birim." : " ve bir artı birim.") : ".")).join(" ")
    + " Toplam " + signedText(sum) + " (" + parity + ").";
  return { blocks, oddIndexes, sum, sign, parity, equation, proof, next, description };
}

const signedExample: WorkedExample = {
  title: "Sıfır eklendiğinde çiftlik korunur",
  prompt: "−3, −2 ve −1 toplamına önce 0, sonra 1 eklenirse hangi adımda sonuç tek olur?",
  strategy: "Tek terimlerin her birinden artan birimleri eşleştir. İşareti ayrıca kontrol et.",
  steps: [
    { label: "İlk üç terim", expression: "−3 − 2 − 1 = −6", explanation: "−3 ve −1 tek. Artan iki eksi birimin toplamı −2 olduğu için sonuç çift." },
    { label: "Sıfırı ekle", expression: "−6 + 0 = −6", explanation: "0 çift bir tam sayıdır. Toplam değişmedi." },
    { label: "Biri ekle", expression: "−6 + 1 = −5", explanation: "Tek bir birim eklendiğinde sonuç tek olur. İşaret hâlâ negatif." },
  ],
  answer: "1 eklendiğinde toplam −5 olur. Bu sayı tek ve negatiftir.",
  check: "−5 = 2 × (−3) + 1 biçiminde yazılabilir.",
  pitfall: "Sıfırı işaretsiz olduğu için tek veya çift sınıflamasının dışında bırakmak.",
};
const runExample: WorkedExample = {
  title: "Ardışık dört tek sayıdan beşine",
  prompt: "−3 ile başlayan ardışık dört tek sayının toplamı ne olur? Beşinci tek sayıyı ekleyince toplamın tekliği değişir mi?",
  strategy: "Her adımda 2 artır. Karşıt sayıları eşleştirip kalan terimi bul.",
  steps: [
    { label: "Terimleri yaz", expression: "−3, −1, 1, 3", explanation: "Sıfır tek olmadığı için −1’den sonra 1 gelir." },
    { label: "Karşıtları eşleştir", expression: "(−3 + 3) + (−1 + 1) = 0", explanation: "Dört tek sayı çift toplam verdi. Sıfır ne pozitif ne negatiftir." },
    { label: "Bir terim daha ekle", expression: "0 + 5 = 5", explanation: "5 sayısında iki ikili ve bir artan birim var. Eklenince toplam tek olur." },
  ],
  answer: "İlk toplam 0 ve çift, yeni toplam 5 ve tektir.",
  check: "İlk ve son terimlerin ortalaması (−3 + 5) ÷ 2 = 1. Beş terim için 5 × 1 = 5.",
  pitfall: "Adım 2 olduğu için bütün toplamların çift olacağını düşünmek.",
};

export const signedSupplement = {
  title: signedTitle, appendSection: true as const, figureTitle: signedTitle, examples: [signedExample],
  paragraphs: [
    "Bir tam sayı iki eşit gruba ayrılabiliyorsa çifttir. Negatif sayılarda da birimleri ikişer ayırabilirsin. −3, bir eksi ikili ve bir eksi birimden oluşur. 3 ise bir artı ikili ve bir artı birimden oluşur. İkisi de tektir.",
    "İki tek sayıdan artan birimler birlikte −2, 0 veya 2 eder. Üçü de çifttir. Bu yüzden toplamın tekliğini belirlemek için tek terimleri sayman yeter. İşareti bulmak için toplamı hesapla.",
  ],
  summary: "Tek sayıda tek terim varsa toplam tek, çift sayıda tek terim varsa toplam çifttir. Negatif işaret bu kuralı değiştirmez. 0 da çifttir.",
};
export const runSupplement = {
  title: runTitle, appendSection: true as const, figureTitle: runTitle, examples: [runExample],
  paragraphs: [
    "Ardışık tam sayıları yazarken her adımda 1 artırırsın. Bu yüzden bir tek, bir çift sayı gelir. Adım 2 olursa tekten başlarsan hep tek, çiftten başlarsan hep çift terimler yazarsın.",
    "Sıradaki terimi eklemeden önce onun tek mi çift mi olduğunu bul. Eklenen terim tekse toplamın tekliği değişir. Çiftse toplamın tekliği aynı kalır. Burada adım ile eklenen terimi birbirinden ayır.",
  ],
  summary: "Yeni bir terim eklerken tek olan terim toplamın tekliğini değiştirir, çift olan korur. Adım 2 ve ilk terim tekse her yeni terimde toplam tek ile çift arasında değişir. İlk terim çiftse toplam hep çifttir.",
};
