import type { WorkedExample } from "./guides/types";

export const oilAndWaterTitle = "Su ve zeytinyağının iki ayrı katmanı";
export const mixtureDensityTitle = "Karışımın özkütlesini sayı doğrusunda bul";
export const mixtureSolutionTitle = "Eşit kütleler, farklı hacimler";

export const mixingDensities = { light: .8, heavy: 1.2 } as const;
export const heavyVolume = 20;

export function mixByVolume(lightVolume: number) {
  const lightMass = mixingDensities.light * lightVolume;
  const heavyMass = mixingDensities.heavy * heavyVolume;
  const mass = lightMass + heavyMass;
  const volume = lightVolume + heavyVolume;
  return { lightMass, heavyMass, mass, volume, density: mass / volume };
}

export const oilAndWaterSupplement = {
  title: oilAndWaterTitle,
  figureTitle: oilAndWaterTitle,
  paragraphs: [
    "Su ile zeytinyağı durgun bir kapta ayrı sıvı katmanları oluşturur. Aynı ortamda zeytinyağı genellikle sudan daha az yoğundur ve üstte kalır. Kabı çalkalamak geçici olarak damlacıklar oluşturabilir. Damlacıkların dağılması, iki sıvının tek sıvı fazı oluşturduğunu göstermez.",
    "Ayrı katmanlarda her sıvının kendi özkütlesi vardır. İki katmanın toplam kütlesini toplam hacme bölersen bütün kabın ortalama değerini bulursun. Bu değer tek bir katmanın özkütlesi değildir.",
  ],
  summary: "Karışmayan iki sıvıda durgun denge. Daha az yoğun zeytinyağı üstte, su altta.",
  appendSection: true as const,
};

const mixtureExample: WorkedExample = {
  title: "Eşit kütlelerle hangi özkütleye yaklaşılır?",
  prompt: "Özkütleleri 0,8 ve 1,2 g/cm³ olan iki sıvıdan 24’er g alınıyor. Homojen karışımda hacimler toplanıyor. Son özkütle ve daha yakın olan bileşen hangisidir?",
  strategy: "Kütleleri biliyorsun. Her sıvının hacmini ayrı hesapla ve karışımın son hacmini bul.",
  steps: [
    { label: "İki hacmi bul", expression: "24/0,8 = 30 cm³; 24/1,2 = 20 cm³", explanation: "Daha az yoğun sıvının hacmi daha büyüktür." },
    { label: "Son özkütleyi hesapla", expression: "ρ = (24 + 24)/(30 + 20) = 0,96 g/cm³", explanation: "Hacimce daha çok katılan sıvının değeri karışım özkütlesine daha yakındır.", figureTitle: mixtureSolutionTitle },
  ],
  answer: "0,96 g/cm³, 0,8 g/cm³’e daha yakındır.",
  check: "0,96 − 0,8 = 0,16. 1,2 − 0,96 = 0,24. Birinci fark daha küçük.",
  pitfall: "Eşit kütleyi eşit hacim sanıp 1 g/cm³ bulmak.",
};

export const mixtureDensitySupplement = {
  title: mixtureDensityTitle,
  figureTitle: mixtureDensityTitle,
  paragraphs: [
    "İki sıvının homojen karıştığını ve son hacmin başlangıç hacimlerinin toplamı olduğunu kabul et. Karışımın özkütlesi, her bileşenin hacim payıyla ağırlıklandırılan ortalamadır. Hacimlerin ikisi de pozitifse sonuç iki bileşen değerinin arasındadır.",
    "Hacimler eşitse sayı doğrusunun orta noktasını bulursun. Hacimce daha fazla eklenen sıvının özkütlesine yaklaşılır. Eşit kütlede daha az yoğun sıvının hacmi daha büyüktür. Hacim küçülmüş ya da büyümüşse son ölçülen hacmi kullan.",
  ],
  summary: "ρ = (ρ₁V₁ + ρ₂V₂)/(V₁ + V₂). Payda yalnız hacimler toplanabiliyorsa bu biçimdedir.",
  appendSection: true as const,
  examples: [mixtureExample],
};
