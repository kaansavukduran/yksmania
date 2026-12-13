import type { WorkedExample } from "./guides/types";

export const slopeRulerTitle = "İki nokta arasında eğim ve uzaklık";
export type GridPoint = { x: number; y: number };
export const slopeStart = { A: { x: -2, y: 2 }, B: { x: 2, y: -1 } };
export const gridMarks = [-3, -2, -1, 0, 1, 2, 3];
export const signed = (n: number) => String(n).replace("-", "−");
const bracket = (n: number) => n < 0 ? "(" + signed(n) + ")" : signed(n);
const delta = (b: number, a: number) => signed(b) + " − " + bracket(a) + " = " + signed(b-a);

function fraction(dy: number, dx: number) {
  let a = Math.abs(dy), b = Math.abs(dx);
  while (b) [a, b] = [b, a % b];
  const d = Math.abs(dx) / a;
  return signed(dy * Math.sign(dx) / a) + (d > 1 ? "/" + d : "");
}

export function slopeRuler({ A, B }: typeof slopeStart) {
  if (![A.x, A.y, B.x, B.y].every(v => gridMarks.includes(v))) throw new RangeError("Nokta kareli düzlemin dışında.");
  const dx = B.x - A.x, dy = B.y - A.y;
  const squared = dx ** 2 + dy ** 2;
  const distance = Math.sqrt(squared);
  const slope = dx === 0 ? null : fraction(dy, dx);
  const triangle = dx !== 0 && dy !== 0;
  const length = triangle
    ? "√(" + Math.abs(dx) + "² + " + Math.abs(dy) + "²) = √" + squared + (Number.isInteger(distance) ? " = " + distance : "")
    : String(distance);
  const incline = squared === 0 ? "İki nokta çakışıyor. Tek bir doğru ve dolayısıyla tek bir eğim belirlenemez."
    : dx === 0 ? "Düşey doğru. x = " + signed(A.x) + ". Yatay değişim sıfır olduğundan eğim tanımsız."
    : dy === 0 ? "Yatay doğru. y = " + signed(A.y) + ". Eğim 0, çünkü düşey değişim yok."
    : "Eğim = " + signed(dy) + " ÷ " + bracket(dx) + " = " + slope + ". Sağa doğru gidince doğru " +
      (dx * dy > 0 ? "yükselir." : "alçalır.");
  return {
    A, B, dx, dy, slope, distance, triangle, incline, length,
    changes: "Δx = " + delta(B.x, A.x) + " ve Δy = " + delta(B.y, A.y),
    points: "A(" + signed(A.x) + "; " + signed(A.y) + ") ve B(" + signed(B.x) + "; " + signed(B.y) + ")",
  };
}

const example: WorkedExample = {
  title: "İki durak arasındaki kuş uçuşu uzaklık",
  prompt: "Kareli haritada her kare kenarı 1 km. A(−2; 2) ile B(2; −1) arasındaki düz yol kaç km? Haritada AB doğrusunun eğimi nedir?",
  strategy: "Önce yatay, ardından düşey ilerle. Bu iki hareketin uzunlukları dik kenarları, iki durağı birleştiren yol hipotenüsü verir.",
  steps: [
    { label: "Yönü izle", expression: "Δx = 2 − (−2) = 4, Δy = −1 − 2 = −3", explanation: "İkinci durak ilkine göre 4 kare sağda, 3 kare aşağıda." },
    { label: "Doğrudan git", expression: "|AB| = √(4² + 3²) = 5 km", explanation: "Dik kenarların toplamı 7 km. Düz yol daha kısa." },
    { label: "Eğimi hesapla", expression: "m = Δy / Δx = −3/4", explanation: "Sağa ilerledikçe y azalır. Düşey farkın eksi işaretini koru." },
  ],
  answer: "Kuş uçuşu uzaklık 5 km, eğim −3/4.",
  check: "B’den A’ya dönünce iki fark da işaret değiştirir. 3 ÷ (−4) = −3/4. Karelerin toplamı da yine 25.",
  pitfall: "3/4 sonucunu bulduysan aşağı yönü unutmuş olabilirsin. Uzunluk 3 km, düşey değişim −3 km.",
};

export const slopeRulerSupplement = {
  title: slopeRulerTitle, figureTitle: slopeRulerTitle, appendSection: true as const, examples: [example],
  paragraphs: [
    "A’dan B’ye giderken x yatay konumu, y düşey konumu gösterir. Δ işareti değişim demektir. Her iki eksende de B’nin değerinden A’nın değerini çıkar.",
    "Önce yatay, sonra düşey ilerle. İki fark da sıfırdan farklıysa bir dik üçgen oluşur. Dik kenarların uzunlukları |Δx| ve |Δy| olur. Pisagor bağıntısı iki nokta arasındaki uzaklığı verir.",
    "Eğim, yatayda bir birim sağa gidince y’nin ne kadar değiştiğini anlatır. Δy’yi Δx’e bölerken yönleri koru. B’yi önce A’nın bir kare yukarısına, sonra A ile aynı noktaya taşı. Bu iki durumda hangi bilgi değişiyor?",
  ],
  summary: "Uzaklık √(Δx² + Δy²). Δx sıfırdan farklıysa eğim Δy/Δx. Farklı iki noktanın x değerleri eşitse doğru düşey ve eğim tanımsız. Noktalar çakışınca uzaklık 0 ve tek bir doğru belirlenemez.",
};
