import type { WorkedExample } from "./guides/types";
import { ineq037Compound, ineq037Contains, ineq037Format, ineq037Fraction } from "./basicInequalitiesSource037Model";

export const gateTitle = "İki sınır arasına hangi sayılar sığar?";
export const initialGates = { low: 0, high: 1, lowClosed: false, highClosed: false };
export type Gates = typeof initialGates;
export const tickValues = Array.from({ length: 9 }, (_, i) => i - 4);
export const gateText = (n: number | string) => String(n).replaceAll("-", "−");

export function gateReading(bounds: Gates) {
  const { low, high, lowClosed, highClosed } = bounds;
  if (!tickValues.includes(low) || !tickValues.includes(high)) throw new RangeError("Sınırlar −4 ile 4 arasında tam sayı olmalı.");
  const model = ineq037Compound(low, 1, 0, 1, high, lowClosed, highClosed);
  const includes = (n: number) => ineq037Contains(model.intervals, ineq037Fraction(n));
  const integers = tickValues.filter(includes);
  const empty = model.intervals.length === 0;
  const middle = ineq037Fraction(low + high, 2);
  const midpoint = low < high ? gateText(ineq037Format(middle)) : null;
  const formula = [gateText(low), lowClosed ? "≤" : "<", "x", highClosed ? "≤" : "<", gateText(high)].join(" ");
  const notation = gateText(model.label);
  const integerList = integers.length ? "Tam sayılar · " + integers.map(gateText).join(", ") : "Tam sayı yok.";
  const reason = low > high ? "Alt sınır üst sınırdan büyük. İki koşulu aynı anda sağlayan sayı yok."
    : low === high ? empty ? "Sınırlar eşit. En az bir açık uç tek adayı da dışarıda bırakıyor."
      : "İki sınır da aynı sayıyı kabul ediyor. Çözüm yalnızca " + gateText(low) + "."
    : "Üçgen orta noktayı gösterir. " + midpoint + " iki sınırın arasında. Bu aralıkta sonsuz tane gerçek sayı var.";
  const label = "Alt sınır " + gateText(low) + (lowClosed ? " kapalı." : " açık.")
    + " Üst sınır " + gateText(high) + (highClosed ? " kapalı." : " açık.")
    + " Ortak bölge " + notation + ". " + reason + " " + integerList;
  return { ...bounds, formula, notation, integerList, integers, empty, midpoint, reason, label };
}

export const gateExample: WorkedExample = {
  title: "Bir aralıkta hiç tam sayı olmayabilir mi?",
  prompt: "0 < x < 1 koşulunda kaç tam sayı var? Üst uç dahil olursa hangi gerçek sayı eklenir?",
  strategy: "Sınırları tek tek dene. Ardından arada bir kesir seçerek aralığın boş olup olmadığını sına.",
  steps: [
    { label: "Sınırları dene", expression: "0 < 0 ve 1 < 1 yanlış", explanation: "Sıkı eşitsizlik eşitliği dışlar. Ardışık iki tam sayı arasında başka tam sayı bulunmaz." },
    { label: "Kesirle kontrol et", expression: "0 < 1/2 < 1", explanation: "1/2 her iki koşulu sağlar. Tam sayı olmasa da gerçek sayı olarak çözümdür." },
    { label: "Yalnız üst sınırı dahil et", expression: "0 < x ≤ 1", explanation: "Yeni aralık (0, 1] olur. Daha önce dışarıda kalan 1 eklenir. 0 dışarıda kalır." },
  ],
  answer: "İlk aralıkta tam sayı yok. Üst uç kapanınca yalnızca 1 eklenir.",
  check: "1/2 iki aralıkta da var. Ne 0 ne de 2 bu aralıklara girer.",
  pitfall: "Tam sayı bulunmayan aralığı boş küme sanmak.",
};

export const gateSupplement = {
  title: gateTitle, appendSection: true as const, figureTitle: gateTitle, examples: [gateExample],
  paragraphs: [
    "Bir aralıkta alt sınır hangi sayıdan başlayacağını, üst sınır nerede duracağını söyler. Açık uçta sınırın kendisini alma. Boş daire ve normal parantez bunu gösterir. Kapalı uçta sınırı da al. Dolu daire ve köşeli parantez kullan.",
    "Alt sınırdan sağa, üst sınırdan sola doğru ilerle. İki koşulu da sağlayan bölgeyi bul. Sınırları çakıştırırsan ortak değer ancak iki uç da kapalıysa kalır. Alt sınır üst sınırı geçerse ortak değer kalmaz.",
  ],
  summary: "Açık uçta sınır dışarıda, kapalı uçta içeridedir. İki sınırın arasındaki kesirleri de sınamadan boş küme kararı verme. İki sınır eşitse yalnız iki kapalı uç tek bir sayıyı kabul eder.",
};
