import type { GuideSection, WorkedExample } from "./guides/types";

export const mirrorLetterTitle = "Aynadaki harfleri birer kez say";
export const mirrorLetterExampleTitle = "Beş harf için iki sıra, üç bağımsız seçim";
export const mirrorLetterFirst = ["Sesli başla", "Sessiz başla"] as const;

export function mirrorLetterCount(vowels: number, consonantFirst: boolean) {
  const consonants = 3;
  const outer = consonantFirst ? consonants : vowels;
  const inner = consonantFirst ? vowels : consonants;
  const outerType = consonantFirst ? "Sessiz" : "Sesli";
  const innerType = consonantFirst ? "Sesli" : "Sessiz";
  return { outer, inner, outerType, innerType, count: outer * inner * outer };
}

export const mirrorLetterTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Başlangıç", "1 ve 5", "2 ve 4", "3", "Diziliş"],
  rows: mirrorLetterFirst.map((label, step) => {
    const row = mirrorLetterCount(2, step === 1);
    return [label, String(row.outer), String(row.inner), String(row.outer), String(row.count)];
  }),
};

export const mirrorLetterExample: WorkedExample = {
  title: mirrorLetterExampleTitle,
  prompt: "A ve E sesli, K, M ve R sessiz harfler. Harfler tekrar kullanılabilir. Beş harflik diziliş iki yönden aynı okunacak, komşu harfler farklı türden olacak. Kaç diziliş vardır?",
  strategy: "Ayna çiftlerini tek seçim say. Sesli başlayan ve sessiz başlayan iki durumu ayır.",
  steps: [
    { label: "Aynadaki kutuları eşleştir", explanation: "Birinci harf beşinciyi, ikinci harf dördüncüyü belirler. Ortadaki üçüncü harf ayrı seçilir.", figureTitle: mirrorLetterTitle },
    { label: "Her başlangıçta çarp", explanation: "Sesli başlayan sıra için 2 × 3 × 2 = 12. Sessiz başlayan sıra için 3 × 2 × 3 = 18." },
    { label: "Ayrık durumları topla", explanation: "İlk harf türü aynı anda iki tür olamaz. Bu yüzden 12 ve 18 toplanır." },
  ],
  answer: "30 diziliş.",
  check: "A K E K A iki yönden aynı okunur. Yan yana iki sesli ya da iki sessiz gelmez.",
  pitfall: "Beş kutunun hepsini bağımsız seçme. Ayna çiftinde bir harf ötekini belirler.",
};
