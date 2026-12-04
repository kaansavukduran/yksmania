import { snellState } from "./forge014Physics";
import type { GuideSection, WorkedExample } from "./guides/types";

export const apparentDistanceTitle = "Suya ve havaya iki yönden bak";
export const apparentDistanceSolutionTitle = "Dik bakışta görünen 2,25 metre";
export const actualOpticalDistance = 3;
export const apparentDistanceModes = ["Havadan sudaki cisme", "Sudan havadaki cisme"];

const air = 1;
const water = 4 / 3;
const radians = (degrees: number) => degrees * Math.PI / 180;

export function apparentDistanceAt(incident: number, mode: number) {
  const objectInWater = mode === 0;
  const sourceIndex = objectInWater ? water : air;
  const observerIndex = objectInWater ? air : water;
  const side = objectInWater ? -1 : 1;
  const { angle } = snellState(sourceIndex, observerIndex, incident);
  if (angle === null) throw new Error("No light reaches the observer in this model range");
  const interfaceX = actualOpticalDistance * Math.tan(radians(incident));
  const nearNormal = actualOpticalDistance * observerIndex / sourceIndex;
  const apparent = incident === 0 ? nearNormal : interfaceX / Math.tan(radians(angle));
  return { side, interfaceX, apparent, nearNormal, outgoingAngle: angle };
}

export const apparentDistanceSection: GuideSection = {
  title: apparentDistanceTitle,
  figureTitle: apparentDistanceTitle,
  paragraphs: [
    "Göz, kendisine ulaşan ışınları düz gelmiş gibi geriye uzatır. Bir ışın yüzeye dik, diğeri eğik ilerlediğinde geri uzantıların kesiştiği yer cismin görünen yeridir. Kesikli uzantı boyunca gerçekte ışık ilerlemez.",
    "Havadan sudaki cisme bakarsan görünen yer yüzeye yaklaşır. Sudan havadaki cisme bakarsan görünür yer yüzeyden uzaklaşır. Karşılaştırırken cisim tarafıyla gözlemci tarafını karıştırma.",
    "Dik bakışa yakın açılarda görünen uzaklık yaklaşık gerçek uzaklık × gözlemci indisi / cisim indisi olur. Açıyı büyüttüğünde aynı sayının tam kalmadığını modelde oku. Cisim yerinde dururken ışınlardan çıkarılan konum değişir.",
  ],
};

export const apparentDistanceExample: WorkedExample = {
  title: "Üç metre derindeki cismin görünür yeri",
  prompt: "Suyun indisi 4/3, havanın indisi 1. Havadan suya yüzeye yakın dik doğrultuda bakan biri, gerçekte 3 m derindeki cismi yaklaşık kaç metre derinde görür?",
  strategy: "Cisim sudadır, gözlemci havada. Oranı gözlemci indisi bölü cisim indisi olarak yaz.",
  steps: [
    { label: "İndis oranı", expression: "n_gözlemci/n_cisim = 1/(4/3) = 3/4", explanation: "Işık kırıldıktan sonra hava tarafındaki göze ulaşır." },
    { label: "Görünür derinlik", expression: "h′ ≈ 3 × 3/4 = 2,25 m", explanation: "Geri uzantı su yüzeyine daha yakın bir nokta verir.", figureTitle: apparentDistanceSolutionTitle },
  ],
  answer: "Görünür derinlik yaklaşık 2,25 m.",
  check: "Cisim 3 m’de kalır. Görünen uzaklığın 3 m’den küçük olması beklenir.",
  pitfall: "Su ve hava indislerini ters sıraya koymak.",
};
