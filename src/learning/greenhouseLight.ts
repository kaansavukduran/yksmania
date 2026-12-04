import type { WorkedExample } from "./guides/types";

export const greenhouseLightTitle = "Serada gün ışığını ve ek aydınlatmayı ayır";
export const greenhousePhotoTitle = "Serada yapraklara ulaşan ışık";
export const lightingCases = [
  { name: "Açık geçiş", transmission: 1, lamp: 0 },
  { name: "Yapısal gölge", transmission: 0.5, lamp: 0 },
  { name: "Gölge ve ek ışık", transmission: 0.5, lamp: 2 },
] as const;

export function greenhouseLight(daylight: number, transmission: number, lamp: number) {
  const transmitted = daylight * transmission;
  return { transmitted, lamp, received: transmitted + lamp };
}

export const greenhouseLightTable = {
  headers: ["Işığı değiştiren etken", "Öğrencinin izleyeceği ilişki"],
  rows: [
    ["Gün uzunluğu ve güneşlenme", "Güneş ışığının ulaştığı süre değişir."],
    ["Güneş ışığının açısı ve bulutluluk", "Seraya gelen ışık şiddeti değişebilir."],
    ["Yapı gölgesi ve bitki sıklığı", "Aynı sera içinde bazı yapraklar daha az ışık alır."],
    ["Örtü malzemesi ve kirlilik", "Dışarıdaki ışığın içeri geçen kısmı değişebilir."],
    ["Ek aydınlatma", "Gün ışığına ilave bir kaynak olur. Tepkiyi CO₂ ve sıcaklık da sınırlandırabilir."],
  ],
  layout: "table" as const,
};

export const greenhouseLightExample: WorkedExample = {
  title: "Bir sera örtüsünün arkasına kaç ışık birimi ulaşır?",
  prompt: "Öğretim modelinde dışarıda 8 göreli ışık birimi var. Örtü bunun yarısını geçiriyor. Bitkilere 2 birim ek ışık gelirse toplam kaç birim olur?",
  strategy: "Önce örtüden geçen gün ışığını bul. Ek ışığı bitkiye ulaşan değere ekle.",
  steps: [
    { label: "Doğal ışığın geçen kısmını ayır", explanation: "8’in yarısı 4 birimdir.", figureTitle: greenhouseLightTitle },
    { label: "Ek aydınlatmayı ekle", explanation: "Lambadan bitkiye 2 birim ulaşıyor.", expression: "4 + 2 = 6" },
    { label: "Sonucu doğru yorumla", explanation: "6, bitkiye ulaşan temsilî ışığı gösterir. Fotosentez hızını belirlemek için diğer koşulları da bilmek gerekir." },
  ],
  answer: "6 göreli ışık birimi",
  check: "Lamba kapanırsa aynı gölgede yalnız 4 birim kalır.",
  pitfall: "Örtünün dışındaki 8 birimi ışık kaybını dikkate almadan lambaya ekleme.",
};
