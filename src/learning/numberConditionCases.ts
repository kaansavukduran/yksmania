import type { GuideSection, WorkedExample } from "./guides/types";

export const primePairTitle = "İki çarpım aynı asal sayıyı vermeli";
export const primePairExampleTitle = "İki koşulu sağlayan üç asal sayıyı seç";
export const primePairCases = [2, 3, 5].flatMap((x) => [2, 7].filter((y) => y !== x).map((y) => {
  const fromFirst = y + 30 / x;
  const fromSecond = x + 56 / y;
  return { x, y, fromFirst, fromSecond, agrees: fromFirst === fromSecond };
}));
export const primePairTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["x", "y", "İlk eşitlikten z", "İkinci eşitlikten z", "Aynı z"],
  rows: primePairCases.map(({ x, y, fromFirst, fromSecond, agrees }) => [
    String(x), String(y), String(fromFirst), String(fromSecond), agrees ? "Evet" : "Hayır",
  ]),
};
export const primePairExample: WorkedExample = {
  title: primePairExampleTitle,
  prompt: "x, y, z farklı asal sayılar. x(z − y) = 30 ve y(z − x) = 56. Üç sayının toplamı nedir?",
  strategy: "x ve y’yi çarpımların asal bölenlerinden seç. Her çiftte iki eşitliğin aynı z’yi verip vermediğine bak.",
  steps: [
    { label: "Asal bölenleri listele", explanation: "x, 30’u böldüğünden 2, 3 veya 5 olabilir. y, 56’yı böldüğünden 2 veya 7 olabilir. x ile y birbirinden farklıdır.", figureTitle: primePairTitle },
    { label: "İki sonuçla karşılaştır", explanation: "Aynı çifti iki eşitlikte kullan. Yalnız x = 5, y = 7 için iki eşitlik de z = 13 verir." },
    { label: "Asal ve farklı olmayı denetle", explanation: "5, 7 ve 13 farklı asal sayılardır. Toplamları 25 olur." },
  ],
  answer: "25.",
  check: "5 × (13 − 7) = 30 ve 7 × (13 − 5) = 56.",
  pitfall: "Bir eşitliğe uyan z değerini ikinci eşitlikte denemeden kabul etme.",
};

export const divisionChoiceTitle = "Bir sayı iki bölme koşulunu nasıl sağlar?";
export const divisionChoiceExampleTitle = "Tanımlı işlemde olası sayıları ayır";
const decision = [
  { label: "Yalnız 2’ye bölünür", two: true, five: false },
  { label: "Yalnız 5’e bölünür", two: false, five: true },
  { label: "İkisine de bölünür", two: true, five: true },
  { label: "İkisine de bölünmez", two: false, five: false },
] as const;
export const divisionChoiceCases = decision.map(({ label, two, five }) => {
  const denominator = 5 * Number(two) + 2 * Number(five);
  const candidate = denominator ? 140 / denominator : null;
  const works = candidate !== null && Number.isInteger(candidate) && (candidate % 2 === 0) === two && (candidate % 5 === 0) === five;
  return { label, candidate, works };
});
export const divisionChoiceTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Varsayım", "Eşitliğin adayı", "Kendi koşulunu sağlar mı?"],
  rows: divisionChoiceCases.map(({ label, candidate, works }) => [
    label, candidate === null ? "Aday yok" : String(candidate), works ? "Evet" : "Hayır",
  ]),
};
export const divisionChoiceExample: WorkedExample = {
  title: divisionChoiceExampleTitle,
  prompt: "n pozitif tam sayı. n, k’ye bölünüyorsa Fₖ(n) = n/k. Bölünmüyorsa Fₖ(n) = 0. F₂(n) + F₅(n) = 14 eşitliğini sağlayan n değerlerinin toplamı nedir?",
  strategy: "2’ye ve 5’e bölünebilme durumlarını ayrı incele. Eşitlikten çıkan adayı kendi bölünebilme koşuluyla sınamayı unutma.",
  steps: [
    { label: "Yalnız biri bölüyorsa", explanation: "Yalnız 2’ye bölünüyorsa n/2 = 14 ve n = 28 olur. Yalnız 5’e bölünüyorsa n/5 = 14, aday 70. 70 aynı zamanda 2’ye bölündüğü için bu satıra uymaz.", figureTitle: divisionChoiceTitle },
    { label: "İki bölmeyi de kullan", explanation: "İkisine de bölünüyorsa n/2 + n/5 = 14. Buradan 7n/10 = 14 ve n = 20. İkisi de bölmüyorsa toplam 0 olur." },
    { label: "Geçerli adayları topla", explanation: "28 ve 20 kendi satırlarında koşulları sağlar. Toplam 48." },
  ],
  answer: "48.",
  check: "28 için 14 + 0 = 14. 20 için 10 + 4 = 14.",
  pitfall: "Eşitliği çözmekle yetinme. Her sayının doğru bölünebilme satırında olduğunu denetle.",
};
