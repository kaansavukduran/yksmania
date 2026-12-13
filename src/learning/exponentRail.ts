import {
  power039Divide, power039Format, power039Fraction, power039ScientificInput,
  type Power039Fraction,
} from "./powersSource039Model";

export const exponentRailTitle = "Üssü değiştir, katsayıyla sonucu izle";
export const exponentRailSupplement = {
  title: exponentRailTitle,
  figureTitle: exponentRailTitle,
  appendSection: true as const,
  paragraphs: [
    "3,2 × 10⁻¹ ifadesinde 3,2 katsayı, −1 ise 10’un üssüdür. 10⁻¹, 1/10 demektir. 3,2’yi 10’a böldüğünde 0,32 elde edersin.",
    "Katsayıyı koruyarak üssü bir artır. Her rakam bir basamak sola gidince değeri on katına çıkar. Sonra sayıyı sabit tutmayı dene. Bu kez hangi satırdaki rakamlar ters yöne kayıyor?",
  ],
  summary: "Yeni üsten eski üssü çıkar. Üs −1’den 1’e çıkarsa fark 2, çarpan 10² = 100 olur. Aynı sayıyı yazmak için katsayıyı bu çarpana böl. Standart bilimsel gösterimde katsayının mutlak değeri en az 1 ve 10’dan küçüktür.",
  recall: [{
    prompt: "Pozitif katsayı sabitken üs −3’ten −1’e çıkarsa değer nasıl değişir?",
    answer: "Üs farkı −1 − (−3) = 2. Değer 10² yani 100 katına çıkar. İki üs de negatif olsa bile üs arttıkça bu pozitif sayı büyür.",
  }],
};

export const railPowers = [-3, -2, -1, 0, 1, 2, 3];
export type RailHold = "coefficient" | "value";
export const railTasks = [
  { digitPair: 32, start: -1 },
  { digitPair: 64, start: 0 },
] as const;
export type RailTask = typeof railTasks[number];

function scaled(coefficient: Power039Fraction, exponent: number) {
  const result = power039ScientificInput(coefficient, exponent);
  if (!result.ok) throw new RangeError(result.reason);
  return result;
}
function ratio(a: Power039Fraction, b: Power039Fraction) {
  const result = power039Divide(a, b);
  if (!result.ok) throw new RangeError(result.reason);
  return result.value;
}

// Seven possible powers and two nonzero digits fit in nine places.
// The rails share one decimal position: column 3 is always the units digit.
export function digitRail(value: Power039Fraction) {
  const numerator = value.n * 100000n;
  if (numerator <= 0n || numerator % value.d !== 0n || numerator / value.d >= 1000000000n)
    throw new RangeError("Sayı basamak cetvelinin dışında.");
  const digits = String(numerator / value.d).padStart(9, "0");
  const whole = digits.slice(0, 4).replace(/^0+(?=\d)/, "");
  const fraction = digits.slice(4).replace(/0+$/, "");
  return { digits, first: digits.search(/[1-9]/), decimal: whole + (fraction ? "," + fraction : "") };
}

export function raised(exponent: number) {
  return [...String(exponent)].map(key => key === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(key)]).join("");
}

export function exponentFrame(task: RailTask, exponent: number, hold: RailHold) {
  if (!railPowers.includes(exponent)) throw new RangeError("Üs −3 ile 3 arasında bir tam sayı olmalı.");
  const base = power039Fraction(task.digitPair, 10);
  const initial = scaled(base, task.start).value;
  const step = exponent - task.start;
  const factor = scaled(power039Fraction(1), step).value;
  const coefficient = hold === "coefficient" ? base : ratio(base, factor);
  const { value, normalized } = scaled(coefficient, exponent);
  if (normalized.kind === "zero") throw new RangeError("Sıfırın standart bilimsel gösterimi yoktur.");
  const top = digitRail(coefficient);
  const bottom = digitRail(value);
  const changedBy = power039Format(ratio(value, initial));
  const start = digitRail(base).decimal + " × 10" + raised(task.start) + " = " + digitRail(initial).decimal;
  const equation = top.decimal + " × 10" + raised(exponent) + " = " + bottom.decimal;
  const standard = normalized.exponent === exponent;
  const factorText = power039Format(factor);
  const explanation = !step ? "Başlangıç üssündesin. İki değer de aynı kaldı."
    : hold === "coefficient"
      ? "Katsayı sabit. Alttaki rakamlar " + Math.abs(step) + " basamak " + (step > 0 ? "sola" : "sağa") +
        " kaydı. Sayı başlangıç değerinin " + changedBy + " katı oldu."
      : "Sayı sabit. Üstteki rakamlar " + Math.abs(step) + " basamak " + (step > 0 ? "sağa" : "sola") +
        " kaydı. Sayının aynı kalması için katsayı " + (step > 0 ? "başlangıçtaki katsayının 1/" + factor.n + " katına indi." : factor.d + " katına çıktı.");
  return {
    top, bottom, start, step, exponent, equation, explanation, changedBy, standard, factorText,
    normalized: digitRail(normalized.coefficient).decimal + " × 10" + raised(normalized.exponent),
    difference: exponent + " − " + (task.start < 0 ? "(" + task.start + ")" : task.start) + " = " + step,
  };
}
