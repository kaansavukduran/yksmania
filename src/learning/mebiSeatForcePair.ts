import type { WorkedExample } from "./guides/types";

export const seatForcePairTitle = "Avuçlar itince hangi kuvvet kime etkir?";
export const seatForcePairSolutionTitle = "A’nın ve B’nin avucundaki kuvvetler";

export const seatForceModes = [
  { name: "Avuçlar temas ediyor", pushing: true },
  { name: "Avuçlar ayrıldı", pushing: false },
] as const;

export function seatForcePairAt(push: number, mode: number) {
  return seatForceModes[mode].pushing ? { onA: -push, onB: push } : { onA: 0, onB: 0 };
}

const example: WorkedExample = {
  title: "Tekerlekli sandalyedeki B, A’nın elini iterse",
  prompt: "B, A’nın avucuna sola doğru 12 N uygular. A sabit oturuyor. B’nin avucuna etki eden kuvvetin yönü ve büyüklüğü nedir?",
  strategy: "Önce kuvvetin uygulayanını ve hedefini yaz. Çiftte bu iki cisim yer değiştirir.",
  steps: [
    { label: "Verilen kuvveti yerleştir", expression: "B → A: 12 N sola", explanation: "Verilen kuvvet, B’den A’ya ve A’nın eline etki eder." },
    { label: "Eşini öteki cisme çiz", expression: "A → B: 12 N sağa", explanation: "A’nın B’ye uyguladığı kuvvet aynı anda oluşur. Kuvvetlerin hedefleri ayrıdır.", figureTitle: seatForcePairSolutionTitle },
  ],
  answer: "A, B’nin avucuna 12 N sağa doğru kuvvet uygular.",
  check: "İki kuvvetin büyüklüğü aynı, yönleri zıt ve hedefleri farklı.",
  pitfall: "A yerinde kaldığı için elindeki kuvveti sıfır sanmak.",
};

export const seatForcePairSupplement = {
  title: seatForcePairTitle,
  figureTitle: seatForcePairTitle,
  paragraphs: [
    "Düzenekte A sabit bir koltukta, B hareket edebilen tekerlekli sandalyede. Avuçlar birbirine bastığında B, A’ya sola doğru kuvvet uygular. Aynı anda A, B’ye sağa doğru aynı büyüklükte kuvvet uygular.",
    "İki kuvvet birbirini tek bir cisimde götürmez. A’nın dayanağı ek kuvvet sağlayabilir, B daha kolay hareket edebilir. Bir kişinin hareketini bulmak için yalnız o kişiye ve seçilen sisteme etki eden diğer kuvvetleri de say.",
    "Avuçlar ayrılırsa bu temas kuvveti çifti ortadan kalkar. Kişilere etki eden ağırlık gibi diğer kuvvetler devam edebilir.",
  ],
  summary: "A → B ve B → A aynı anda, aynı büyüklükte, zıt yönde. Kuvvetlerin hedefleri farklı.",
  examples: [example],
  appendSection: true as const,
};
