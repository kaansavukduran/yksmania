import type { GuideSection, WorkedExample } from "./guides/types";

export const divisibilityFifteenTitle = "15’e bölünebilmede iki koşulu birlikte denetle";
export const divisibilityFifteenExampleTitle = "28□ sayısında 15’e bölüneni bul";
export const divisibilityPrefixes = [28, 24] as const;

export function divisibilityFifteen(prefix: number, lastDigit: number) {
  const value = prefix * 10 + lastDigit;
  const digitSum = Math.floor(prefix / 10) + prefix % 10 + lastDigit;
  const byThree = digitSum % 3 === 0;
  const byFive = lastDigit === 0 || lastDigit === 5;
  return { value, digitSum, byThree, byFive, byFifteen: byThree && byFive };
}

const status = (value: boolean) => value ? "Sağlar" : "Sağlamaz";

export const divisibilityFifteenTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Sayı", "3’e bölünebilme", "5’e bölünebilme", "15’e bölünebilme"],
  rows: [[24, 0], [24, 3], [24, 5], [24, 7], [28, 5]].map(([prefix, digit]) => {
    const { value, byThree, byFive, byFifteen } = divisibilityFifteen(prefix, digit);
    return [String(value), status(byThree), status(byFive), status(byFifteen)];
  }),
};

export const divisibilityFifteenExample: WorkedExample = {
  title: divisibilityFifteenExampleTitle,
  prompt: "28□ üç basamaklı bir sayı. Sayının 15’e tam bölünmesi için kutuya hangi rakam yazılmalıdır?",
  strategy: "Önce son basamağın iki adayını bul. Sonra her adayda rakam toplamını denetle.",
  steps: [
    { label: "5’in koşulunu uygula", explanation: "Son basamak 0 veya 5 olabilir. Öteki rakamlar 5 koşulunda elenir.", figureTitle: divisibilityFifteenTitle },
    { label: "3’ün koşuluyla ayır", explanation: "280’in rakam toplamı 10. 285’in rakam toplamı 15. Yalnız 15, 3’e tam bölünür." },
    { label: "İki koşulu bir araya getir", explanation: "3 ve 5’in ortak böleni yalnız 1. Sayı ikisine de bölündüğünde 15’e de tam bölünür." },
  ],
  answer: "Kutudaki rakam 5’tir. Sayı 285.",
  check: "285 = 15 × 19. 280’in 15’e bölümünden 10 kalır.",
  pitfall: "Son basamağı 0 veya 5 görmek 5 koşulunu sağlar. 3 koşulunu ayrıca denetle.",
};
