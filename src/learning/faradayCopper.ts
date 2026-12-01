import type { GuideSection, WorkedExample } from "./guides/types";
import { fmt } from "./sectionFigures/figureKit";

export const faradayCopperTitle = "Elektron molünden ürün molüne geç";
export const faradayCopperExampleTitle = "Aynı bakır kütlesi iki farklı ayarla oluşur mu?";
export const faradayCopperCurrents = [2, 4];
export const faradayConstant = 96_500;
export const copperMolarMass = 63.5;

export function faradayCopper(current: number, minutes: number) {
  const seconds = minutes * 60;
  const charge = current * seconds;
  const electronMoles = charge / faradayConstant;
  const copperMoles = electronMoles / 2;
  return { seconds, charge, electronMoles, copperMoles, massGrams: copperMoles * copperMolarMass };
}

export const faradayCopperComparison: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Akım (A)", "Süre (dk)", "Yük (C)", "Bakır (g)"],
  rows: [[2, 15], [2, 30], [4, 15], [4, 30]].map(([current, minutes]) => {
    const { charge, massGrams } = faradayCopper(current, minutes);
    return [String(current), String(minutes), String(charge), fmt(massGrams, 2)];
  }),
};

const equalCharge = faradayCopper(2, 30);
const doubleCharge = faradayCopper(4, 30);
const copperMass = fmt(equalCharge.massGrams, 2);
const doubledMass = fmt(doubleCharge.massGrams, 2);

export const faradayCopperExample: WorkedExample = {
  title: faradayCopperExampleTitle,
  prompt: "Üç kaplama denemesinde yeterli Cu²⁺ ve %100 akım verimi var. A: 2 A ve 30 dk. B: 4 A ve 15 dk. C: 4 A ve 30 dk. Hangi ikisinde aynı bakır kütlesi birikir?",
  strategy: "Süreyi saniyeye çevir ve Q = I · t ile yükleri karşılaştır. Aynı iyon ve verimde eşit yük eşit kütle verir.",
  steps: [
    { label: "Süreleri dönüştür", explanation: "30 dk = 1800 s, 15 dk = 900 s." },
    { label: "Yükleri karşılaştır", explanation: `A ve B için Q = ${equalCharge.charge} C. C için Q = ${doubleCharge.charge} C.` },
    {
      label: "Elektron sayısından bakır kütlesine geç",
      explanation: `Yükü F’ye bölerek elektron molünü bul. Cu²⁺ iyonu iki elektron aldığı için sonucu ikiye böl. 63,5 g/mol ile çarpınca A ve B yaklaşık ${copperMass} g, C yaklaşık ${doubledMass} g verir.`,
      figureTitle: faradayCopperTitle,
    },
  ],
  answer: "A ve B eşit bakır kütlesi verir.",
  check: "Şemada 2 A ile 30 dk ve 4 A ile 15 dk seç. Yük ve biriken kütlenin aynı kaldığını gör.",
  pitfall: "Akım iki katına çıktığında süre yarıya inerse yük değişmez.",
};
