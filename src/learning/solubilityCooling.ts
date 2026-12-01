import type { GuideSection, WorkedExample } from "./guides/types";

export const solubilityCoolingTitle = "Soğuyunca kaç gram kristal kalır?";
export const solubilityCoolingExampleTitle = "60 gram tuzun ne kadarı kristallenir?";
export const coolingSolubilities = [
  { temperature: 20, saltX: 20, saltY: 18 },
  { temperature: 30, saltX: 30, saltY: 20 },
  { temperature: 40, saltX: 45, saltY: 22 },
  { temperature: 50, saltX: 60, saltY: 24 },
  { temperature: 60, saltX: 90, saltY: 26 },
] as const;
export const coolingSaltMass = 60;

export function coolingBalance(capacity: number) {
  const dissolved = Math.min(coolingSaltMass, capacity);
  const crystals = coolingSaltMass - dissolved;
  const state = coolingSaltMass < capacity ? "doymamış"
    : crystals > 0 ? "doymuş ve tabanda katı var" : "doymuş ve tabanda katı yok";
  return { dissolved, crystals, state };
}

export const solubilityCoolingTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Sıcaklık (°C)", "X (g/100 g su)", "Y (g/100 g su)", "X kristali (g)"],
  rows: coolingSolubilities.map(({ temperature, saltX, saltY }) =>
    [temperature, saltX, saltY, coolingBalance(saltX).crystals].map(String)),
};

export const solubilityCoolingExample: WorkedExample = {
  title: solubilityCoolingExampleTitle,
  prompt: "60 °C’de 100 g suda 60 g X çözünmüş durumda. Su kaybı olmadan 20 °C’ye soğutulup dengeye gelirse kaç gram X kristali oluşur?",
  strategy: "Eğriden son sıcaklıkta kaç gramın çözünmüş kalabileceğini oku. İlk çözünmüş miktardan bu kapasiteyi çıkar.",
  steps: [
    { label: "Başlangıcı denetle", explanation: "60 °C’de X için sınır 90 g. Verilen 60 g’ın tamamı çözünmüş olabilir." },
    { label: "Soğuk çözeltinin kapasitesini oku", explanation: "Sürgüyü 20 °C’ye getir. X eğrisinde 100 g su için 20 g sınırını bul.", figureTitle: solubilityCoolingTitle },
    { label: "Kütleyi ikiye ayır", explanation: "20 g çözünmüş kalır. 60 − 20 = 40 g tabanda kristal olur." },
  ],
  answer: "40 g X kristali oluşur.",
  check: "20 g çözünmüş X + 40 g kristal, başlangıçtaki 60 g X’i verir.",
  pitfall: "60 °C’de kapasite 90 g olsa da başlangıçta yalnız 60 g çözünmüştü.",
};
