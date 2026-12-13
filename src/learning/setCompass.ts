import type { WorkedExample } from "./guides/types";
import { numberKind, numberSets } from "./mathModels";
import { r035, r035DecimalInfo, r035Text } from "./rationalSource035Model";

export const setCompassTitle = "Kesirle karekökü aynı doğruya yerleştir";
export const divisors = [2, 3, 4, 0] as const;
export const roots = [2, 3, 5, 9, 0, 4, -4] as const;
const irrationals = { id: "I", symbol: "ℚ′", name: "İrrasyonel" };
const print = (n: string | number) => String(n).replace("-", "−");

export interface Location {
  expression: string;
  value: number | null;
  steps: string[];
  sets: { id: string; name: string; symbol: string }[];
  parts?: number;
  triangle?: { height: number; heightLabel: string; length: number };
}

function rationalSets(integer: boolean, value: number) {
  return numberSets.filter(set => {
    if (set.id === "N") return integer && value >= 0;
    if (set.id === "Z") return integer;
    return true;
  });
}

export function fractionPoint(n: number, d: (typeof divisors)[number]): Location {
  if (!Number.isInteger(n) || Math.abs(n) > 8 || !divisors.includes(d)) throw new RangeError("Kesir çizim sınırının dışında.");
  const expression = print(n) + "/" + d;
  if (d === 0) return {
    expression, value: null, sets: [],
    steps: [n === 0 ? "0/0 için tek bir sonuç seçilemez. Her sayının sıfırla çarpımı sıfırdır."
      : "Hiçbir sayıyı sıfırla çarparak " + print(n) + " elde edemezsin.",
      "Sıfıra bölme tanımsız. Doğruda bir nokta işaretlenemez."],
  };
  const exact = r035(n, d);
  const reduced = print(r035Text(exact));
  const decimal = r035DecimalInfo(exact);
  const value = n / d;
  const sets = rationalSets(exact.d === 1n, value);
  const move = n === 0 ? "Pay sıfır. Başlangıç noktasında kal."
    : "Bir birimi " + d + " eş parçaya ayır. Sıfırdan " + (n < 0 ? "sola " : "sağa ") + Math.abs(n) + " küçük adım git.";
  const equation = [expression, reduced, print(decimal.display)].filter((s, i, all) => all.indexOf(s) === i).join(" = ");
  const reason = exact.d !== 1n ? "Sadeleşmiş kesrin paydası " + exact.d + ". Sonuç rasyonel, fakat tam sayı olamaz."
    : value < 0 ? "Sonuç negatif tam sayı. Doğal sayılar sıfırdan başladığı için ℕ dışında kalır."
    : value === 0 ? "Sıfır doğal sayıdır. Ne pozitiftir ne de negatiftir."
    : "Sonuç pozitif bir tam sayı. İçerme ilişkisiyle dört kümeye de girer.";
  return {
    expression, value, sets, parts: d,
    steps: [move, equation + (decimal.repeat ? ". Parantezdeki basamak sürekli tekrar eder." : ""), reason],
  };
}

export function rootPoint(n: (typeof roots)[number]): Location {
  if (!roots.includes(n)) throw new RangeError("Karekök çizim sınırının dışında.");
  if (n < 0) return {
    expression: "√(−4)", value: null, sets: [],
    steps: ["Bir gerçek sayının karesi negatif olamaz. Karesi −4 olan gerçek sayı yok.",
      "Eksi işareti kökün dışına çıkarsa ifade değişir. −√4 = −2 gerçek bir sayıdır."],
  };
  const expression = "√" + n;
  const value = Math.sqrt(n);
  const k = Math.floor(value);
  if (k*k === n) return {
    expression, value, sets: rationalSets(true, k),
    steps: [k + "² = " + n + " olduğundan " + expression + " = " + k + ".",
      "Karekök işareti negatif olmayan kökü seçer. Burada sonuç doğal sayıdır."],
  };
  const height = Math.sqrt(n - 1);
  const vertical = n === 3 ? "√2" : String(height);
  const decimal = value.toFixed(3).replace(".", ",");
  return {
    expression, value, sets: [irrationals, ...numberSets.filter(s => s.id === "R")],
    triangle: { height, heightLabel: vertical, length: value },
    steps: [
      "Dik kenarlar 1 ve " + vertical + " birim." + (n === 3 ? " Dik kenar için √2 çiziminde bulduğun uzunluğu kullan." : "")
        + " Pisagor bağıntısıyla hipotenüsün karesi 1 + " + (n - 1) + " = " + n + ".",
      "Pergelin sivri ucunu sıfırda tut. Hipotenüs uzunluğunu değiştirmeden diğer ucu doğruya indir.",
      k + "² < " + n + " < " + (k + 1) + "² olduğu için " + k + " < " + expression + " < " + (k + 1)
        + ". " + expression + " ≈ " + decimal + ". Bu ondalık değer yuvarlanmıştır.",
      n + " tam kare olmayan pozitif bir tam sayı. Karekökü irrasyoneldir.",
    ],
  };
}

export const axisX = (x: number) => 180 + x * 40;
export function compassTip(triangle: NonNullable<Location["triangle"]>, progress: number) {
  if (progress < 0 || progress > 100 || !Number.isFinite(progress)) throw new RangeError("Dönüş aralığı 0–100.");
  const angle = Math.atan2(triangle.height, 1) * (1 - progress / 100);
  return {
    x: triangle.length * Math.cos(angle),
    y: triangle.length * Math.sin(angle),
  };
}

export function pointSummary(point: Location) {
  if (point.value === null) return point.expression + " için gerçek sayı doğrusunda nokta yok.";
  return point.expression + " · " + numberKind(point.value).sign + " · " + point.sets.map(s => s.symbol + " " + s.name).join(", ");
}

export const compareRoot: WorkedExample = {
  title: "√2 mi, 3/2 mi daha sağda?",
  prompt: "Pozitif iki sayıdan √2 ile 3/2’yi yuvarlama yapmadan sırala ve ait oldukları kümeleri yaz.",
  strategy: "İki sayı da pozitif. Büyük olanın karesi de büyüktür.",
  steps: [
    { label: "Kareleri al", explanation: "√2’nin karesi 2. Kesrin karesini alırken hem payı hem paydayı karesine yükselt.", expression: "(3/2)² = 9/4" },
    { label: "Eşit paydada karşılaştır", explanation: "2 sayısını 8/4 olarak yaz. Dörtte sekiz, dörtte dokuzdan küçük.", expression: "8/4 < 9/4" },
    { label: "Kümelere dön", explanation: "2 tam kare olmadığı için √2 irrasyonel. 3/2 ise iki tam sayının paydası sıfır olmayan oranı." },
  ],
  answer: "√2 < 3/2. Sağdaki 3/2 sayısı ℚ ve ℝ içinde, √2 ise ℚ′ ve ℝ içindedir.",
  check: "1,414… < 1,5. Karelerle bulduğun sıralama çizimdeki konumlara uyuyor.",
  pitfall: "Negatif sayılarda kare almak sıralamayı tersine çevirebilir. Önce işaretleri denetle.",
};

export const setCompassSupplement = {
  title: setCompassTitle, figureTitle: setCompassTitle, appendSection: true as const,
  paragraphs: [
    "Her gerçek sayı ℝ üzerinde bir noktaya karşılık gelir. Sağdaki nokta daha büyüktür. ℕ doğal sayıları, ℤ tam sayıları, ℚ rasyonel sayıları gösterir. ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. Örneğin 6/3 = 2 dört kümeye de girer.",
    "Gerçek sayılar içinde ℚ dışında kalanlara irrasyonel denir. Bu kümeyi ℚ′ ile gösteririz. Sade bir kesrin karesi tam sayıysa paydasının karesi 1 olmalı. Çünkü aralarında asal olan pay ile paydanın kareleri de aralarında asaldır. Bu yüzden tam kare olmayan pozitif bir tam sayının karekökü kesir olarak yazılamaz.",
  ],
  summary: "Sayı doğrusunda tek nokta birden çok kümeye ait olabilir. Kesri sadeleştir. Kök içinde tam kare varsa önce karekökü bul. Yuvarlanmış değerden küme kararı verme.",
  examples: [compareRoot],
  recall: [{ prompt: "√9 ile 9/3 farklı kümelerde mi?", answer: "İkisi de 3 eder. İkisi de ℕ, ℤ, ℚ ve ℝ içindedir." }],
};
