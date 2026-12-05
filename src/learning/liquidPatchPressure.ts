import type { WorkedExample } from "./guides/types";
import { modelGravity, waterDensity } from "./mebiHydrostaticFilling";

export const liquidPatchTitle = "K, L ve M’de sıvının basıncı";
export const liquidPatchExampleTitle = "Aynı kaptaki üç yüzeyin basınç sırası";
export const testPatchArea = .01;

export const liquidPatchDepths = [
  { name: "K", depth: .2 },
  { name: "L", depth: .5 },
  { name: "M", depth: .8 },
] as const;

export function liquidPatchState(depth: number, density: number = waterDensity) {
  const pressure = density * modelGravity * depth;
  return { pressureKPa: pressure / 1000, force: pressure * testPatchArea };
}

const example: WorkedExample = {
  title: liquidPatchExampleTitle,
  prompt: "Açık kaptaki durgun su 0,80 m yüksekliğinde. Kenardaki K ve L, serbest yüzeyden 0,20 ve 0,50 m aşağıda. M tabanda. ρ = 1000 kg/m³, g = 10 m/s². Suyun bu üç noktadaki basınçlarını sırala.",
  strategy: "Her noktanın yüzeyden düşey uzaklığını kullan. Atmosfer basıncı istenen su katkısına dahil edilmez.",
  steps: [
    { label: "Düşey uzaklıkları bul", explanation: "K 0,20 m, L 0,50 m ve M 0,80 m derinde. Kaptaki yatay konumun veya duvar boyunca çizilen uzunluğun rolü yok." },
    { label: "Basınçları hesapla", expression: "Pₖ = 2 kPa, Pₗ = 5 kPa, Pₘ = 8 kPa", explanation: "ρg sabit. Düşey derinlik arttığında sıvının basıncı artar.", figureTitle: liquidPatchTitle },
    { label: "Okların neyi gösterdiğini ayır", explanation: "Basınç bir sayıdır. Sıvının küçük yüzeye uyguladığı kuvvet ise o yüzeye diktir. İki eşit alan aynı derinlikteyse kuvvetlerin büyüklükleri de eşit olur." },
  ],
  answer: "Pₘ > Pₗ > Pₖ. Sırasıyla 8, 5 ve 2 kPa.",
  check: "Açık yüzeyde sıvının kendi katkısı sıfır. Üç noktada da h pozitif ve M en derinde.",
  pitfall: "Taban kuvvetinin aşağı, duvar kuvvetinin yana bakmasına dayanıp basınçları vektör gibi toplama.",
};

export const liquidPatchSupplement = {
  title: liquidPatchTitle,
  figureTitle: liquidPatchTitle,
  paragraphs: [
    "Durgun bir sıvı kap tabanına ve temas ettiği yan yüzeylere kuvvet uygular. Sıvının yüzeyden düşey h derinliğindeki basınca katkısı P = ρgh. Yoğunluk ve g aynı olduğunda K, L ve M’nin sırası yalnız düşey derinliğe bağlıdır.",
    "Basınç skaler bir büyüklüktür. Çizimde dışarı bakan oklar sıvının çok küçük eş alanlı yüzeylere uyguladığı kuvveti gösterir. Duvar kuvveti yana, taban kuvveti aşağı ve her biri o yüzeye diktir.",
    "Bir duvarın bütününe uygulanan kuvveti arıyorsan duvar boyunca P değişir. Buradaki küçük eş alanları, bütün duvarın alanıyla karıştırma.",
  ],
  summary: "Durgun sıvıda derinlik arttığında ρgh artar. Kuvvet yüzeye diktir. Aynı derinlikte iki eş alan aynı büyüklükte kuvvet alır.",
  examples: [example],
  appendSection: true as const,
};
