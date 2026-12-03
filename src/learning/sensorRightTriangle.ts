import type { WorkedExample } from "./guides/types";

export const sensorRightTriangleTitle = "İki ölçümde değişmeyen dik kenarı bul";
export const sensorStart = 80;
export const sensorOffset = 60;

export function sensorDistances(travel: number) {
  const remaining = sensorStart - travel;
  return { remaining, first: Math.hypot(sensorStart, sensorOffset), second: Math.hypot(remaining, sensorOffset) };
}

export const sensorRightTriangleExample: WorkedExample = {
  title: "İki uzaklıktan yana doğru olan açıklığı ayır",
  prompt: "Bir ölçüm arabası bir engele doğru düz bir hat üzerinde ilerliyor. Başta arabadan işarete eğik uzaklık 100 cm. Araba 69 cm ilerledikten sonra bu uzaklık 61 cm. İşaretin ilerleme doğrusu üzerindeki dik izdüşümüne ulaşmak için araba kaç santimetre daha ilerlemelidir?",
  strategy: "İki dik üçgenin ortak olan yanal kenarını, Pisagor eşitliklerini çıkararak ele.",
  steps: [
    { label: "İki üçgendeki kenarları adlandır", explanation: "Son kalan uzaklık x olsun. İlk ilerleme doğrultusundaki kenar x + 69, ikisindeki yanal açıklık aynı bilinmeyen a.", figureTitle: sensorRightTriangleTitle },
    { label: "Ortak kareyi çıkar", explanation: "İlk ve son Pisagor denklemlerinde a² aynı terim. Eşitlikleri birbirinden çıkar.", expression: "100² − 61² = (x + 69)² − x² = 138x + 4761" },
    { label: "Kalan uzaklığı çöz", explanation: "Soldaki 6279’dan 4761 çıkar. Kalan 1518’i 138’e böl.", expression: "x = 11 cm" },
  ],
  answer: "11 cm",
  check: "Yanal açıklık 60 cm olduğunda ilk üçgen 60–80–100, son üçgen 11–60–61 olur.",
  pitfall: "Eğik uzaklıkların farkını arabanın düz hatta aldığı yol kabul etme.",
};
