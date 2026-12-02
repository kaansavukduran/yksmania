import { txt, type Question } from "../domain/model";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const cardValues = [2, 5, 8, 11];
export const cardPairs = cardValues.flatMap((left, i) =>
  cardValues.slice(i + 1).map((right) => ({ left, right, sum: left + right })),
);
const answers = [...new Set(cardPairs.map(({ sum }) => sum))].sort((a, b) => a - b);
const pairCount = (sum: number) => cardPairs.filter((pair) => pair.sum === sum).length;
const target = answers.find((sum) => 3 * pairCount(sum) === cardPairs.length)!;

export const cardSumQuestion = {
  id: "tyt-olasilik-iki-kartta-ayni-toplam",
  prompt: txt("Gösterilen dört karttan birbirinden farklı iki kart rastgele seçiliyor. Hangi sayıyı elde etme olasılığı 1/3’tür? Elde edilen sayı, seçilen kartların toplamıdır."),
  options: answers.map((sum) => txt(String(sum))),
  answer: answers.indexOf(target),
  hint: txt("En küçük kartı diğer üç kartla birer kez eşleştir. Kalan kartlarla devam et ve bir çifti iki kez yazma."),
  explanation: txt("Altı eş olası kart çiftinin yalnız 2 + 11 ve 5 + 8 olan ikisi 13 eder. 2/6 = 1/3."),
  skill: "Kart çiftlerinin sayısından toplamın olasılığını bulma",
  guidance: {
    knowledge: ["Çekilen kartların sırası toplamı değiştirmez. Her kart çifti bu rastgele seçimde eş olasılıklıdır."],
    strategy: "Çiftleri küçük karttan başlayarak sırala. Sonra aynı toplamı veren çiftleri say.",
    steps: [
      "2 ile başlayan üç, 5 ile başlayan iki ve 8 ile başlayan bir yeni çift var. Örnek uzayda altı çift bulunuyor.",
      "Olasılık 1/3 = 2/6 olduğuna göre aynı toplamı iki farklı çift vermeli. 2 + 11 ve 5 + 8 toplamları 13 eder.",
    ],
    optionReasons: [
      "7 yalnız 2 + 5 çiftinden gelir. Olasılığı 1/6.",
      "10 yalnız 2 + 8 çiftinden gelir. Olasılığı 1/6.",
      "13 hem 2 + 11 hem de 5 + 8 çiftinden gelir. Olasılığı 2/6 = 1/3.",
      "16 yalnız 5 + 11 çiftinden gelir. Olasılığı 1/6.",
      "19 yalnız 8 + 11 çiftinden gelir. Olasılığı 1/6.",
    ],
    commonError: "Beş farklı toplamı eş olasılıklı saymak. İki ayrı kart çifti aynı toplamı verebilir.",
    check: "Dört toplam birer, 13 iki kez oluşur. Toplam 1 + 1 + 2 + 1 + 1 = 6 çifttir.",
  },
} satisfies Question;

const cardWidth = 64;
const cardTop = 8;
const cardBottom = 89;
const leftEdges = cardValues.map((_, i) => 9 + i * 72);
const figures: Record<"figure" | "hintFigure", SourceQuestionFigureSpec> = {
  figure: {
    kind: "geometry",
    title: "Seçilecek dört kart",
    alt: "Soldan sağa üzerinde 2, 5, 8 ve 11 yazan dört kart.",
    caption: null,
    viewBox: [0, 0, 298, 97],
    segments: leftEdges.flatMap((x) => [
      { from: [x, cardTop], to: [x + cardWidth, cardTop] },
      { from: [x + cardWidth, cardTop], to: [x + cardWidth, cardBottom] },
      { from: [x + cardWidth, cardBottom], to: [x, cardBottom] },
      { from: [x, cardBottom], to: [x, cardTop] },
    ]),
    labels: leftEdges.map((x, i) => ({ at: [x + cardWidth / 2, 64], text: String(cardValues[i]), anchor: "middle" })),
  },
  hintFigure: {
    kind: "table",
    title: "2’nin eşleşebileceği kartlar",
    alt: "İlk satır 2 ve 5, ikinci satır 2 ve 8, üçüncü satır 2 ve 11. Toplamları sen hesapla.",
    headers: ["Küçük kart", "Büyük kart"],
    rows: cardPairs.filter(({ left }) => left === cardValues[0]).map(({ left, right }) => [String(left), String(right)]),
  },
};

export const cardSumFigureData = {
  ...figures,
  stepFigures: [
    {
      kind: "table",
      title: "Altı kart çifti",
      alt: "Her satırda bir kart çifti var. Aynı çift ters sırada yeniden yazılmaz.",
      headers: ["Küçük kart", "Büyük kart"],
      rows: cardPairs.map(({ left, right }) => [String(left), String(right)]),
    },
    {
      kind: "table",
      title: "Çiftlerin toplamları",
      alt: "13 toplamını 2 ile 11 ve 5 ile 8 verir. Diğer toplamların her biri bir kez oluşur.",
      headers: ["Kart çifti", "Toplam"],
      rows: cardPairs.map(({ left, right, sum }) => [`${left} + ${right}`, String(sum)]),
    },
  ] satisfies SourceQuestionFigureSpec[],
};
