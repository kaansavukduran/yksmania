import type { WorkedExample } from "./guides/types";

export const reservoirAnalogyTitle = "Su seviyesinden potansiyel farkına";
export const reservoirExampleTitle = "Pompa durduğunda su seviyesi";
export const reservoirModes = ["Vana kapalı", "Vana açık", "Pompalı döngü"] as const;
const meanLevel = 5;
const initialDifference = 6;
const flowCoefficient = .25;

export function reservoirLevels(seconds: number, mode: number) {
  const difference = mode === 1 ? initialDifference * Math.exp(-2 * flowCoefficient * seconds) : initialDifference;
  const left = meanLevel + difference / 2;
  const right = meanLevel - difference / 2;
  const flow = mode === 0 ? 0 : flowCoefficient * difference;
  return { left, right, difference, flow, pump: mode === 2 ? flow : 0 };
}

export function formatReservoirValue(value: number) {
  return value.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
}

const example: WorkedExample = {
  title: reservoirExampleTitle,
  prompt: "Eşit tabanlı iki tankın su seviyeleri 8 ve 2 birim. Suyu geri taşıyan pompa durur ama iki tankı birleştiren vana açık kalır. Uzun süre sonra su seviyeleri neye yaklaşır?",
  strategy: "Dışarıdan su eklenmiyor. İki seviye eşitlenirken toplam su miktarı korunur.",
  steps: [
    { label: "Başlangıç farkı", expression: "Δh = 8 − 2 = 6 birim", explanation: "Su ilk anda daha yüksek seviyeli X tankından Y’ye gider." },
    { label: "Ortak düzeyi bul", expression: "(8 + 2) / 2 = 5 birim", explanation: "İki tankın taban alanları eşit. İkisinin düzeyi 5 birime yaklaşır ve akış azalır.", figureTitle: reservoirExampleTitle },
  ],
  answer: "İki tankın seviyesi 5 birime yaklaşır.",
  check: "Başlangıç seviye toplamı 10. Son durumda 5 + 5 = 10.",
  pitfall: "Pompa durunca suyun anında durmasını bekleme. Vana açık ve başlangıçta seviye farkı var.",
};

export const reservoirPotentialSupplement = {
  title: reservoirAnalogyTitle,
  figureTitle: reservoirAnalogyTitle,
  paragraphs: [
    "Aynı taban alanlı iki su tankını boruyla bağla. Vana kapalıyken seviye farkı var, su geçişi yok. Vana açılınca su yüksek seviyeyle başlayan X’ten Y’ye akar. Yükseklik farkı azaldıkça akış yavaşlar.",
    "Pompa suyu Y’den X’e geri taşırsa X’ten Y’ye doğru akışı sürdürecek bir seviye farkı korunabilir. Basit bir elektrik devresinde üreteç, enerji aktararak potansiyel farkını sürdürür. Açık devrede gerilim olabilir, kararlı akım oluşmaz.",
    "Bu su düzeneği bir benzetme. Seviye farkı volt, su akışı amper değildir. Çizimdeki akış, seviye farkıyla orantılı seçilmiş basit bir modeldir. Elektrik devresinde gerilim birim yük başına enerji, akım birim zamanda kesitten geçen yüktür.",
  ],
  table: {
    headers: ["Deney", "Su düzeneği", "Basit devrede benzeri"],
    rows: [
      ["Vana kapalı", "Seviye farkı var, debi yok", "Açık anahtar, akım yok"],
      ["Vana açık", "Seviye farkı azalır", "Fark sürdürülemezse kararlı akım sürmez"],
      ["Pompalı döngü", "Seviye farkı korunur", "Üreteç, gerilim farkını sürdürür"],
    ],
  },
  summary: "Bir fark ve kapalı geçiş yolu gerekir. Üreteç açık devrede de iki uç arasında potansiyel farkı oluşturabilir.",
  examples: [example],
  appendSection: true as const,
};
