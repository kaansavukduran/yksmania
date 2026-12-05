import type { WorkedExample } from "./guides/types";
import { waterPressureKPa } from "./mebiHydrostaticFilling";

export const pascalBoundaryTitle = "Pistonun etkisi kabın hangi yüzeylerine ulaşır?";
export const pascalVehicleFigureTitle = "Araba yüküyle iki basıncı ölç";
export const pascalBoundaryExampleTitle = "Arabanın oluşturduğu basınç artışını bul";
export const pascalLoadArea = 0.2;
export const pascalVehicleDepths = [
  { name: "K", depth: 0.4 },
  { name: "L", depth: 0.6 },
] as const;

export function pascalLoadState(force: number) {
  const increment = force / pascalLoadArea / 1000;
  return {
    increment,
    vehicle: pascalVehicleDepths.map(({ name, depth }) => {
      const water = waterPressureKPa(depth);
      return { name, depth, water, total: water + increment };
    }),
  };
}

const vehicleExample: WorkedExample = {
  title: pascalBoundaryExampleTitle,
  prompt: "Ağırlığı 10.000 N olan bir araba, alanı 0,20 m² olan ideal pistonun üstünde. Kapalı sistemde su durgun. K ve L, piston seviyesinden 0,40 ve 0,60 m aşağıda. g = 10 m/s² ve suyun özkütlesi 1000 kg/m³. Araba olmasa ve eklense K ve L'de hava katkısı dışında hangi basınçlar okunur?",
  strategy: "Her noktanın su katkısını bul. Sonra iki ölçüme de piston yükünden gelen aynı artışı ekle.",
  steps: [
    { label: "Araba yokken", expression: "Pₖ = 4 kPa, Pₗ = 6 kPa", explanation: "Her noktadaki su katkısını piston seviyesine göre ρgh ile hesapla." },
    { label: "Pistondaki artış", expression: "ΔP = 10.000 / 0,20 = 50.000 Pa = 50 kPa", explanation: "Araba pistona dik bir ağırlık uygular. İdeal kapalı sıvıda basınç artışı bütün noktalara aynı ulaşır.", figureTitle: pascalVehicleFigureTitle },
    { label: "Araba üzerindeyken", expression: "Pₖ = 4 + 50 = 54 kPa, Pₗ = 6 + 50 = 56 kPa", explanation: "Aynı artışı K ve L'ye ekle. Önceden daha derinde olan L’deki daha büyük okuma korunur." },
  ],
  answer: "Araba yokken K’de 4 kPa, L’de 6 kPa. Araba üzerindeyken K’de 54 kPa, L’de 56 kPa.",
  check: "Basınçların farkı her iki durumda 2 kPa. Bu fark yalnız 0,20 m derinlik farkından gelir.",
  pitfall: "50 kPa artışı K ve L'nin toplam basıncı olarak yazarsan su sütununu kaybedersin.",
};

export const pascalBoundarySupplement = {
  title: pascalBoundaryTitle,
  figureTitle: pascalBoundaryTitle,
  appendSection: true as const,
  paragraphs: [
    "Birinci çizimde yandaki piston itiliyor. K, L, M ve N farklı yüzeylerde. İdeal kapalı sıvıda yalnız pistonun eklediği ΔP karşılaştırılır ve dört noktada da aynıdır.",
    "İkinci çizimde arabayı dik piston taşıyor. Arabanın ağırlığından gelen artış K’deki duvar ve L’deki taban için eşit. Piston seviyesinden daha derindeki L’nin su katkısı ve toplam basıncı daha büyük.",
    "Sürgüde kuvveti sıfıra indir. Ek basınç kaybolur, su sütunundan gelen basınç kalır. Şekillerdeki kuvvet, alan ve derinlik değerleri bu model için seçildi.",
  ],
  summary: "Kapalı durgun sıvıda piston yükü her noktaya aynı ΔP = F/A artışını ekler. Toplam ölçümde düşey ρgh katkısı da kalır.",
  examples: [vehicleExample],
};
