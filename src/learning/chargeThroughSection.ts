import type { WorkedExample } from "./guides/types";

export const chargeThroughSectionTitle = "Zıt yöndeki iyonlar aynı akıma nasıl katkı yapar?";
export const chargeThroughSectionExampleTitle = "Sağa iki artı, sola üç eksi";
export const chargeFlowModes = [
  { label: "Metal tel", positiveToRight: 0, negativeToLeft: 3 },
  { label: "İyonlu çözelti", positiveToRight: 2, negativeToLeft: 3 },
] as const;

export function chargeThroughSection(mode: number, seconds: number) {
  const { positiveToRight, negativeToLeft } = chargeFlowModes[mode];
  const rightCharge = seconds * positiveToRight;
  const leftCharge = -seconds * negativeToLeft;
  const netRightCharge = rightCharge - leftCharge;
  return { rightCharge, leftCharge, netRightCharge, current: netRightCharge / seconds };
}

const example: WorkedExample = {
  title: chargeThroughSectionExampleTitle,
  prompt: "Bir çözelti kesitinden 2 saniyede sağa toplam +4 μC, sola toplam −6 μC yük geçiyor. Sağı pozitif seçersen akımın büyüklüğü ve yönü ne olur?",
  strategy: "Sağa geçen pozitif yük ile sola geçen negatif yükün, sağa akıma aynı işaretli katkı verdiğini izle.",
  steps: [
    { label: "Yönü hesaba kat", expression: "(+4) − (−6) = +10 μC", explanation: "Sol yönün işareti eksi, o yöndeki yük de negatif. Çarpımları sağa pozitif akım katkısıdır.", figureTitle: chargeThroughSectionExampleTitle },
    { label: "Süreye böl", expression: "10 μC / 2 s = 5 μA", explanation: "C/s amperdir. Yük mikrocoulomb verilmişse sonuç mikroamperdir." },
  ],
  answer: "5 μA, sağa.",
  check: "İki katkı da sağa olduğu için net miktar 4 + 6 = 10 μC. Geçen yük cihazda yok olmaz.",
  pitfall: "Hareket yönünü işaretlemeden +4 ile −6’yı doğrudan toplama.",
};

export const chargeThroughSectionSupplement = {
  title: chargeThroughSectionTitle,
  figureTitle: chargeThroughSectionTitle,
  paragraphs: [
    "Akım yönü pozitif yükün hareket yönü olarak tanımlanır. Metalde hareketli yük taşıyıcıları elektronlardır. Elektron sola geçerse sağa doğru akıma katkıda bulunur. Çözeltide pozitif ve negatif iyonlar aynı anda hareket edebilir.",
    "Bir kesit seç ve sağı pozitif yön al. Sağa geçen +2 μC ile sola geçen −3 μC bu kesitte aynı yöne katkı yapar. Bunlar 1 saniyedeki yüklerse net akım 5 μA sağadır. Modelde süre değiştiğinde geçen toplam yük değişir, saniye başına aynı miktar geçtiği için akım sabit kalır.",
    "Çizimde artı ve eksi birer taşıyıcı kümesini temsil eder. Tek bir elektronun yükü 1 μC değildir. Oklar taşıyıcının hareket yönünü ve ayrı bir satırda konvansiyonel akımı gösterir.",
  ],
  summary: "Taşıyıcının işareti ve kesiti geçiş yönü birlikte kullanılır. I = kesitteki yönlü net yük / süre.",
  table: {
    headers: ["Ortam ve süre", "Sağa geçen yük", "Sola geçen yük", "Sağ yönlü akım"],
    rows: chargeFlowModes.map(({ label }, index) => {
      const { rightCharge, leftCharge, current } = chargeThroughSection(index, 2);
      return [`${label}, 2 s`, `${rightCharge} μC`, `−${-leftCharge} μC`, `${current} μA`];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
