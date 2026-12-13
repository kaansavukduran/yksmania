export const ledgerTitle = "Haberdeki iddianın iki hücresini bul";
export const ledgerLessonId = "metin-tablo-gorsel-yorumlama";
export const ledgerTopicId = "detail-282";

export const days = ["Cumartesi", "Pazar"] as const;
export const branches = [
  { name: "İskele", counts: [24, 24] },
  { name: "Park", counts: [18, 24] },
  { name: "Ada", counts: [12, null] },
] as const;
export type Cell = readonly [branch: 0 | 1 | 2, day: 0 | 1];
export type Verdict = "supports" | "contradicts" | "unknown";
export const verdictNames: Record<Verdict, string> = {
  supports: "Destekliyor", contradicts: "Çürütüyor", unknown: "Karar verilemiyor",
};
interface Claim {
  title: string;
  text: string;
  cells: readonly [Cell, Cell];
  relation: "sixMore" | "double" | "less";
}
export const claims: readonly Claim[] = [
  { title: "İki şube", text: "Cumartesi İskele’de Park’tan altı kitap fazla ödünç verildi.",
    cells: [[0, 0], [1, 0]], relation: "sixMore" },
  { title: "İki gün", text: "Park’ta pazar günü ödünç verilen kitap sayısı cumartesinin iki katına çıktı.",
    cells: [[1, 1], [1, 0]], relation: "double" },
  { title: "Eksik kayıt", text: "Ada’da pazar günü cumartesiden daha az kitap ödünç verildi.",
    cells: [[2, 1], [2, 0]], relation: "less" },
];
export function cellLabel([branch, day]: Cell) {
  return branches[branch].name + " · " + days[day];
}
export function cellValue([branch, day]: Cell) {
  return branches[branch].counts[day];
}
export function sameCell(a: Cell, b: Cell) {
  return a[0] === b[0] && a[1] === b[1];
}
export function supportsPair(claim: Claim, selected: readonly Cell[]) {
  return selected.length === 2 && claim.cells.every(cell => selected.some(other => sameCell(cell, other)));
}
export function readClaim(claim: Claim): { verdict: Verdict; why: string } {
  const [a, b] = claim.cells.map(cellValue);
  if (a === null || b === null) {
    const known = a === null ? 1 : 0;
    return { verdict: "unknown", why: cellLabel(claim.cells[known]) + " için " + (known ? b : a) +
      " kitap yazıyor. Diğer günün kaydı eksik. Eksik hücre sıfır sayılamaz." };
  }
  if (claim.relation === "sixMore") {
    return { verdict: a - b === 6 ? "supports" : "contradicts",
      why: a + " − " + b + " = " + (a - b) + " kitap. Aynı günün iki şubesini karşılaştırdın." };
  }
  if (claim.relation === "double") {
    return { verdict: a === 2 * b ? "supports" : "contradicts",
      why: b + " kitabın iki katı " + (2 * b) + " kitaptır. Pazar kaydı " + a + " kitap gösteriyor." };
  }
  return { verdict: a < b ? "supports" : "contradicts", why: "İlk gün için " + b + ", sonraki gün için " + a + " kitap kayıtlı." };
}
export const ledgerSupplement = {
  title: ledgerTitle, figureTitle: ledgerTitle, appendSection: true as const,
  paragraphs: [
    "Mahalle gazetesindeki kısa haber, kütüphanenin ödünç verme defterine dayanıyor. Her iddiada önce şubeyi ve günü bul. Aynı sayı başka bir hücrede de yazabilir.",
    "Bir iddiayı sınarken tablonun neyi saydığına dikkat et. Ödünç verilen kitap adedi, o gün gelen okur sayısını vermez. Eksik kayıt da o şubede hiç kitap verilmediğini göstermez.",
  ],
  summary: "İddiaya uygun satır ve sütunları seç. İki hücreyi iddiadaki fark, kat veya sıralama ilişkisine göre karşılaştır.",
  recall: [{
    prompt: "Bir günde 24 kitap verilmişse o gün 24 ayrı okurun geldiği kesin midir?",
    answer: "Kitap sayısı ile kişi sayısı farklıdır. Bir okur birden çok kitap almış olabilir.",
  }],
};
