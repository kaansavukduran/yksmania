import type { GuideSection, WorkedExample } from "./guides/types";

export const currentDirectionsTitle = "Pil ile alternatif kaynağın akım yönünü karşılaştır";
export const currentDirectionsSection = "Yönü değişen akımı dalga olarak gör";
export const currentDirectionsExampleTitle = "Yön değişince dirençte ısı ne olur?";
export const currentExtraScope = "Ek pratik. Alternatif akım devrelerinin sayısal hesabı 2026 TTKB kapsamının dışındadır.";
export const currentNumericalExamples = [
  "Tepe geriliminden ısıl güce", "Rezonansta sıfır olmayan eleman gerilimleri",
  "Net reaktansın işareti", "İdeal sığacın güç yorumu",
];
export const currentSources = ["Pil", "Alternatif kaynak"] as const;
export const acSamples = [1, 0, -1] as const;
export const acMomentNames = ["İlk tepe", "İki tepe arası", "Ters tepe"] as const;

export function currentSnapshot(alternating: boolean, moment: number) {
  const direction = alternating ? (acSamples[moment] ?? acSamples[0]) : 1;
  return { direction, heats: direction !== 0 };
}

export const currentDirectionsTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Kaynak", "İlk an", "İkinci an", "Üçüncü an"],
  rows: [
    ["Pil örneği", "Sağa", "Sağa", "Sağa"],
    ["Sinüzoidal kaynak", "Sağa", "Akım sıfır", "Sola"],
  ],
};

export const currentDirectionsExample: WorkedExample = {
  title: currentDirectionsExampleTitle,
  prompt: "Bir pil ve bir sinüzoidal alternatif kaynak, sırayla aynı ideal dirence bağlanıyor. Kaynakların akım yönünü ve iki alternatif akım tepesinde ısı aktarımını karşılaştır.",
  strategy: "Önce yönü izle. Isı aktarımını incelerken akımın büyüklüğünü ayrı düşün.",
  steps: [
    { label: "Pil örneğine bak", explanation: "Üç anda da dirençten geçen akım aynı yönde. Bu pil modelinde büyüklük de sabit.", figureTitle: currentDirectionsTitle },
    { label: "Alternatif kaynağa geç", explanation: "Bir tepede sağa, öteki tepede sola akım vardır. Aradaki örnek anda akım sıfırdır." },
    { label: "Tepe ve etkin değeri ayır", explanation: "Tepe değeri en büyük anlık büyüklüktür. Etkin değer, aynı dirençte ve sürede aynı ısıyı üreten sabit doğru akım büyüklüğüdür." },
  ],
  answer: "Pil örneğinde yön aynı kalır. Alternatif akım yön değiştirir. Birbirine eş büyüklükteki zıt yönlü tepeler aynı anlık ısıl etkiyi oluşturur.",
  check: "Örnek anda akımı sıfıra getir. Isı aktarımı o anda durur. Ters tepeye geçtiğinde ısı aktarımı yeniden görülür.",
  pitfall: "Bir periyotta akımın işaretli ortalaması sıfır olsa da biriken ısı sıfır olmak zorunda değildir.",
};
