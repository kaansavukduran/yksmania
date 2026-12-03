import type { WorkedExample } from "./guides/types";

export const hillContactTitle = "Tümsek tepesinde yolun tepki kuvveti";
export const hillRadius = 50;
export const hillGravity = 10;
export const hillContactLimit = Math.sqrt(hillRadius * hillGravity);

export function hillContactAt(speed: number) {
  const requiredAcceleration = speed ** 2 / hillRadius;
  const contact = speed <= hillContactLimit;
  const ratio = Math.max(0, 1 - requiredAcceleration / hillGravity);
  return { requiredAcceleration, contact, ratio };
}

const hillContactExample: WorkedExample = {
  title: "Tümsek tepesinde 15 m/s ile giden araç",
  prompt: "Yarıçapı 50 m olan çember yayı biçimindeki tümseğin tepesinde bir araç 15 m/s süratle yola temas ediyor. g = 10 m/s². Aracın yola uyguladığı kuvvetin büyüklüğü ağırlığının kaç katı?",
  strategy: "Araca etki eden kuvvetleri çiz. Merkez aşağıda olduğu için ağırlıktan yolun tepkisini çıkar.",
  steps: [
    { label: "Merkez ve kuvvetler", expression: "Merkez aşağıda. mg ↓, N ↑.", explanation: "Ağırlık aşağı, yolun araca normal kuvveti yukarıdır. İvmenin yönü tepe noktasında merkezedir.", figureTitle: hillContactTitle },
    { label: "Aşağı yönlü net kuvvet", expression: "a = 15²/50 = 4,5 m/s²; mg − N = m·4,5", explanation: "Aşağıyı artı al. Merkezcil kuvvet adında ayrı bir ilave ok çizme." },
    { label: "Oran ve etki–tepki", expression: "N/(mg) = (10 − 4,5)/10 = 0,55", explanation: "Yol aracı yukarı, araç yolu eşit büyüklükle aşağı iter. İstenen oran büyüklüklerden oluşur." },
  ],
  answer: "0,55.",
  check: "Tepki pozitif ve ağırlıktan küçük. Bu hızda temas mümkündür.",
  pitfall: "Araca yukarı yönlü merkezcil kuvvet oku eklemek.",
};

export const hillContactSupplement = {
  title: hillContactTitle,
  figureTitle: hillContactTitle,
  appendSection: true as const,
  paragraphs: [
    "Tümseğin tepesinde çemberin merkezi aracın altındadır. Yola temas ederken aracın net düşey kuvveti aşağı yönlüdür. Araca aşağı ağırlık ve yukarı normal kuvvet etki eder. Bu kuvvetlerin işaretli farkı mg − N = mv²/r olur.",
    "Sürat artınca gereken merkezcil ivme artar ve normal kuvvet azalır. v = √(gr) sınırında N sıfır olur. Daha büyük süratte yol aşağı doğru çekemez. Araç bu çemberi izlemeye devam etmez ve normal kuvvet sıfırdır.",
    "Yolun araca kuvveti N yukarıdır. Aracın yola uyguladığı kuvvet N ile eşit büyüklükte aşağı yönlüdür. Ağırlık, bu etki–tepki çiftinin diğer üyesi değildir.",
  ],
  summary: "Temas varken tepede mg − N = mv²/r. Tepki sıfıra düşünce araç yolun eğrisinde kalamaz. Yolun ve aracın birbirine uyguladığı temas kuvvetlerinin büyüklükleri eşittir.",
  examples: [hillContactExample],
};
