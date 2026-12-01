import type { WorkedExample } from "./guides/types";

export const fertilizationTitle = "X ve Y taşıyan spermleri karşılaştır";
export const spermChromosomes = ["X", "Y"] as const;
const autosomesPerGamete = 22;
const eggChromosome = "X";

export function fertilization(spermChromosome: typeof spermChromosomes[number]) {
  return {
    eggChromosome,
    spermChromosome,
    autosomesPerGamete,
    autosomesAfter: 2 * autosomesPerGamete,
    totalChromosomes: 2 * (autosomesPerGamete + 1),
    sexChromosomes: eggChromosome + spermChromosome,
  };
}

export const fertilizationExample: WorkedExample = {
  title: "İki gametten 46 kromozomlu zigota",
  prompt: "Olağan okul modelinde X taşıyan yumurta, Y taşıyan spermle birleşiyor. Zigot kaç otozom taşır, eşey kromozomları nelerdir?",
  strategy: "Önce iki gametin katkılarını ayrı yaz. Otozomları topla ve eşey kromozomlarını yan yana getir.",
  steps: [
    { label: "Yumurtanın katkısını yaz", explanation: "Yumurta 22 otozom ile X taşır." },
    { label: "Spermi seç ve birleştir", explanation: "Y taşıyan sperm 22 otozom ile Y getirir. Şekilde Y taşıyan sperm adımına geç ve birleşmeyi izle.", figureTitle: fertilizationTitle },
  ],
  answer: "44 otozom ile X ve Y vardır. Toplam 46 kromozom bulunur.",
  check: "Şekilde X taşıyan sperme dön. Otozom sayısı aynı kalırken eşey kromozomları XX olur.",
  pitfall: "Gametteki 23 kromozomun hepsini otozom olarak sayma.",
};
