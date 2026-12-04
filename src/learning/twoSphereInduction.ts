import { electroscopeChargeText } from "./electroscopeInduction070";
import type { WorkedExample } from "./guides/types";

export const twoSphereInductionTitle = "İki kürede etki ve ayırma sırası";
export const twoSphereInductionExampleTitle = "Çubuk önce giderse kalan yük";
const transferredCharge = 4;

export const twoSphereStages = ["Başlangıç", "Çubuğu yaklaştır", "Önce küreleri ayır", "Çubuğu önce çek"];

export function twoSphereInduction(rodSign: number, stage: number) {
  const polarized = stage === 1 || stage === 2;
  const near = polarized ? -rodSign * transferredCharge : 0;
  return {
    rodNear: stage === 1,
    separated: stage >= 2,
    near,
    far: near === 0 ? 0 : -near,
  };
}

export function modelCharge(charge: number) {
  return `${electroscopeChargeText(charge)} birim`;
}

const example: WorkedExample = {
  title: twoSphereInductionExampleTitle,
  prompt: "Başlangıçta nötr ve birbirine değen yalıtılmış metal kürelere negatif çubuk yaklaştırılıyor. Önce çubuk uzaklaştırılıp sonra küreler ayrılıyor. Kürelerde hangi net yükler kalır?",
  strategy: "Elektronların iki küre arasında geçebildiği adımı bul. Çubukla küreler temas etmiyor.",
  steps: [
    { label: "Çubuk yakındayken", expression: "K pozitif, L negatif", explanation: "Negatif çubuk temas eden kürelerde elektronları K’den L’ye iter." },
    { label: "Bağ sürerken çubuğu uzaklaştır", expression: "K = 0 ve L = 0", explanation: "Küreler hâlâ birbirine değdiği için elektronlar yeniden dağılır. Küreleri şimdi ayırınca ikisi de nötr kalır.", figureTitle: twoSphereInductionExampleTitle },
  ],
  answer: "İki küre de nötr kalır.",
  check: "Küreleri önce ayırsaydın birbirine zıt yükler kalırdı. İki durumda da kürelerin toplam yükü sıfır.",
  pitfall: "Küreler hâlâ temas ederken oluşan ayrışmayı, kalıcı yük paylaşımı ile karıştırma.",
};

export const twoSphereInductionSupplement = {
  title: twoSphereInductionTitle,
  figureTitle: twoSphereInductionTitle,
  paragraphs: [
    "Yalıtkan ayaklardaki nötr metal küreler birbirine değiyor. Çubuk K’ye yaklaştığında kürelerle temas etmez. Negatif çubuk elektronları K’den L’ye iter. Pozitif çubuk, elektronları L’den K’ye çeker. İki kürenin toplam net yükü sıfır kalır.",
    "Çubuk yerindeyken önce küreleri ayır. Birbirlerine elektron veremedikleri için çubuk uzaklaştırıldıktan sonra da net yükleri eşit büyüklükte ve zıt işaretli kalır. Çubuğu önce çekersen küreler hâlâ temas eder ve elektronlar yeniden dağılır. Sonra ayırdığında ikisi de nötrdür.",
    "Çizimde dört birim, yük korunumu için örnek bir aktarım miktarıdır. Gerçekte miktar çubuğun yükü, uzaklığı ve kürelerin geometrisiyle değişebilir. Eşit büyüklük, iki kürenin toplamının sıfır olmasından gelir.",
  ],
  summary: "Kalıcı zıt yükleri elde etmek için çubuk yanındayken küreleri ayır. Çubuk önce çekilirse temas üzerinden yeniden nötrleşirler.",
  table: {
    headers: ["Ayırma sırası, negatif çubukla", "K’nin son yükü", "L’nin son yükü"],
    rows: [2, 3].map(stage => {
      const { near, far } = twoSphereInduction(-1, stage);
      return [twoSphereStages[stage], modelCharge(near), modelCharge(far)];
    }),
  },
  examples: [example],
  appendSection: true as const,
};
