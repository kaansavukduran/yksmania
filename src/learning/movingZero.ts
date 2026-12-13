import { abs038Distances } from "./absoluteValueSource038Model";

export const movingZeroTitle = "Cetvelin sıfırını kaydır, uzaklığı ölç";
export const anchors = { a: -2, b: 4, low: -5, high: 6 } as const;
export const signed = (n: number) => String(n).replace("-", "−");

export function readRuler(shift: number) {
  const { a, b, low, high } = anchors;
  if (!Number.isInteger(shift) || shift < low || shift > high) throw new RangeError("RULER_POSITION");
  const measure = abs038Distances(a, b, shift, 1, b - a);
  const left = a - shift;
  const right = b - shift;
  const first = measure.first.n;
  const second = measure.second.n;
  const sum = measure.total.n;
  const gap = measure.gap;
  const outside = measure.outsideDistance.n;
  const position = shift < a ? "A’nın solunda" : shift > b ? "B’nin sağında"
    : shift === a ? "A ile çakışıyor" : shift === b ? "B ile çakışıyor" : "iki işaretin arasında";
  const explanation = outside
    ? `Sıfır ${position}. A’dan sıfıra, oradan B’ye gidersen dışarıdaki ${outside} birimi iki kez geçersin. Bu yüzden ${sum} = ${gap} + 2 × ${outside}.`
    : `Sıfır ${position}. A’dan sıfıra, sonra B’ye giderken geri dönmezsin. İki uzunluğun toplamı doğrudan ölçtüğün uzaklığa eşittir.`;
  const distance = `|B − A| = |${signed(right)} − ${left < 0 ? "(" + signed(left) + ")" : left}| = ${gap}`;
  const viaZero = `|A| + |B| = ${first} + ${second} = ${sum}`;
  return { shift, left, right, first, second, gap, sum, outside, distance, viaZero, explanation };
}

export const rulerTask = {
  prompt: "Başka bir cetvelde iki sabit işaretin koordinatları 2 ve 9. Cetveli 4 birim sağa kaydırıyorsun. Yeni koordinatlar ve işaretler arasındaki uzaklık nedir?",
  options: [
    { label: "6 ve 13, uzaklık 7", why: "Cetvel sağa gidince işaretler sıfırın soluna doğru kaymış görünür. Her iki okumadan da aynı miktarı çıkar." },
    { label: "−2 ve 5, uzaklık 3", why: "Koordinatları doğru okudun. Sıfırın iki yanında kalan uzunlukları birleştirirken ikisini de hesaba kat." },
    { label: "−2 ve 5, uzaklık 7", why: "2 − 4 = −2 ve 9 − 4 = 5. İki okumadan aynı sayı çıktığı için |5 − (−2)| = |9 − 2| = 7." },
    { label: "−2 ve 5, uzaklık 11", why: "Başlangıçta sıfırdan geçen yolun uzunluğunu buldun. İki işaret de sıfırın sağındayken aralarındaki mesafeyi doğrudan ölç." },
  ],
  correct: 2,
} as const;

export const movingZeroSupplement = {
  title: movingZeroTitle, figureTitle: movingZeroTitle, appendSection: true as const,
  paragraphs: [
    "Masadaki iki işaret sabit. Altlarındaki cetveli sağa kaydır. Cetvelin yönü ve birim uzunluğu aynı kalırken işaretlerin karşısına hangi sayılar geliyor?",
    "Önce A’dan B’ye doğrudan git. Sonra A’dan cetvelin sıfırına, oradan B’ye git. İkinci yol hangi konumlarda daha uzun? İki koordinatın farkının mutlak değeriyle sıfıra uzaklıkların toplamını karşılaştır.",
  ],
  summary: "Aynı iki işaretin koordinatlarından aynı miktar çıkınca aralarındaki uzaklık değişmez. Sıfır iki işaretin arasında veya birinin üzerindeyse sıfıra uzaklıkların toplamı da bu uzunluğu verir.",
};
