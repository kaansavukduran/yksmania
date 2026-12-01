import type { GuideSection, WorkedExample } from "./guides/types";

export const hydrationTitle = "İyon çevresinde su nasıl yönelir?";
export const hydrationExampleTitle = "Na⁺ ve Cl⁻ çevresine suyu doğru yönde yerleştir";

export const hydrationCases = [
  { ion: "Na⁺", toward: "O", charge: "δ−", towardCount: 1, type: "Katyon" },
  { ion: "Cl⁻", toward: "H", charge: "δ+", towardCount: 2, type: "Anyon" },
] as const;

export const hydrationTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["İyon", "Su molekülünün iyona dönük ucu", "Etkileşim"],
  rows: hydrationCases.map(({ ion, toward, charge }) => [ion, `${toward} (${charge})`, "İyon-dipol"]),
};

export const hydrationExample: WorkedExample = {
  title: hydrationExampleTitle,
  prompt: "Na⁺ ve Cl⁻ suda birbirinden ayrıldı. Her iyonun yakınında suyun hangi ucu baskın olarak iyona yönelir?",
  strategy: "İyonun işaretini belirle. Suyun zıt işaretli kısmi yük taşıyan ucunu seç.",
  steps: [
    { label: "Na⁺ için O ucunu bul", explanation: "Na⁺ pozitiftir. Suyun kısmi negatif O ucu Na⁺ çevresine yönelir.", figureTitle: hydrationTitle },
    { label: "Cl⁻ için H uçlarını bul", explanation: "Cl⁻ negatiftir. Suyun kısmi pozitif H uçları iyona yönelir. Şemada Cl⁻ adımına geç ve bir su molekülünün iki H atomunu birlikte izle." },
    { label: "Etkileşimin adını söyle", explanation: "Tam yüklü bir iyon ile polar su molekülü arasındaki bu çekim iyon-dipol etkileşimidir." },
  ],
  answer: "Na⁺ çevresinde O (δ−), Cl⁻ çevresinde H (δ+) uçları iyona dönüktür.",
  check: "Şemanın son adımında iki iyonu yan yana karşılaştır. Her birinde merkeze daha yakın olan atomları bul.",
  pitfall: "δ işareti su içindeki kısmi yükü gösterir. H ve O bu modelde molekülün parçasıdır.",
};
