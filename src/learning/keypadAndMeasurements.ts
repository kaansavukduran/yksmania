import type { WorkedExample } from "./guides/types";

export const keypadTitle = "Aynı konumdaki tuşları eşleştir";
export const keypadExampleTitle = "İki tuş düzeninde toplamı geri kur";
export const firstKeypad = [7, 8, 9, 4, 5, 6, 1, 2, 3, 0];
export const secondKeypad = [4, 5, 6, 1, 2, 3, 7, 8, 9, 0];

export function mapKeypad(value: number, from: readonly number[], to: readonly number[]) {
  return Number([...String(value)].map((digit) => to[from.indexOf(Number(digit))]).join(""));
}

export const keypadExample: WorkedExample = {
  title: keypadExampleTitle,
  prompt: "İlk hesap makinesinde 17 ile başka bir sayı toplanıyor. İkinci makinede aynı konumlardaki tuşlara basılınca sonuç 125 oluyor. İki makinenin tuşları çizimde. İlk makinedeki doğru toplam kaç?",
  strategy: "Sonuç ekranındaki sayıyı tuş tuş çevirmek yerine toplanan sayıları aynı tuş konumundan çevir.",
  steps: [
    { label: "Bilinen toplananı çevir", explanation: "İlk düzende 1 ve 7’ye basılan yerlerde ikinci düzende 7 ve 4 var. Bu yüzden 17, 74 olur.", figureTitle: keypadTitle },
    { label: "İkinci düzende farkı al", explanation: "125 − 74 = 51. Bu sayı ikinci makinede tuşlanan diğer toplanandır." },
    { label: "İlk düzene dön", explanation: "İkinci makinedeki 5 ve 1’in yerlerinde ilk makinede 8 ve 4 var. İlk toplam 17 + 84 = 101." },
  ],
  answer: "101.",
  check: "İlk 84, ikinci düzende 51 olur. İkinci düzende 74 + 51 = 125.",
  pitfall: "Tuşların yeri rakamı değiştirir. Toplama işleminin sonucu aynı eşlemeyle değişmek zorunda değildir.",
};

export const scalesTitle = "Birlikte eşit ölçüm veren çiftleri bul";
export const scalesExampleTitle = "İki bağımsız tartımda sonuçların eşitliği";
export const scalesErrors = [
  { offset: -1, percent: 10 },
  { offset: 0, percent: 60 },
  { offset: 1, percent: 30 },
] as const;

export function scalePairs(gap: number) {
  const rows = scalesErrors.map((first) => scalesErrors.map((second) => ({
    first: first.offset, second: second.offset, product: first.percent * second.percent,
    equal: first.offset === gap + second.offset,
  })));
  return { rows, matchingBasisPoints: rows.flat().filter(({ equal }) => equal).reduce((sum, { product }) => sum + product, 0) };
}

const errorLabel = (value: number) => value > 0 ? "+1" : value < 0 ? "−1" : "0";
export const scalesTable = {
  headers: ["Ölçümdeki fark", "Olasılık"],
  rows: scalesErrors.map(({ offset, percent }) => [`${errorLabel(offset)} kg`, `%${percent}`]),
  layout: "table" as const,
};

export const scalesExample: WorkedExample = {
  title: scalesExampleTitle,
  prompt: "İki paket gerçekte 62 kg ve 63 kg. Tartı her ölçümde %10 olasılıkla 1 kg eksik, %60 doğru, %30 olasılıkla 1 kg fazla gösteriyor. Ölçümler bağımsız. İki göstergenin aynı sayıyı yazma olasılığı kaç?",
  strategy: "Önce aynı değere ulaşan hata çiftlerini bul. Bir çiftin olasılığını çarp, farklı çiftleri topla.",
  steps: [
    { label: "Ortak değerleri yaz", explanation: "İlk paketin olası ölçümleri 61, 62 ve 63 kg. İkincinin 62, 63 ve 64 kg. Ortak değerler 62 ve 63 kg.", figureTitle: scalesTitle },
    { label: "İki ayrı çifti çarp", explanation: "62 kg için ilk doğru, ikinci eksik. 0,60 · 0,10 = 0,06. 63 kg için ilk fazla, ikinci doğru. 0,30 · 0,60 = 0,18." },
    { label: "Ayrık durumları topla", explanation: "Göstergeler aynı anda hem 62 hem 63 yazamaz. Olasılıklar toplanır. 0,06 + 0,18 = 0,24." },
  ],
  answer: "%24.",
  check: "Birinci hata, ikinci hatadan 1 büyük olmalı. Bu koşulu yalnız (0; −1) ve (1; 0) sağlar.",
  pitfall: "Her iki ölçüm doğruysa 62 ve 63 görünür. Bu çift eşitlik olayına girmez.",
};
