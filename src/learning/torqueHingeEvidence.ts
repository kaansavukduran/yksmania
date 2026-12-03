import type { WorkedExample } from "./guides/types";

export const torqueHingeTitle = "Eğik çubukta menteşenin iki tepkisi";
export const hingeGrid = 0.5;
export const hingeWidth = 4 * hingeGrid;
export const hingeWeight = 40;

export function torqueHingeAt(heightInGridUnits: number) {
  const height = heightInGridUnits * hingeGrid;
  const weightArm = hingeWidth / 2;
  const pull = hingeWeight * weightArm / height;
  return { height, weightArm, pull, reactionX: pull, reactionY: hingeWeight };
}

const torqueHingeExample: WorkedExample = {
  title: "Menteşeye bağlı eğik çubuğu yatay kuvvetle tut",
  prompt: "40 N ağırlığındaki türdeş çubuğun bir ucu O menteşesine bağlı. Öbür uç O’nun 2 m sağında ve 2 m yukarısında. Öbür uçtan yatay sola çekilen çubuk duruyor. Çekme kuvveti ile menteşenin yatay ve düşey tepkileri nedir?",
  strategy: "Önce O’ya göre torku, sonra yatay ve düşey kuvvet toplamlarını sıfırla.",
  steps: [
    { label: "Moment kolları", expression: "d_F = 2 m, d_G = 1 m", explanation: "Yatay kuvvetin kolu düşey yüksekliktir. Ağırlık çubuğun ortasından aşağı etki eder. O’ya yatay uzaklığı 1 m’dir.", figureTitle: torqueHingeTitle },
    { label: "Tork dengesi", expression: "F·2 = 40·1 ⇒ F = 20 N", explanation: "Sola çekiş saatin tersi, ağırlık saat yönünde tork üretir. Menteşe kuvvetlerinin etki doğrusu O’dan geçer." },
    { label: "Kuvvet dengesi", expression: "Nₓ = 20 N, Nᵧ = 40 N", explanation: "Menteşenin sağa tepkisi çekişi, yukarı tepkisi ağırlığı dengeler." },
  ],
  answer: "Çekme kuvveti 20 N sola. Menteşe tepkileri 20 N sağa ve 40 N yukarı.",
  check: "Yatay ve düşey bileşkeler sıfır. O’ya göre iki torkun büyüklüğü 40 N·m ve yönleri ters.",
  pitfall: "Yatay kuvvetin moment kolu yerine çubuğun boyunu kullanmak.",
};

export const torqueHingeSupplement = {
  title: torqueHingeTitle,
  figureTitle: torqueHingeTitle,
  appendSection: true as const,
  paragraphs: [
    "Türdeş çubuğun ağırlığı orta noktadan aşağı etki eder. Üst uca uygulanan sola çekişin doğrultusu yataydır. Bu kuvvet için O’dan kuvvet doğrusuna inen dik parça düşey olur. Çubuğun ağırlığı için aynı dik parça yataydır.",
    "Menteşenin iki tepkisi aynı O noktasında uygulanır. O’ya göre torkları sıfırdır. Yatay ve düşey toplamları yazarken sağa tepki sola çekişi, yukarı tepki ağırlığı dengeler.",
  ],
  summary: "Yatay çekişin moment kolu bağlantı yüksekliği, ağırlığın moment kolu çubuk ortasının yatay uzaklığıdır. Menteşe kuvvetleri O’ya göre tork üretmez.",
  examples: [torqueHingeExample],
};
