import type { WorkedExample } from "./guides/types";

export const tripAveragesTitle = "İki kollu yolda ortalama hız ve sürat";
export const tripAveragesSolutionTitle = "7 m yol ve 5 m yer değiştirme";
export const firstLeg = 4;
export const secondLeg = 3;
export const secondSeconds = 3;

export function tripAverages(firstSeconds: number) {
  const elapsed = firstSeconds + secondSeconds;
  const distance = firstLeg + secondLeg;
  const displacement = Math.hypot(firstLeg, secondLeg);
  return {
    elapsed,
    distance,
    displacement,
    speed: distance / elapsed,
    velocityMagnitude: displacement / elapsed,
    velocityEast: firstLeg / elapsed,
    velocityNorth: secondLeg / elapsed,
  };
}

const example: WorkedExample = {
  title: "İki farklı ortalama aynı birimde nasıl ayrılır?",
  prompt: "Bir koşucu A’dan 2 s boyunca 4 m doğuya gidip B’ye ulaşıyor. Oradan 3 s boyunca 3 m kuzeye gidip C’ye ulaşıyor. Ortalama sürati ve ortalama hızının büyüklüğü nedir?",
  strategy: "Her iki hesap için de toplam süreyi kullan. Üstteki değerleri ayrı bul: biri yol, biri yer değiştirme büyüklüğü.",
  steps: [
    { label: "Toplam süre ve yol", expression: "2 + 3 = 5 s, 4 + 3 = 7 m", explanation: "A–B ve B–C boyunca koşulan uzunluklar eklenir." },
    { label: "Yer değiştirme", expression: "√(4² + 3²) = 5 m", explanation: "A’dan C’ye doğrudan vektörün büyüklüğü 5 m. Doğu ve kuzey bileşenleri 4 m ve 3 m’dir.", figureTitle: tripAveragesSolutionTitle },
    { label: "Ayrı iki ortalama", expression: "7 ÷ 5 = 1,4 m/s, 5 ÷ 5 = 1 m/s", explanation: "İlk değer ortalama sürat. İkinci değer ortalama hızın büyüklüğü. Ortalama hız A’dan C’ye yönelir." },
  ],
  answer: "Ortalama sürat 1,4 m/s. Ortalama hızın büyüklüğü 1 m/s ve yönü A’dan C’ye doğrudur.",
  check: "Yol 7 m, en kısa A–C uzaklığı 5 m. Aynı 5 s’ye bölündükleri için ortalama sürat daha büyüktür.",
  pitfall: "İki ayaktaki süratleri aritmetik ortalamak. Ayaklar farklı süreler aldığı için toplam yoldan hesapla.",
};

export const tripAveragesSupplement = {
  title: tripAveragesTitle,
  figureTitle: tripAveragesTitle,
  paragraphs: [
    "Ortalama sürat, toplam alınan yolun toplam süreye bölümüdür. Ortalama hız ise net yer değiştirme vektörünün toplam süreye bölümüdür. İkisi m/s ile yazılır. Ortalama sürat yön taşımaz.",
    "Bir aracın göstergesinde okunan değer o andaki süratidir. Anlık sürat, aynı andaki hız vektörünün büyüklüğüdür. Ortalama hesap için seçtiğin zaman aralığının tamamını kullan.",
  ],
  summary: "Ortalama sürat için toplam yol, ortalama hız için net yer değiştirme. Paydada iki durumda da toplam süre.",
  appendSection: true as const,
  examples: [example],
};
