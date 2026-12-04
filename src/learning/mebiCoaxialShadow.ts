import type { GuideSection, WorkedExample } from "./guides/types";

export const coaxialShadowTitle = "Aynı eksende iki kaynağın gölgesi";
export const coaxialShadowExampleTitle = "İki gölge yarıçapını karşılaştır";

export const coaxialShadowCases = [
  { label: "K kaynağını yaklaştır", source: "K" },
  { label: "L kaynağını yaklaştır", source: "L" },
  { label: "Diski perdeye yaklaştır", source: "disk" },
  { label: "Perdeyi uzaklaştır", source: "perde" },
] as const;

export function coaxialShadowAt(step: number, distanceChange: number) {
  const caseInfo = coaxialShadowCases[step] ?? coaxialShadowCases[0];
  const discShift = caseInfo.source === "disk" ? distanceChange : 0;
  const screenShift = caseInfo.source === "perde" ? distanceChange : 0;
  const kToDisc = 6 + discShift - (caseInfo.source === "K" ? distanceChange : 0);
  const lToDisc = 3 + discShift - (caseInfo.source === "L" ? distanceChange : 0);
  const discToScreen = 4 + screenShift - discShift;
  const kRadius = 1 + discToScreen / kToDisc;
  const lRadius = 1 + discToScreen / lToDisc;
  return { discShift, screenShift, kToDisc, lToDisc, discToScreen, kRadius, lRadius };
}

export const coaxialShadowSection: GuideSection = {
  title: coaxialShadowTitle,
  figureTitle: coaxialShadowTitle,
  paragraphs: [
    "İki küçük noktasal kaynak, ince opak diskin merkezi ve perdenin merkezi aynı doğru üzerindedir. K diske daha uzak, L daha yakındır. Her kaynağın perde üzerindeki gölgesi merkezde bir dairedir. Şekil, noktasal kaynak ve keskin kenar varsayar.",
    "Disk yarıçapı r, kaynağın diske uzaklığı a ve diskin perdeye uzaklığı b olsun. Benzer üçgenlerle ekrandaki gölge yarıçapı r·(1+b/a) bulunur. Kaynak diske yaklaşırsa perde üzerindeki kendi gölgesi büyür.",
    "İki kaynaktan da ışık gelmeyen iç daire tam gölgedir. Yalnız bir kaynağın ışığının geldiği halka yarı gölgedir. K diske yaklaşır ve L’den daha geride kalırsa iç daire büyür, halka küçülür. L yaklaşırsa dış sınır büyür, iç daire aynı kalır.",
    "Disk perdeye yaklaşırsa kaynaklara olan iki uzaklığı büyür, perdeye olan uzaklığı azalır. İki gölgenin yarıçapı ve yarı gölge halkasının alanı küçülür. Perde uzaklaşırsa iki yarıçap ve halka alanı büyür.",
    "Yarı gölge halkasının alanı dış dairenin alanından iç dairenin alanı çıkarılarak bulunur. Sürgü, seçilen adımda yalnız bir öğenin konumunu değiştirir.",
  ],
};

export const coaxialShadowExample: WorkedExample = {
  title: "İki kaynaktan da ışık almayan bölge nerede?",
  prompt: "Yarıçapı 1 m olan ince diskten K 6 m, L 3 m uzakta. Perde diskten 4 m ötede. Üçü aynı eksende. Tam gölge hangi kaynağın oluşturduğu dairenin sınırına kadar uzanır?",
  strategy: "İki gölgeyi ayrı hesapla. Ortak merkezi olan iki daireden küçük olanın içinde iki ışık da kesilmiştir.",
  steps: [
    { label: "K ve L yarıçapları", expression: "K: 1 + 4/6 = 5/3 m · L: 1 + 4/3 = 7/3 m", explanation: "Daha uzaktaki K, disk arkasında daha küçük bir gölge oluşturur.", figureTitle: coaxialShadowExampleTitle },
    { label: "Kesişim", explanation: "K’nın dairesi L’nin dairesinin içindedir. K’nın dışında ama L’nin içinde kalan halkaya yalnız K’dan ışık gelir." },
  ],
  answer: "Tam gölge, K’nın 5/3 m yarıçaplı iç dairesidir.",
  check: "Halka 5/3 m ile 7/3 m arasında kalır. Dış sınırın dışında iki kaynak da görülebilir.",
  pitfall: "Yalnız bir kaynağın ışığının kesildiği halkayı da tam gölge saymak.",
};
