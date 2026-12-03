import type { GuideSection, WorkedExample } from "./guides/types";

export const waterStockTitle = "Bir yüzdeyi okumadan önce paydasını sor";

export const waterStockGroups = [
  {
    denominator: "Dünya’daki tüm su",
    parts: [
      { label: "Tuzlu su", share: 97.5 },
      { label: "Tatlı su", share: 2.5 },
    ],
  },
  {
    denominator: "Yalnız tatlı su",
    parts: [
      { label: "Buz ve kalıcı kar", share: 68.7 },
      { label: "Tatlı yer altı suyu", share: 30.1 },
      { label: "Yüzey ve diğer tatlı su", share: 1.2 },
    ],
  },
] as const;

export const waterStockNumber = new Intl.NumberFormat("tr-TR", {
  maximumFractionDigits: 2,
});

export const waterStockTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Payda", "Su türü", "Yaklaşık pay"],
  rows: waterStockGroups.flatMap(({ denominator, parts }) =>
    parts.map(({ label, share }) => [denominator, label, `%${waterStockNumber.format(share)}`]),
  ),
};

export const waterStockExample: WorkedExample = {
  title: "Tatlı suyun payını tekrar yüzde 100 yap",
  prompt: "Tüm suyu temsil eden 1000 eş hacim birimi düşün. Bu suyun %2,5’i tatlı. Tatlı suyun %68,7’si buz ve kalıcı karda. İkinci yüzdeyi hangi hacme uygulamalısın?",
  strategy: "İlk yüzdeyi bütün suya uygula. İkinci yüzde için yalnız tatlı suyu yeni payda yap.",
  steps: [
    { label: "Tüm su", expression: "1000 × 0,025 = 25", explanation: "25 birim tatlı su çıkar." },
    { label: "Tatlı su", expression: "25 × 0,687 ≈ 17,18", explanation: "İkinci payda 25 birimdir. Buz ve kalıcı kar yaklaşık 17,18 birim kaplar.", figureTitle: waterStockTitle },
  ],
  answer: "İkinci yüzdeyi 25 birime uygula. Yaklaşık 17,18 birim buz ve kalıcı kardır.",
  check: "Buz ve kalıcı karın payı tatlı sudan küçük. Yüzey ve diğer tatlı suyun tümü doğrudan içilebilir sayılmaz.",
  pitfall: "%68,7’yi Dünya’daki bütün suya uygulamak.",
};
