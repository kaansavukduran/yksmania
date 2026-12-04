import type { WorkedExample } from "./guides/types";

export const weightLatitudeTitle = "Aynı kütle, üç farklı ağırlık okuması";
export const weightLatitudeSolutionTitle = "Kütle aynı, kutuptaki ağırlık daha büyük";
export const approximateGravitySites = [
  { name: "Ekvator", gravity: 9.78 },
  { name: "Ortalama değer", gravity: 9.81 },
  { name: "Kutup", gravity: 9.84 },
] as const;

export const latitudeMass = { label: "Cismin kütlesi", min: 1, max: 6, step: .5, init: 4, unit: " kg" };

export function latitudeWeightAt(mass: number, site: number) {
  const { gravity } = approximateGravitySites[site];
  return { gravity, weight: mass * gravity };
}

const example: WorkedExample = {
  title: "4 kg kutu ekvatordan kutba giderse",
  prompt: "Bir kutunun kütlesi 4 kg. Aynı düzenekle kutu ekvatorda ve kutupta durgunken tartılıyor. g değerlerini 9,78 ve 9,84 N/kg al. Ağırlık farkı nedir?",
  strategy: "Kütle sabit. Ağırlık için her konumda mg hesapla veya g farkını doğrudan kütleyle çarp.",
  steps: [
    { label: "Ekvatordaki ağırlığı bul", expression: "4 × 9,78 = 39,12 N", explanation: "kg ile N/kg çarpıldığında birim newton olur." },
    { label: "Kutuptaki ağırlığı bul", expression: "4 × 9,84 = 39,36 N", explanation: "Aynı 4 kg’lık cisme, daha büyük g daha büyük ağırlık verir.", figureTitle: weightLatitudeSolutionTitle },
    { label: "Farkı hesapla", expression: "39,36 − 39,12 = 0,24 N", explanation: "Kütle değişmediği için fark yalnız yer çekimi ivmesinden gelir." },
  ],
  answer: "Kutupta ağırlık 0,24 N daha büyüktür. Kütle iki yerde de 4 kg.",
  check: "4 × (9,84 − 9,78) = 0,24 N.",
  pitfall: "Dinamometrenin kuvvet okumasını kilogram cinsinden kütle sanmak.",
};

export const weightLatitudeSupplement = {
  title: weightLatitudeTitle,
  figureTitle: weightLatitudeTitle,
  paragraphs: [
    "Ağırlık, bulunduğu yerde Dünya’nın cisme uyguladığı çekim kuvvetidir. G = mg, birimi N. g hem N/kg hem m/s² ile yazılabilir.",
    "Yaylı dinamometre, yayı ne kadar çektiğini bir kuvvet ölçeğine çevirir. Dijital dinamometre de kuvveti ölçer. Cisim durgun asılıysa dinamometrenin çekiş büyüklüğü ağırlığa eşittir.",
    "Modelde yaklaşık 9,78 N/kg ekvator ve 9,84 N/kg kutup değerlerini karşılaştır. 9,81 N/kg tipik ortalama, 10 N/kg ise bazı sorularda açıkça verilen yuvarlamadır.",
  ],
  summary: "Kütle kg ile, ağırlık N ile ölçülür. Aynı kütlenin ağırlığı g ile değişir.",
  examples: [example],
  appendSection: true as const,
};
