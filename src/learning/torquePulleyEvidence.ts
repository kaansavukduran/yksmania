import type { WorkedExample } from "./guides/types";

export const torquePulleyTitle = "İki makara, çubukta aynı yönde tork";
export const leftPulleyArm = 0.5;
export const rightPulleyArm = 1.5;

export function torquePulleyAt(weight: number) {
  const ropeForce = weight * rightPulleyArm / (leftPulleyArm + rightPulleyArm);
  return { ropeForce, reaction: weight };
}

const pulleyExample: WorkedExample = {
  title: "Biri çubuğu aşağı, biri yukarı çeken iki ip",
  prompt: "Ağırlığı ihmal edilen çubuğun sol ucuna destekten 0,5 m uzakta F aşağı, sağ ucuna 1,5 m uzakta F yukarı ve 40 N yük aşağı uygulanıyor. Çubuk durduğuna göre F ve destek tepkisi nedir?",
  strategy: "İki F’nin dönme etkisini ayrı belirle. Düşey kuvvet toplamı için yönlerin işaretini kullan.",
  steps: [
    { label: "Kuvvetler ve yönleri", expression: "Sol uç −F, sağ uç +F − 40 N", explanation: "Her sabit makara ipin yönünü değiştirir. Çubuğun ucundaki kuvvet, ipin o uçtan uzandığı yöndedir.", figureTitle: torquePulleyTitle },
    { label: "Dönme dengesi", expression: "0,5F + 1,5F = 1,5·40 ⇒ F = 30 N", explanation: "Eksenin solundaki aşağı kuvvet ile sağındaki yukarı kuvvet saatin tersi yönünde döndürür. Sağdaki ağırlık saat yönünde döndürür." },
    { label: "Düşey denge", expression: "N − F + F − 40 = 0 ⇒ N = 40 N", explanation: "Aynı büyüklükteki iki ip kuvveti düşey toplamda birbirini götürür." },
  ],
  answer: "Her ipte 30 N ve destekte yukarı yönlü 40 N.",
  check: "İpler 15 + 45 = 60 N·m, ağırlık ters yönde 60 N·m oluşturur.",
  pitfall: "Kuvvetler zıt yönlü diye torklarının da zıt yönlü olduğunu sanmak.",
};

export const torquePulleySupplement = {
  title: torquePulleyTitle,
  figureTitle: torquePulleyTitle,
  appendSection: true as const,
  paragraphs: [
    "Sürtünmesiz sabit makaralarda her bir ip kendi çekiş büyüklüğünü korur. Serbest uçta ve çubuğun bağlandığı uçta kuvvetin yönü farklı olabilir. Çubukta bir ip sol ucu aşağı, öbürü sağ ucu yukarı çeker. İki serbest uca aynı büyüklükte F uygulanır.",
    "Eksenin iki yanındaki zıt kuvvetler çubuğu aynı yönde döndürür. Aşağı sarkan yük ters yönde döndürür. Düşey kuvvetler toplanınca ip kuvvetleri birbirini götürür ve destek yükün ağırlığı kadar yukarı iter.",
  ],
  summary: "Sabit makaralar kuvvetin yönünü değiştirir. Eksenin iki yanındaki zıt F kuvvetleri aynı yönde tork üretir. Düşey toplamda ip kuvvetleri birbirini götürür.",
  examples: [pulleyExample],
};
