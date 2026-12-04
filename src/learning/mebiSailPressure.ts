import type { GuideSection, WorkedExample } from "./guides/types";

export const sailPressureTitle = "Yelken tekneyi hangi yönde hızlandırır?";
export const sailPressureExampleTitle = "Yelkenin ileri bileşeni sürüklemeyi aşıyor mu?";

const effectiveAreaM2 = 1;
const forwardShare = 3 / 5;
const sideShare = 4 / 5;
const dragN = 18;

export function sailForceState(pressureDifferencePa: number) {
  const sailForceN = pressureDifferencePa * effectiveAreaM2;
  const sailForwardN = sailForceN * forwardShare;
  const sailSideN = sailForceN * sideShare;
  return { sailForceN, sailForwardN, sailSideN, dragN, netForwardN: sailForwardN - dragN };
}

export const sailPressureSection: GuideSection = {
  title: sailPressureTitle,
  figureTitle: sailPressureTitle,
  paragraphs: [
    "Yelkenli fotoğrafında hava, yelkenin iki yüzüyle etkileşir. İki yüzdeki basınç aynı değilse yelken üzerinde bir bileşke oluşabilir. Bu kuvvetin bir bileşeni teknenin doğrultusunda, diğeri enine olabilir. Teknenin su altındaki salması, suyla etkileşerek yanal kaymayı sınırlar. Su ayrıca ilerlemeye karşı sürükleme uygular.",
    "Çizim ilerlemekte olan teknenin yatay kuvvetlerini gösterir. Düşeyde ağırlık ve suyun kaldırma kuvveti bu hesabın dışındadır. Öğretim örneğinde etkin alan 1 m², basınç farkı düzgün, yelken bileşkesinin doğrultusu sabit ve suyun yanal kuvveti yelkenin yanal bileşenini dengeliyor. Gerçek bir yelkende basınç dağılımı ve sürükleme koşula bağlıdır.",
    "Basınç farkını artır ve ileri bileşeni 18 N’luk sürüklemeyle karşılaştır. Net ileri kuvvet negatifse ileri giden tekne o anda yavaşlar. Sıfırsa modelde o anda hız değişmez. Pozitifse ileri doğru hızlanır.",
  ],
  table: {
    layout: "table",
    headers: ["Basınç farkı", "Yelkenin ileri bileşeni", "İleri yönde net kuvvet"],
    rows: [["20 Pa", "12 N", "−6 N · yavaşlar"], ["30 Pa", "18 N", "0 N · hızı değişmez"], ["50 Pa", "30 N", "+12 N · hızlanır"]],
  },
};

export const sailPressureExample: WorkedExample = {
  title: sailPressureExampleTitle,
  prompt: "İleri giden bir yelkenlide etkin alan 1 m² ve basınç farkı 50 Pa. Yelken kuvvetinin ileri bileşeni büyüklüğünün 3/5’i. Suyun geriye doğru sürüklemesi 18 N, enine kuvvetler dengede. Tekne o anda hızlanır mı?",
  strategy: "Basınç farkından yelken kuvvetini bul. İleri bileşenle sürüklemeyi işaretleriyle topla.",
  steps: [
    { label: "Bileşke", expression: "F = Δp × A = 50 × 1 = 50 N", explanation: "Basıncın birimi Pa = N/m². Alanla çarpınca kuvvet elde edilir." },
    { label: "İleri bileşen", expression: "50 × 3/5 = 30 N", explanation: "Toplam yelken kuvvetinin tamamı ileri yönde değildir.", figureTitle: sailPressureExampleTitle },
    { label: "Net kuvvet", expression: "30 − 18 = 12 N", explanation: "Yatay bileşke ileri yönde. Tekne o anda ileri doğru hızlanır." },
  ],
  answer: "Evet. İleri yöndeki net kuvvet 12 N’dur.",
  check: "Yelkenin bileşenleri 30 N ve 40 N. √(30² + 40²) = 50 N. 40 N’luk enine bileşeni su karşılar.",
  pitfall: "50 N’un tamamını 18 N’dan çıkarma. Yelkenin ileri bileşeni 30 N’dur.",
};
