import type { GuideSection, WorkedExample } from "./guides/types";

export const pistonCompressionTitle = "Gaz hacmi ve çeper çarpışmaları";
export const pairedThermometerTitle = "Dört değişken ve birimler";

export const celsiusMinimum = 0;
export const celsiusMaximum = 100;
export const kelvinFromCelsius = (celsius: number) => celsius + 273.15;
export const kelvinText = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });
export const compressionModel = { relativeStartVolume: 2, initialParticles: 12 } as const;

export const gasMeasurementTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Nicelik", "Ölçülen özellik", "Birim ve eşdeğer"],
  rows: [
    ["P · Basınç", "Çeperde birim alana etki", "1 atm = 101,325 kPa = 760 Torr ≈ 760 mmHg"],
    ["V · Hacim", "Gazın yayıldığı boşluk", "1 L = 1 dm³ = 1000 mL = 1000 cm³"],
    ["T · Mutlak sıcaklık", "Ortalama öteleme enerjisiyle ilişkili", "T (K) = t (°C) + 273,15"],
    ["n · Madde miktarı", "Belirtilen tanecik türünün sayısı", "1 mol = 6,02214076 × 10²³ tanecik"],
  ],
};

export const pistonCompressionExample: WorkedExample = {
  title: "Piston inince gaz tanecikleri nereye gider?",
  prompt: "Sızdırmaz silindirde sıcaklığı sabit gazın hacmi 2V’den V’ye düşüyor. Gaz miktarı, tanecik yoğunluğu ve basınç nasıl değişir?",
  strategy: "Kapalı silindirde tanecik sayısını sabit tut. Değişen hacmi çizimden oku.",
  steps: [
    { label: "Aynı tanecikler", explanation: "Gaz girip çıkmaz. Modelde iki durumda da 12 nokta bulunur.", figureTitle: pistonCompressionTitle },
    { label: "Daha küçük hacim", explanation: "Aynı tanecik sayısı yarı hacimde. Birim hacme iki kat tanecik düşer." },
    { label: "Çeper etkisi", explanation: "Sıcaklık aynıyken çeperdeki ortalama etki artar. İdeal modelde PV sabit olduğundan basınç iki katına çıkar." },
  ],
  answer: "Miktar sabit kalır. Tanecik yoğunluğu iki katına çıkar. Sabit sıcaklıktaki ideal gazın basıncı da iki katına çıkar.",
  check: "T ve n sabitse P₁ · 2V = P₂ · V, yani P₂ = 2P₁.",
  pitfall: "Sıkıştırıldığında tanecik sayısının veya tek taneciğin boyutunun azaldığını sanmak.",
};
