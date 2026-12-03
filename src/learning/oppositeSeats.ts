import type { WorkedExample } from "./guides/types";

export const oppositeSeatsTitle = "İki kişi yan yana ve karşı karşıya oturmasın";

export function seatRelation(first: number, second: number, columns: number) {
  const firstRow = Math.floor(first / columns);
  const secondRow = Math.floor(second / columns);
  const gap = Math.abs(first % columns - second % columns);
  if (firstRow === secondRow && gap === 1) return "Yan yana";
  if (firstRow !== secondRow && gap === 0) return "Karşı karşıya";
  return "Uygun";
}

export function seatPairCount(columns: number) {
  const seats = columns * 2;
  const total = seats * (seats - 1) / 2;
  const adjacent = 2 * (columns - 1);
  const opposite = columns;
  const allowed = total - adjacent - opposite;
  const seatings = Array.from({ length: seats - 2 }, (_, index) => index + 1)
    .reduce((product, value) => product * value, 2 * allowed);
  return { seats, total, adjacent, opposite, allowed, seatings };
}

export const oppositeSeatsExample: WorkedExample = {
  title: "İki kişiyi ayrı tutan sekiz koltuk düzeni",
  prompt: "Dikdörtgen masanın uzun kenarlarında karşılıklı dörder numaralı koltuk var. Sekiz kişiden Ece ile Deniz yan yana veya karşı karşıya oturmayacak. Tüm grup kaç biçimde oturabilir?",
  strategy: "Önce Ece ve Deniz için uygun koltuk çiftlerini bul. Sonra kişileri bu iki koltuğa ve kalan yerlere yerleştir.",
  steps: [
    { label: "Bütün koltuk çiftlerini say", explanation: "Sekiz koltuktan ikisini seçmek 28 farklı sırasız çift verir.", figureTitle: oppositeSeatsTitle },
    { label: "Yasak iki ilişkiyi çıkar", explanation: "İki sırada toplam 6 yan yana çift, karşılıklı sütunlarda 4 karşı karşıya çift var." },
    { label: "Kişilere sırayla yer ver", explanation: "18 uygun çiftin her birine Ece ile Deniz 2 biçimde oturur. Kalan altı kişi için 6! diziliş vardır.", expression: "18 × 2 × 6! = 25.920" },
  ],
  answer: "25.920 oturma düzeni",
  check: "Yan yana olan iki koltuk aynı sıradadır. Karşılıklı olanlar ayrı sıradadır. İki yasak listesinde ortak çift yok.",
  pitfall: "İsimler farklı olduğu için bir koltuk çiftindeki iki yer değişimini ayrı say.",
};
