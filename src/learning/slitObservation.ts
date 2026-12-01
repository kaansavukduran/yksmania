import type { WorkedExample } from "./guides/types";
import { optics023 } from "./forge023Physics";

export const slitObservationTitle = "Çift yarık aralığı ile tek yarık genişliğini ayır";
export const slitObservationSectionTitle = "Bir olguyu açıklamak için model kur";
export const slitExampleTitle = "Perdedeki değişimi yarığın hangi ölçüsü açıklar?";
export const slitNumericalExampleTitle = "Saçak aralığını birimleriyle bul";
export const slitExtraScope = "Ek pratik. Çift yarıkta sayısal hesap 2026 TTKB kapsamının dışındadır.";
export const slitWidths = [0.65, 1, 1.45] as const;
export const slitWidthLabels = ["Dar", "Orta", "Geniş"] as const;
export const slitModes = ["Çift yarık", "Tek yarık"] as const;

export function slitScreenProfile(width: number, singleSlit: boolean) {
  return optics023(singleSlit ? "single" : "double", 600, 1, 2, 0.24 * width, 0, 0);
}

export const slitObservationNotes = {
  paragraphs: [
    "Işığın rengi ve ekran uzaklığı sabit. Çift yarıkta değiştirdiğin ölçü, iki yarığın merkezleri arasındaki uzaklıktır. Bu aralık küçülürse ekrandaki aydınlık saçaklar birbirinden uzaklaşır.",
    "Tek yarıkta değiştirdiğin ölçü bir açıklığın genişliğidir. Açıklık daralınca merkezdeki aydınlık bölüm yayılır. Saçak aralığı ile merkezdeki genişlik, farklı düzeneklerde okunan iki ayrı özelliktir.",
  ],
  table: {
    layout: "table" as const,
    headers: ["Düzenek", "Değiştirilen ölçü", "Ölçü küçülürse"],
    rows: [
      ["Çift yarık", "İki yarık arasındaki uzaklık", "Komşu aydınlık saçaklar uzaklaşır"],
      ["Tek yarık", "Bir açıklığın genişliği", "Merkezdeki aydınlık bölüm genişler"],
    ],
  },
};

export const slitObservationExample: WorkedExample = {
  title: slitExampleTitle,
  prompt: "Işığın rengi ve perde uzaklığı sabit. Önce çift yarıkların aralığını, sonra başka bir düzenekte tek yarığın genişliğini azaltıyoruz. Perdede hangi ölçüler değişir?",
  strategy: "İki deneyi ayrı oku. Çift yarıkta komşu aydınlık çizgileri, tek yarıkta merkezdeki aydınlık bölümü karşılaştır.",
  steps: [
    { label: "Çift yarıkta aralığı değiştir", explanation: "Dar ayarda aydınlık saçaklar daha aralıklı görünür. Yarıkların birbirine yaklaşması perdedeki çizgilerin de yaklaşacağı anlamına gelmez.", figureTitle: slitObservationTitle },
    { label: "Tek yarığa geç", explanation: "Aynı modelin tek yarık adımına geç. Açıklığı daraltınca merkezdeki aydınlık bölümün yayılmasını izle." },
    { label: "Gözlemi ilişkilendir", explanation: "İki yarıkta aydınlık ve karanlık çizgiler girişimi, tek yarıkta ışığın açıklık sonrası yayılması kırınımı gösterir." },
  ],
  answer: "Çift yarıkta komşu aydınlık saçakların aralığı artar. Tek yarıkta merkezdeki aydınlık bölüm genişler.",
  check: "Her iki deneyde Geniş ayarına dön ve hangi özelliğin daha küçük göründüğünü yeniden söyle.",
  pitfall: "Çift yarık aralığı ile bir yarığın açıklık genişliğini aynı değişken sanma.",
};
