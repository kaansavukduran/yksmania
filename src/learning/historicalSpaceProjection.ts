import type { WorkedExample } from "./guides/types";

export const spaceProjectionTitle = "Düzleme izdüşümle iki uzay uzunluğunu bul";
export const projectionSide = 3;

export function projectedSpaceLengths(height: number) {
  const length = Math.hypot(height, projectionSide);
  return { length, product: height ** 2 + projectionSide ** 2 };
}

export const spaceProjectionExample: WorkedExample = {
  title: "Bir noktanın iki düzlem köşesine uzaklıklarını çarp",
  scopeNote: "2018 AYT’nin tarihsel uzay izdüşümü sorusuyla ortak beceri, dik üçgende gerçek uzunluğu bulmaktır.",
  prompt: "P noktası bir düzlemden 6 birim yukarıda. P’nin izdüşümü O ile düzlemde bulunan A ve B noktaları, kenarı 3 birim olan bir eşkenar üçgen oluşturuyor. |PA| · |PB| kaçtır?",
  strategy: "Düzlemdeki iki izdüşüm uzunluğunu ayrı yaz. P’nin yüksekliğini iki dik üçgende ortak kullan.",
  steps: [
    { label: "Düzlemdeki iki kısa kenarı oku", explanation: "P’nin ayağı O. Eşkenar üçgende OA ve OB’nin boyları 3 birim.", figureTitle: spaceProjectionTitle },
    { label: "Yükseklikle iki dik üçgen kur", explanation: "PO düzleme dik. POA ve POB dik üçgenlerinde PO = 6 ortak.", expression: "PA² = PB² = 6² + 3² = 45" },
    { label: "Eşit hipotenüslerin çarpımını al", explanation: "İki hipotenüs de √45. Eşit iki çarpanın çarpımı, uzunluğun karesidir.", expression: "|PA| · |PB| = √45 · √45 = 45" },
  ],
  answer: "45 birim²",
  check: "Bir uzaklık √45 birim ve 6 birimlik dik yüksekliğin üzerindedir.",
  pitfall: "Düzlemdeki 3 birimlik izdüşüm ile uzaydaki eğik uzaklığı karıştırma.",
};
