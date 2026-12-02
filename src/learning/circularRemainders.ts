import type { GuideSection, WorkedExample } from "./guides/types";

export const circleRemainderTitle = "Dairesel sırada kalanı kullan";
export const circleRemainderExampleTitle = "Paket on birinci geçişte hangi istasyonda?";
export const stations = ["A", "B", "C", "D", "E", "F"] as const;
export const stationMoves = [2, 1, 3] as const;

export function circularStation(passes: number, stride: number) {
  const travelled = passes * stride;
  const laps = Math.floor(travelled / stations.length);
  const remainder = travelled % stations.length;
  return { travelled, laps, remainder, station: stations[remainder] };
}

export const circleRemainderTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Geçiş", "Toplam ilerlenen konum", "6’ya bölümden kalan", "İstasyon"],
  rows: [0, 1, 2, 3, 11].map((passes) => {
    const route = circularStation(passes, 2);
    return [String(passes), String(route.travelled), String(route.remainder), route.station];
  }),
};

export const circleRemainderExample: WorkedExample = {
  title: circleRemainderExampleTitle,
  prompt: "Saat yönünde A, B, C, D, E, F sıralı altı istasyon var. Paket A’dan başlıyor ve her geçişte iki istasyon ilerliyor. On birinci geçişin sonunda hangi istasyona gelir?",
  strategy: "Bir geçişte hangi istasyona gelindiğini say. Sonra toplam konum sayısını altıya böl.",
  steps: [
    { label: "Toplam ilerlemeyi bul", explanation: "Her geçişte iki konum var. On bir geçişte 22 konum ilerlenir.", figureTitle: circleRemainderTitle },
    { label: "Tam turları ayır", explanation: "Altı konum bir tam turdur. Üç tam tur başlangıçtan uzaklığı değiştirmez.", expression: "22 = 3 × 6 + 4" },
    { label: "Kalan konumu say", explanation: "A başlangıçta 0. Dört konum ilerlersen A → B → C → D → E olur." },
  ],
  answer: "E istasyonu.",
  check: "Geçişi 2’den 11’e getir. Aradaki dokuz geçiş üç tekrar süresine eşittir. İkisinde de E seçilir.",
  pitfall: "Başlangıç istasyonunu ileri adımlardan biri sayma. A, 0. konumdur.",
};
