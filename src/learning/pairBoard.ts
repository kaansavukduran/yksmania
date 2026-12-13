export const pairBoardTitle = "Sıralı ikiliyi kesişimine yerleştir";
export const pairSets = { A: [1, 3, 5], B: [1, 3] } as const;
export type Product = "AB" | "BA";
export type Pair = readonly [number, number];

export function productBoard(product: Product) {
  const first = product === "AB" ? "A" : "B";
  const second = product === "AB" ? "B" : "A";
  const columns = pairSets[first];
  const rows = [...pairSets[second]].reverse();
  const points = rows.flatMap(y => columns.map(x => [x, y] as Pair));
  return { first, second, columns, rows, points, name: first + " × " + second } as const;
}
export function samePair(a: Pair, b: Pair) {
  return a[0] === b[0] && a[1] === b[1];
}
export function formatPair([x, y]: Pair) {
  return "(" + x + ", " + y + ")";
}
export function placement(target: Pair, cell: Pair) {
  const correct = samePair(target, cell);
  if (correct) return { correct, message: formatPair(cell) + " yerinde. İlk bileşen sütunu, ikinci bileşen satırı belirledi." };
  if (target[0] === cell[1] && target[1] === cell[0]) {
    return { correct, message: formatPair(cell) + " ters sıradaki ikilidir. İlk seçimi sütunda, ikinciyi satırda ara." };
  }
  const axes = target[0] === cell[0] ? "Sütun doğru. Satırı ikinci bileşenle eşleştir."
    : target[1] === cell[1] ? "Satır doğru. Sütunu ilk bileşenle eşleştir."
    : "Hem sütunu hem satırı seçtiğin bileşenlerle karşılaştır.";
  return { correct, message: "Seçtiğin hücre " + formatPair(cell) + ". " + axes };
}
export const pairBoardSupplement = {
  title: pairBoardTitle, figureTitle: pairBoardTitle, appendSection: true as const,
  paragraphs: [
    "A = {1, 3, 5} ve B = {1, 3} olsun. A × B’de her hücre, A’dan bir ilk bileşenle B’den bir ikinci bileşeni eşleştirir. Bu ızgarada ilk bileşeni sütun başlığından, ikinciyi satır başlığından oku.",
    "Kümeler yer değiştirince çarpımın eleman sayısı aynı kalır. Elemanların kendileri değişebilir. Örneğin 5, B’nin elemanı olmadığı için bir ikilinin ilk bileşeni olarak B × A’da kullanılamaz.",
  ],
  summary: "Üç ilk bileşenin her biri iki ikinci bileşenle eşleşir. A × B ve B × A altışar ikili içerir. Bir ikilinin hangi çarpıma ait olduğunu bileşenlerin sırası belirler.",
  recall: [{
    prompt: "A × B ile B × A’da (3, 3) ortak olabilir mi? Peki (5, 3)?",
    answer: "3 iki kümede de bulunduğundan (3, 3) ortaktır. (5, 3) yalnız A × B’dedir. B × A için ilk bileşenin B’den gelmesi gerekir.",
  }],
};
