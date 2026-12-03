import type { GuideSection, WorkedExample } from "./guides/types";

export const quotientPrimeTitle = "Kesirde kalan asal üsleri ayrı ayrı takip et";
export const factorialMultipleTitle = "EKOK için önce ortak faktöriyeli dışarı al";

export const primeFactors = [
  { prime: 2, first: 2, second: 3, bottomBase: 2, bottomFixed: 0 },
  { prime: 3, first: 2, second: 0, bottomBase: 1, bottomFixed: 0 },
  { prime: 5, first: 2, second: 0, bottomBase: 0, bottomFixed: 1 },
] as const;
export const primeLedger = (power: number) => primeFactors.map(({ prime, first, second, bottomBase, bottomFixed }) => {
  const numerator = first + second;
  const denominator = bottomBase * power + bottomFixed;
  return { prime, numerator, denominator, exponent: numerator - denominator };
});
export function quotientValue(power: number) {
  const rows = primeLedger(power);
  const numerator = rows.reduce((value,row) => value * row.prime ** Math.max(0,row.exponent), 1);
  const denominator = rows.reduce((value,row) => value * row.prime ** Math.max(0,-row.exponent), 1);
  return { rows, numerator, denominator };
}

export const primeBaseTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Çarpan", "Asal kuvvetler"],
  rows: [["30²", "2² · 3² · 5²"], ["8", "2³"], ["12ᵏ", "2²ᵏ · 3ᵏ"], ["5", "5¹"]],
};

export function factorialMultiple(n: number) {
  const common = Array.from({ length: n - 1 }, (_, index) => index + 1).reduce((product, value) => product * value, 1);
  const left = n + 1;
  const right = n ** 2;
  return { common, left, right, first: left * common, second: right * common, lcm: left * right * common };
}

export const quotientPrimeExample: WorkedExample = {
  title: "Kesrin tam sayı kalacağı en büyük üssü bul",
  prompt: "30² · 8 / (12ᵏ · 5) tam sayı olacak. k pozitif tam sayı. k için en büyük değer kaç ve o durumda kesrin değeri ne?",
  strategy: "Her asalı ayrı izle. Paydadaki her asalın üssünü paydaki eş asalın üssünden çıkar.",
  steps: [
    { label: "Bütün tabanları asallara ayır", explanation: "30 = 2 · 3 · 5 ve 8 = 2³. Paydada 12 = 2² · 3 ve ayrıca bir 5 var.", figureTitle: quotientPrimeTitle },
    { label: "Tam sayı koşulunu her sütuna yaz", explanation: "2’nin kalan üssü 5−2k, 3’ün kalan üssü 2−k olur. İkisi de en az sıfır olmalı. 5’in kalan üssü sabit 1.", expression: "5−2k ≥ 0 ve 2−k ≥ 0" },
    { label: "Sınırdaki değeri dene", explanation: "k=2 olursa 2¹ · 3⁰ · 5¹ = 10. k=3 olursa 5/(2 · 3) ortaya çıkar. Sonraki k değerlerinde payda daha da büyür.", expression: "k = 2 ⇒ 10" },
  ],
  answer: "k en çok 2 ve kesir bu durumda 10.",
  check: "30² · 8 = 7200. 12² · 5 = 720. Bölüm 10.",
  pitfall: "Asal üsler birbirinin eksiğini kapatmaz. 2 eksikse payda bir 2 çarpanı kalır; paydaki 5 bunu gidermez.",
};

export const factorialMultipleExample: WorkedExample = {
  title: "İki faktöriyelli ifadenin EKOK’unu çarpanlarına ayır",
  prompt: "A = 6! + 5! ve B = 7! − 6!. A ve B’nin en küçük ortak katı kaçtır?",
  strategy: "Önce iki ifadede ortak olan 5!’i ayır. Kalan katsayıların aralarında asal olup olmadığını kontrol et.",
  steps: [
    { label: "A ifadesinde 5!’i ayır", explanation: "6! = 6 · 5!. Bir 5! daha eklenince toplam 7 · 5! olur.", expression: "A = 7 · 5!", figureTitle: factorialMultipleTitle },
    { label: "B ifadesinde aynı ortak parçaya gel", explanation: "7!−6!=(7−1)·6!. 6!’i bir daha açınca 36·5! olur.", expression: "B = 36 · 5!" },
    { label: "Katsayıları ve ortak parçayı birleştir", explanation: "7 ve 36 aralarında asal. Katsayıların EKOK’u 252. Ortak 5! bir kez çarpılır.", expression: "EKOK(A,B) = 252 · 120 = 30.240" },
  ],
  answer: "30.240",
  check: "A=840 ve B=4.320. 30.240 / 840 = 36, 30.240 / 4.320 = 7.",
  pitfall: "İki sayıyı doğrudan çarparsan ortak 5!’i iki kez alırsın. EKOK’ta ortak parça bir kez kullanılır.",
};
