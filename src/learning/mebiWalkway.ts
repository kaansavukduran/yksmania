import type { WorkedExample } from "./guides/types";

export const walkwayTitle = "Yürüyen platformda kime göre hareket?";
export const walkwaySolutionTitle = "Aynı yolcu, iki gözlemci";
export const walkwaySpeed = .8;
export const riderSpacing = 2;

export function walkwayPositions(seconds: number, observerOnBelt: boolean) {
  const advance = walkwaySpeed * seconds;
  const origin = observerOnBelt ? advance : 0;
  return { floor: 0 - origin, firstRider: advance - origin, secondRider: advance + riderSpacing - origin };
}

const example: WorkedExample = {
  title: "Yan yana giden yolcular birbirini nasıl görür?",
  prompt: "Bir platform yere göre doğuya 0,8 m/s hızla gidiyor. A ve B platformda ayakta duruyor. 5 s sonra B’nin yere ve A’ya göre yer değiştirmesi nedir?",
  strategy: "Önce yere göre iki konumu bul. Sonra A’yı referans alarak aralarındaki farkın değişip değişmediğine bak.",
  steps: [
    { label: "Yere göre bak", expression: "0,8 m/s × 5 s = 4 m doğu", explanation: "Platform iki yolcuyu yere göre aynı yönde ve aynı miktarda taşır." },
    { label: "A’yı referans al", expression: "4 m − 4 m = 0 m", explanation: "A da aynı miktarda ilerler. B’nin A’ya olan yönlü uzaklığı sabit kalır.", figureTitle: walkwaySolutionTitle },
  ],
  answer: "B yere göre 4 m doğuya gider. A’ya göre yer değiştirmesi 0 m’dir.",
  check: "İki yolcu başlangıçta arasında 2 m varsa 5 s sonra aralarında yine 2 m vardır.",
  pitfall: "0 m yer değiştirmeyi aralarındaki uzaklığın 0 m olmasıyla karıştırmak.",
};

export const walkwaySupplement = {
  title: walkwayTitle,
  figureTitle: walkwayTitle,
  paragraphs: [
    "A ve B yürüyen platformun üzerinde ayakta bekliyor. Gözlemci yerde duruyorsa iki yolcunun da konumu değişir. Hareketi platformdaki A’ya göre izlersen B’nin konumu sabit kalır.",
    "Göreli konum için cismin yere göre konumundan gözlemcinin yere göre konumunu çıkar. Gözlemci değiştiğinde cismin aynı hareketi farklı görünür.",
  ],
  summary: "Önce gözlemciyi seç. Sonra cismin konumunun o gözlemciye göre değişip değişmediğine bak.",
  appendSection: true as const,
  examples: [example],
};

export const walkwayPhotoTitle = "Platform ve sabit yol yan yana";

export const walkwayPhotoSupplement = {
  title: walkwayPhotoTitle,
  figureTitle: walkwayPhotoTitle,
  paragraphs: [
    "Brüksel Havalimanı’ndaki fotoğrafta hareketli bantlar ile yanlarındaki sabit yürüyüş yolu seçiliyor. Platformun hareketini incelemek için sabit zemin ile bant üzerindeki bir yolcuyu ayrı ayrı izle.",
    "Tek bir fotoğraftan sürat hesabı yapılamaz. Aşağıdaki model, aynı karşılaştırmayı seçilmiş bir sürat ve ölçülebilen zamanla gösterir.",
  ],
  summary: "Sabit zemin ve platform ayrı referanslar sağlar.",
  appendSection: true as const,
};
