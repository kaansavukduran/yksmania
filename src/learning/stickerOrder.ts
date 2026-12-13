import { compose021, rational021 } from "./forge021Geometry";

export const stickerOrderTitle = "Üç yıldız ekle, şeridi ikiye katla";
export type Order = "gf" | "fg";
export type Machine = "f" | "g";
export type Level = 0 | 1 | 2;
const f = { a: 1, b: 3, c: 0, d: 1 };
const g = { a: 2, b: 0, c: 0, d: 1 };
const double = { kind: "linear" as const, m: g.a, n: g.b };
export const machines = {
  f: { forward: "+3", undo: "3 çıkar", inverse: "− 3", rule: f },
  g: { forward: "×2", undo: "2’ye böl", inverse: "÷ 2", rule: g },
};

export function stickerOrder(input: number, order: Order) {
  if (!Number.isInteger(input) || input < 0 || input > 6) throw new RangeError("STICKER_COUNT");
  const { first, result } = compose021(f, double, input, order);
  const other = compose021(f, double, input, order === "gf" ? "fg" : "gf");
  if (first === null || result === null || other.result === null) throw new RangeError("STICKER_RULE");
  const inner: Machine = order === "gf" ? "f" : "g";
  const outer: Machine = inner === "f" ? "g" : "f";
  const steps = [inner, outer];
  const numbers = [input, first, result];
  const strips = ["o".repeat(input)];
  for (const step of steps) {
    const last = strips[strips.length - 1];
    strips.push(step === "f" ? last + "***" : last + last);
  }
  const name = outer + " ∘ " + inner;
  const formula = order === "gf" ? "2(x + 3) = 2x + 6" : "2x + 3";
  const inverse = `(${name})⁻¹ = ${inner}⁻¹ ∘ ${outer}⁻¹`;
  return { input, order, name, formula, numbers, steps, strips, inverse, other: other.result };
}
export type Ribbon = ReturnType<typeof stickerOrder>;

export function reverseStep(ribbon: Ribbon, level: 1 | 2, choice: Machine) {
  const current = ribbon.numbers[level];
  const inverse = rational021(machines[choice].rule, current).inverse!;
  const trial = rational021(inverse, current).value!;
  const expected = ribbon.steps[level - 1];
  const correct = choice === expected;
  const calculation = `${current} ${machines[choice].inverse} = ${String(trial).replace(".", ",")}`;
  const message = correct ? calculation + "."
    : trial === ribbon.numbers[level - 1]
      ? calculation + ". Bu sayıda sonuç tuttu. Ama 8 − 3 = 5 ve 8 ÷ 2 = 4. Her girdide son işlemi geri alan kuralı seç."
      : calculation + ". Bir önceki şeritte " + ribbon.numbers[level - 1] + " şekil var. Son yapılan işlemin tersini dene.";
  return { correct, message, trial, level: (correct ? level - 1 : level) as Level };
}

export const returnPuzzle = {
  prompt: "Gerçek sayılarda h(x) = x − 6 ve k(x) = 3x olsun. (h ∘ k)(x) = 15 olduğuna göre başlangıçtaki x kaçtır?",
  options: [
    { text: "11", why: "15’i önce 3’e böldün, sonra 6 ekledin. Oysa son işlem 6 çıkarmaktı. 11’i denersen 3 × 11 − 6 = 27 çıkar." },
    { text: "3", why: "6 çıkarmayı geri almak için 6 ekle. 3’ü denersen 3 × 3 − 6 = 3 çıkar." },
    { text: "7", why: "Önce h⁻¹ ile 15 + 6 = 21, sonra k⁻¹ ile 21 ÷ 3 = 7. İleri yönde 3 × 7 − 6 = 15." },
  ],
  correct: 2,
} as const;

export const stickerOrderSupplement = {
  title: stickerOrderTitle, figureTitle: stickerOrderTitle, appendSection: true as const,
  paragraphs: [
    "Bir şeritte x tane mavi daire var. f makinesi sona üç yıldız ekler. g makinesi o anki şeridin bir kopyasını yanına basar. Şekil sayısı için f(x) = x + 3 ve g(x) = 2x olur.",
    "Bileşke, ilk çıktıyı ikinci kurala girdi olarak verir. (g ∘ f)(x) = g(f(x)) yazdığında önce sağdaki f çalışır. Son işlem g ise başlangıca dönmek için ilk olarak g’yi geri al.",
    "Şekilleri saymak için küçük doğal sayılar seçiyoruz. İki kuralı ℝ’den ℝ’ye tanımlarsak her çıktı tek bir girdiden gelir. Her ikisi de bire bir ve örtendir. f⁻¹(y) = y − 3 ve g⁻¹(y) = y/2.",
  ],
  summary: "Kopyalamadan önce eklenen üç yıldız da kopyalanır. g ∘ f ile 2x + 6, f ∘ g ile 2x + 3 şekil elde edilir. Ters bileşkede son yapılan işlem ilk geri alınır.",
};
