import { actualOpticalDistance, apparentDistanceAt } from "./mebiApparentDistance";
import type { GuideSection, WorkedExample } from "./guides/types";

export const spoonPhotoTitle = "Su dolu bardaktaki kaşık";
export const spoonRefractionTitle = "Kaşığın gerçek ve görünen ucunu karşılaştır";
export const spoonRefractionSolutionTitle = "Su yüzeyine yakın dik bakışta 6 cm";
export const spoonRealCm = 8;

export function spoonObservationAt(incident: number) {
  const { interfaceX, apparent, outgoingAngle } = apparentDistanceAt(incident, 0);
  const scale = spoonRealCm / actualOpticalDistance;
  return { interfaceCm: interfaceX * scale, apparentCm: apparent * scale, outgoingAngle };
}

export const spoonPhotoSection: GuideSection = {
  title: "Bardaktaki kaşığın görünen biçimi",
  figureTitle: spoonPhotoTitle,
  paragraphs: [
    "Fotoğrafta sapı su seviyesinin üstünde ve altındaki geniş metal kısmı bul. Kaşığın bir bölümünün konumu ve genişliği değişmiş gibi görünür. Su ve cam sınırlarından geçerken ışığın yönü değişir.",
    "Bardağın eğri yan duvarı da bu fotoğrafın görünüşüne katılır. Aşağıdaki çizim, suyun açık ve düz üst yüzeyine bakışa odaklanır. Santimetre değerleri çizimdeki model için seçilmiştir.",
  ],
};

export const spoonRefractionSection: GuideSection = {
  title: spoonRefractionTitle,
  figureTitle: spoonRefractionTitle,
  paragraphs: [
    "Su yüzeyinin üzerinden bakınca kaşığın ucundan gelen ışın havaya geçerken normalden uzaklaşır. Göz, gelen ışın doğrultusunu geriye uzatır. Bu uzantının kaşık ucunun düşeyiyle kesiştiği yer, modelde görünen ucu verir.",
    "Kaşık ucunun gerçek derinliği 8 cm. Modelde açı değiştikçe gerçek uç sabit kalır, görünen uç hareket eder. Sürgü açıyı su içinde, yüzeye dik normalden ölçer.",
    "Suya dike yakın bakışta görünen derinlik yaklaşık gerçek derinliğin dörtte üçüdür. Su içindeki açı büyüdüğünde görünen uç yüzeye daha da yaklaşır.",
  ],
};

export const spoonRefractionExample: WorkedExample = {
  title: "Kaşığın 8 cm’deki ucu nerede görünür?",
  prompt: "Kaşığın ucu açık su yüzeyinin 8 cm altında. Havadan suya dike yakın bakılıyor. Suyun kırılma indisi 4/3, havanınki 1. Görünür derinlik yaklaşık kaç santimetredir?",
  strategy: "Havanın suya göre indis oranını gerçek derinlikle çarp.",
  steps: [
    { label: "İndis oranı", expression: "n_hava/n_su = 1/(4/3) = 3/4", explanation: "Göz havada ve kaşık ucu suda." },
    { label: "Görünür yer", expression: "8 cm · 3/4 = 6 cm", explanation: "Görünen uç gerçek uçtan yüzeye 2 cm daha yakındır.", figureTitle: spoonRefractionSolutionTitle },
  ],
  answer: "Yaklaşık 6 cm derinde görünür.",
  check: "Görünen derinliğin gerçekteki 8 cm’den az olması beklenir.",
  pitfall: "İndis sırasını ters çevirerek kaşığı olduğundan daha derinde göstermek.",
};
