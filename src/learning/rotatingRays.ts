import type { WorkedExample } from "./guides/types";

export const rotatingRaysTitle = "Zıt yönlerde dönen iki ışının dikliğini sına";
export const rayChoices = [
  { clockwise: 15, counterclockwise: 30 },
  { clockwise: 18, counterclockwise: 36 },
  { clockwise: 20, counterclockwise: 30 },
] as const;
export const rayPairs = [
  { clockwiseRay: 3, counterclockwiseRay: 3 },
  { clockwiseRay: 9, counterclockwiseRay: 6 },
] as const;

export function rayPairModel(clockwise: number, counterclockwise: number, step: number) {
  const pair = rayPairs[step];
  const firstTurn = (pair.clockwiseRay - 1) * clockwise;
  const secondTurn = (pair.counterclockwiseRay - 1) * counterclockwise;
  const totalAngle = firstTurn + secondTurn;
  return {
    firstTurn,
    secondTurn,
    totalAngle,
    isPerpendicular: totalAngle % 180 === 90,
    clockwiseRayCount: 180 / clockwise + 1,
  };
}

export const rotatingRaysExample: WorkedExample = {
  title: "İki diklik koşulundan ışın sayısını bul",
  prompt: "İki çizim kalemi ilk ışınını yukarıya çiziyor. İlki saat yönünde her defasında a°, ikincisi ters yönde b° dönüp yeni bir ışın çiziyor. Her biri 180°’yi tamamlayıp duruyor. 3. ışınları birbirine dik. Birincinin 9. ışını ikincinin 6. ışınına dik. İlk kalem toplam kaç ışın çizer?",
  strategy: "İlk ışın dönüş yapılmadan çizilir. Işın numarasından bir eksilt, zıt yönlerdeki açıları topla.",
  steps: [
    { label: "İlk diklik koşulunu yaz", explanation: "İki üçüncü ışın için toplam dönüş 2a + 2b. Dokuzuncu ve altıncı ışınlar var olduğundan 8a ≤ 180° ve 5b ≤ 180°. Bu nedenle ilk çift 270°’ye ulaşamaz.", expression: "2a + 2b = 90°", figureTitle: rotatingRaysTitle },
    { label: "İkinci dikliğin açısını belirle", explanation: "İkinci çiftin toplam açısı ilkinden büyük ve en çok 360°. Dik doğrultu bu aralıkta ancak 270° olabilir.", expression: "8a + 5b = 270°" },
    { label: "Dönüşleri ışın sayısına çevir", explanation: "a + b = 45° ile ikinci eşitlikten 3a = 45° çıkar. İlk kalem 12 dönüş yapar, başlangıçta da bir ışın çizmişti.", expression: "180° / 15° + 1 = 13" },
  ],
  answer: "13 ışın.",
  check: "a = 15°, b = 30°. Toplam dönüşler 90° ve 270° olur. Her kalem 180°’yi tam tamamlar.",
  pitfall: "Dikliği yalnız yönlü 90° sanma. Zıt yönlerde toplam 270° de doğrultuları dik yapar.",
};
