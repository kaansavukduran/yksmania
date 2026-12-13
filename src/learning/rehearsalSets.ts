import type { WorkedExample } from "./guides/types";

export const rehearsalSetsTitle = "Prova panosunda küme işlemleri";
export const players = ["Ada", "Can", "Ece", "Nil"] as const;
export const stations = ["İkisinde de yok", "Yalnız koro", "Yalnız ritim", "Her ikisi"] as const;
export type Station = 0 | 1 | 2 | 3;
export const openingRoster: readonly Station[] = [1, 3, 2, 0];
export const setOperations = [
  { key: "intersection", symbol: "A ∩ B", label: "Kesişim", rule: "Hem koroda hem ritimde olanları al." },
  { key: "union", symbol: "A ∪ B", label: "Birleşim", rule: "En az bir grupta olanları birer kez al." },
  { key: "choirOnly", symbol: "A ∖ B", label: "Koronun ritimden farkı", rule: "Koroda olup ritimde olmayanları al." },
  { key: "rhythmOnly", symbol: "B ∖ A", label: "Ritmin korodan farkı", rule: "Ritimde olup koroda olmayanları al." },
  { key: "complement", symbol: "A′", label: "Koronun tümleyeni", rule: "Dört kişilik evrende koroda olmayanların hepsini al." },
] as const;
export type SetOperation = typeof setOperations[number]["key"];

function qualifies(station: Station, operation: SetOperation) {
  switch (operation) {
    case "intersection": return station === 3;
    case "union": return station !== 0;
    case "choirOnly": return station === 1;
    case "rhythmOnly": return station === 2;
    case "complement": return station === 0 || station === 2;
  }
}

export function movePlayer(roster: readonly Station[], index: number, station: Station) {
  return roster.map((old, i) => i === index ? station : old);
}

export function readRoster(roster: readonly Station[], operation: SetOperation) {
  const marks = roster.map(station => qualifies(station, operation));
  const names = players.filter((_, i) => marks[i]);
  return { marks, names, notation: names.length ? "{" + names.join(", ") + "}" : "∅" };
}

export const rehearsalExample: WorkedExample = {
  title: "Can ritim provasından ayrılırsa",
  prompt: "Evren Ada, Can, Ece ve Nil’den oluşuyor. Koroda Ada ile Can, ritimde Can ile Ece var. Can koroda kalıp ritimden ayrılınca kesişim ve birleşim nasıl değişir?",
  strategy: "Can’ın iki üyeliğini ayrı izle. Önce ve sonra her kişiyi yalnız bir kez say.",
  steps: [
    { label: "İlk liste", expression: "A ∩ B = {Can}, A ∪ B = {Ada, Can, Ece}", explanation: "Can iki grupta da var. Nil iki listenin de dışında." },
    { label: "Kartı taşı", expression: "A = {Ada, Can}, B = {Ece}", explanation: "Can’ın koro üyeliği sürüyor. Ritimde yalnız Ece kaldı." },
    { label: "İki sonucu oku", expression: "A ∩ B = ∅, A ∪ B = {Ada, Can, Ece}", explanation: "İki gruba birden gelen kimse kalmadı. Can hâlâ koroda olduğu için birleşimde kalır." },
  ],
  answer: "Kesişim bir kişiden boş kümeye iner. Birleşim aynı üç kişiyi içerir.",
  check: "Son durumda A’da iki ve B’de bir kişi var. Ortak kişi kalmadığı için 2 + 1 = 3.",
  pitfall: "Bir gruptan çıkan kişinin her iki listeden de silindiğini sanmak.",
};

export const rehearsalSetsSupplement = {
  title: rehearsalSetsTitle, figureTitle: rehearsalSetsTitle, appendSection: true as const,
  paragraphs: [
    "Dört öğrenci prova listesine yazılmış. A koroya gelenlerin, B ritim çalanların kümesi. Bir kişi iki provaya da girebilir. Bir kişinin kimliği sabit kalırken iki gruba üyeliği ayrı ayrı değişebilir.",
    "Panoda her sütun bir kişiye, her satır bir üyelik durumuna ait. Bir kartı başka satıra taşı. İşlemi değiştirince kimlerin sonuçta kaldığına bak. A′ için evren panodaki dört kişinin tamamı.",
  ],
  summary: "Kesişim iki üyeliği birden ister. Birleşimde bir üyelik yeter. A ∖ B, yalnız A’dakilerdir. A′, seçilen evrende A’ya girmeyen herkesi içerir.",
  examples: [rehearsalExample],
};
