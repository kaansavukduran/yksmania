import type { WorkedExample } from "./guides/types";

export const clubBudgetTitle = "Üç ayın bütçesini aynı tabloda izle";
export const defaultBookExpense = 600;
export const budgetNumber = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 });

const monthData = [
  { month: "Eylül", income: 1850 },
  { month: "Ekim", income: 1250 },
  { month: "Kasım", income: 1500 },
] as const;

export function clubBudget(bookExpense = defaultBookExpense) {
  let balance = 0;
  return monthData.map(({ month, income }, index) => {
    const expense = 1100 + (index === 1 ? bookExpense : 0);
    const difference = income - expense;
    balance += difference;
    return { month, income, expense, difference, balance };
  });
}

export const clubBudgetExample: WorkedExample = {
  title: "Aylık fark ile birikmiş bakiyeyi ayır",
  prompt: "Okul kulübü eylüle 0 TL ile başlıyor. Eylülde 1.850 TL, ekimde 1.250 TL, kasımda 1.500 TL gelir var. Her ay 1.100 TL düzenli gider ve ekimde ayrıca 600 TL kitap gideri var. Ekimde aylık fark nedir? Kasım sonunda kaç TL kalır?",
  strategy: "Her ay için gelirden gideri çıkar. Elde kalan bakiyeyi sonraki aya taşı.",
  steps: [
    { label: "Eylül bakiyesini bul", explanation: "1.850 − 1.100 = 750 TL. Eylülden ekime 750 TL kalır.", figureTitle: clubBudgetTitle },
    { label: "Ekimde tek seferlik gideri ekle", explanation: "1.250 − (1.100 + 600) = −450 TL aylık farktır. Eylülden kalan 750 TL ile ekim sonu bakiye 300 TL olur." },
    { label: "Kasım farkını bakiyeye ekle", explanation: "Kasımın farkı 1.500 − 1.100 = 400 TL. 300 + 400 = 700 TL kalır." },
  ],
  answer: "Ekimde o aya ait fark −450 TL. Kasım sonunda toplam bakiye 700 TL.",
  check: "Çizimde ekim ayını açıp kitap giderini 0 TL’ye indir. Yalnız ekim giderinin değiştiğini, sonraki bakiyelerin 600 TL arttığını gör.",
  pitfall: "Bir ayın gideri gelirini aşınca önceki aylardan kalan parayı sıfır sayma.",
};
