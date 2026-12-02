import type { GuideSection, WorkedExample } from "./guides/types";

export const discreteRevenueTitle = "Geliri tam sayılı fiyat adımlarında karşılaştır";
export const discreteRevenueExampleTitle = "Sürekli tepenin iki komşusunu dene";

const startPrice = 30;
const startCustomers = 600;
const priceStep = 4;
const customersLost = 40;
export const maxPriceSteps = startCustomers / customersLost;
export const continuousRevenueBest = (priceStep * startCustomers - customersLost * startPrice) / (2 * priceStep * customersLost);
const number = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });
export const revenueNumber = (value: number) => number.format(value);

export function subscriptionRevenue(steps: number) {
  const price = startPrice + steps * priceStep;
  const customers = startCustomers - steps * customersLost;
  return { price, customers, revenue: price * customers };
}

export const discreteRevenueTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Artış sayısı", "Fiyat (TL)", "Abone", "Gelir (TL)"],
  rows: [0, 3, 4, 5, maxPriceSteps].map((steps) => {
    const { price, customers, revenue } = subscriptionRevenue(steps);
    return [steps, price, customers, revenue].map(revenueNumber);
  }),
};

export const discreteRevenueExample: WorkedExample = {
  title: discreteRevenueExampleTitle,
  prompt: "Bir abonelik 30 TL iken 600 kişi kullanıyor. Her 4 TL artışta 40 kişi ayrılıyor. Fiyat yalnız 4 TL’lik adımlarla artırılabilir. En yüksek toplam gelir hangi fiyatta olur?",
  strategy: "Fiyatı ve abone sayısını aynı k artış adedinden yaz. Gelir grafiğinin tepesine yakın iki tam sayıyı karşılaştır.",
  steps: [
    { label: "Geliri tek değişkene bağla", explanation: "k artışta fiyat 30 + 4k, abone sayısı 600 − 40k. Abone sayısı negatif olamayacağı için 0 ≤ k ≤ 15.", expression: "G(k) = (30 + 4k)(600 − 40k)", figureTitle: discreteRevenueTitle },
    { label: "Sürekli tepeyi bul", explanation: "G(k) = 18.000 + 1.200k − 160k². Türevi 1.200 − 320k. Bu ifade k = 3,75’te sıfır olur ve işareti artıdan eksiye geçer." },
    { label: "Tam sayılı kararları karşılaştır", explanation: "Sürekli tepenin komşuları 3 ve 4’tür. Üç artışta 42 × 480 = 20.160 TL, dört artışta 46 × 440 = 20.240 TL." },
  ],
  answer: "46 TL. 440 abone ve 20.240 TL gelir.",
  check: "Beş artışta gelir 50 × 400 = 20.000 TL. Grafikte dördüncü artıştan sonra gelir azalır.",
  pitfall: "3,75 artış önerme. Türev tepeyi buldurur, satış koşulu artış adedini tam sayıya sınırlar.",
};
