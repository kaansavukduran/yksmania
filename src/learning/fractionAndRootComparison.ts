import type { WorkedExample } from "./guides/types";

export const fractionOfPieceTitle = "Bir dilimin payını bütünle karşılaştır";
export const fractionOfPieceExampleTitle = "Altıda birlik dilimi yeniden böl";
export const wholePieces = 6;

export function fractionOfPiece(shares: number) {
  return { numerator: 1, denominator: wholePieces * shares };
}

export const rootHeightTitle = "Karekökü iki yükseklik arasında dene";
export const rootHeightExampleTitle = "Üst bölmedeki işaretin yüksekliğini seç";
export const lowerShelf = 1.6;
export const upperShelf = 2.2;

export function radicalHeight(radicand: number) {
  const height = Math.sqrt(radicand);
  return { height, inside: lowerShelf ** 2 < radicand && radicand < upperShelf ** 2 };
}

export const fractionOfPieceExample: WorkedExample = {
  title: fractionOfPieceExampleTitle,
  prompt: "Bir kek altı eş dikdörtgene ayrılıyor. Dikdörtgenlerden biri beş arkadaşa eş paylaştırılıyor. Bir arkadaş bütün kekin kaçta kaçını alır?",
  strategy: "Küçük parçayı önce seçilen dilime, sonra bütün keke göre ölç.",
  steps: [
    { label: "Birinci bölmeyi oku", explanation: "Her büyük dilim bütünün 1/6’sı.", figureTitle: fractionOfPieceTitle },
    { label: "Seçilen dilimi tekrar böl", explanation: "Bir arkadaş o dilimin 1/5’ini alır." },
    { label: "İki payı birleştir", explanation: "Bütüne göre pay (1/6) × (1/5) = 1/30." },
  ],
  answer: "1/30.",
  check: "Beş arkadaşın payları toplamı 5/30 = 1/6. Paylaşılan ilk dilime geri döner.",
  pitfall: "1/5’i yazmadan önce paydasını söyle. Bu pay seçilen dilime göredir. Bütün kek için 1/6 ile çarp.",
};

export const rootHeightExample: WorkedExample = {
  title: rootHeightExampleTitle,
  prompt: "Üst bölmenin alt sınırı yerden 1,6 m ve üst sınırı 2,2 m. Etiket iki sınırın kesinlikle arasında. √2, √3, √5 ve √6 metre arasından mümkün yüksekliği seç.",
  strategy: "Yükseklikler pozitif olduğundan eşitsizliğin iki sınırını karele ve kökün içini karşılaştır.",
  steps: [
    { label: "Yükseklik aralığını yaz", explanation: "1,6 < √n < 2,2.", figureTitle: rootHeightTitle },
    { label: "İki sınırı karele", explanation: "1,6² = 2,56 ve 2,2² = 4,84. Böylece 2,56 < n < 4,84." },
    { label: "Adayları denetle", explanation: "Verilen adaylardan 3, 2,56 ile 4,84 arasındadır. 2 aşağıda, 5 ve 6 yukarıda kalır." },
  ],
  answer: "√3 metre.",
  check: "√3 ≈ 1,73 m. Bu yükseklik iki sınır arasında.",
  pitfall: "Köklü yükseklik √n ile kökün içindeki n farklı sayılardır. n’yi karelenmiş sınırlarla karşılaştır.",
};
