import type { WorkedExample } from "./guides/types";

export const ionicLewisTransferTitle = "Na’dan Cl’ye bir Lewis noktası taşı";
export const ionicLewisFinalTitle = "Na⁺ ve Cl⁻ uç durumunu say";

const sodiumProtons = 11;
const chlorineProtons = 17;

export function ionicTransferCounts(after: boolean) {
  const transferred = after ? 1 : 0;
  return { sodium: sodiumProtons - transferred, chlorine: chlorineProtons + transferred, total: sodiumProtons + chlorineProtons };
}

const worked: WorkedExample = {
  title: "Na ve Cl’den iyonlar oluşunca toplam değişir mi?",
  prompt: "Başlangıçta nötr Na’da 11, nötr Cl’de 17 elektron var. Na dıştaki bir elektronunu Cl’ye verir. İki iyonun yükleri, toplam ve Lewis noktaları ne olur?",
  strategy: "Her proton sayısını sabit tut. Bir elektronu Na’dan çıkarıp aynı elektronu Cl’ye ekle.",
  steps: [
    { label: "İki nötr atomu say", explanation: "Na bir, Cl yedi değerlik elektronu gösterir. Bütün elektronlar için iki atom toplam 28 taşır.", expression: "11 + 17 = 28" },
    { label: "Verilen elektronu izle", explanation: "Na⁺ 10 elektronlu ve noktasız. Cl⁻ 18 elektronlu ve sekiz noktalı. Sembollerin yük işareti fazla veya eksik elektronu anlatır.", expression: "(11 − 1) + (17 + 1) = 28", figureTitle: ionicLewisFinalTitle },
  ],
  answer: "Na⁺ için 10 toplam elektron, 0 Lewis noktası. Cl⁻ için 18 toplam elektron, 8 Lewis noktası. İki tanecikte toplam 28 elektron.",
  check: "Çekirdekler 11 ve 17 proton taşımaya devam eder. Oluşan zıt yükler birbirini çeker.",
  pitfall: "Lewis sembolündeki sıfır noktadan yola çıkıp Na⁺’ta hiç elektron kalmadığını düşünmek.",
};

export const ionicTransferSupplement = {
  title: ionicLewisTransferTitle,
  figureTitle: ionicLewisTransferTitle,
  paragraphs: [
    "Na ve Cl’nin noktalarını say. Aktarım kontrolünü ilerletince Na’nın dıştaki elektronu Cl’nin dördüncü çiftini tamamlar. İyonların oluşması iki çekirdeğin proton sayısını değiştirmez.",
    "Na⁺ işareti bir elektron kaybını, Cl⁻ işareti bir elektron kazanımını gösterir. Zıt yükler arasında çekim oluşur. Katı NaCl’de bu çekim, iki iyonun ötesinde bütün örgüye yayılır.",
  ],
  summary: "Na bir elektron verir, Cl bir elektron alır. 11 + 17 ile 10 + 18 aynı toplamı verir. Na⁺ noktasız, Cl⁻ sekiz noktalı çizilir.",
  appendSection: true as const,
  examples: [worked],
};
