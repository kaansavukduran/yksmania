import type { GuideSection, WorkedExample } from "./guides/types";

export const forkResonanceTitle = "İkinci diyapazon ne zaman güçlü titreşir?";
export const forkDetunedExampleTitle = "Doğal frekans 420 Hz iken";
export const forkResonanceExampleTitle = "Doğal frekans eşleşince";
export const drivingForkHz = 440;

export function tuningForkResponse(naturalHz: number) {
  // Sabit sürücü ve sönüm için, eşleşmedeki genliğe göre normalize edilmiş kararlı yanıt.
  const dampingTerm = 2 * 15 * drivingForkHz;
  const frequencyTerm = naturalHz ** 2 - drivingForkHz ** 2;
  return dampingTerm / Math.hypot(frequencyTerm, dampingTerm);
}

export const forkResonanceSection: GuideSection = {
  title: forkResonanceTitle,
  figureTitle: forkResonanceTitle,
  paragraphs: [
    "Birinci diyapazona vurduğunda kolları titreşir. Havadaki basınç değişimleri ikinci diyapazona ulaşır ve onu titreşime zorlar. Birinci diyapazondan uzağa gidildikçe etkinin azalması gibi ayrıntıları ayırmak için bu çizimde aradaki uzaklık sabit tutulur.",
    "Doğal frekans, bir cismin serbest bırakıldığında titreşmeye eğilimli olduğu frekanstır. Gelen sesin frekansı buna yaklaştığında enerji aktarımı daha etkili olur ve ikinci diyapazonun titreşim genliği büyür. Bu olaya rezonans denir.",
    "Sürgü ikinci diyapazonun doğal frekansını değiştirir. İlk diyapazon ve gelen ses 440 Hz’de kalır. Genlik göstergesi, aynı sürücü ve sönümle kurulan modelde eşleşmedeki genliğin yüzdesini verir. Deneyde ölçülmüş bir değer değildir.",
  ],
};

export const forkResonanceExample: WorkedExample = {
  title: "İki farklı diyapazondan hangisi daha güçlü titreşir?",
  prompt: "440 Hz’lik bir diyapazon sırayla iki diyapazonu uyarıyor. Bunların doğal frekansları 420 Hz ve 440 Hz. Aynı uzaklık ve sönüm varsayılırsa hangisinin genliği daha büyük olur?",
  strategy: "Gelen sesin frekansını her diyapazonun doğal frekansıyla karşılaştır.",
  steps: [
    { label: "420 Hz’lik diyapazon", explanation: "Frekans farkı 20 Hz’dir. Diyapazon uyarılır, fakat genlik rezonanstaki değerine ulaşmaz.", figureTitle: forkDetunedExampleTitle },
    { label: "440 Hz’lik diyapazon", explanation: "Frekans farkı sıfırdır. Bu modelde eşleşen diyapazonun genliği daha büyüktür.", figureTitle: forkResonanceExampleTitle },
  ],
  answer: "Doğal frekansı 440 Hz olan diyapazon daha büyük genlikle titreşir.",
  check: "Sürgüyü 420 Hz’den 440 Hz’ye getir. Gelen sesin frekansı değişmezken yanıt büyür.",
  pitfall: "420 Hz ikinci diyapazonun doğal frekansıdır. Kaynak sürmeye devam ederken çizimdeki kararlı yanıt, gelen 440 Hz’lik ses tarafından sürülür.",
};
