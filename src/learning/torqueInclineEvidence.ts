import type { WorkedExample } from "./guides/types";

export const torqueInclineTitle = "Yatay çubukta eğik kuvvetin bileşenleri";
export const inclinedBeamWeight = 40;
export const inclinedBeamWeightArm = 1;
export const inclinedBeamForceArm = 2.5;

export function torqueInclineAt(degrees: number) {
  const radians = degrees * Math.PI / 180;
  const forceUp = inclinedBeamWeight * inclinedBeamWeightArm / inclinedBeamForceArm;
  const force = forceUp / Math.sin(radians);
  const forceRight = force * Math.cos(radians);
  return {
    force,
    forceRight,
    forceUp,
    reactionLeft: forceRight,
    reactionUp: inclinedBeamWeight - forceUp,
  };
}

const inclinedForceExample: WorkedExample = {
  title: "Çubuğu çeken kuvvetin açısı 30° olursa",
  prompt: "40 N ağırlıklı türdeş yatay çubuk O noktasında bir destekle tutuluyor. Ağırlığın etkime doğrusu O’nun 1 m sağında. O’nun 2,5 m sağındaki uçtan sağa ve yukarı, yatayla 30° yapan F uygulanıyor. Dengedeki F’nin büyüklüğü ve destek tepkisinin bileşenleri nedir?",
  strategy: "Önce O’ya göre moment denkleminden Fᵧ’yi bul. Sonra F ve tepki bileşenlerine geç.",
  steps: [
    { label: "Torku hangi bileşen oluşturur?", expression: "2,5·Fᵧ = 1·40 ⇒ Fᵧ = 16 N", explanation: "Fₓ yatay çubuk boyunca, etkime doğrusu O’dan geçer. Moment kolu sıfırdır. Fᵧ’nin kolu 2,5 m’dir.", figureTitle: torqueInclineTitle },
    { label: "Eğik kuvvet", expression: "F = 16/sin30° = 32 N; Fₓ = 32·cos30° ≈ 27,7 N", explanation: "Açı yataydan ölçülüyor. Düşey bileşen açının karşısında, yatay bileşen komşusundadır." },
    { label: "Tepkiler", expression: "Nₓ ≈ 27,7 N sola; Nᵧ = 40 − 16 = 24 N yukarı", explanation: "Destek, Fₓ’i yatayda dengeler ve düşeyde Fᵧ’nin karşılamadığı ağırlığı taşır." },
  ],
  answer: "F = 32 N. Destek yaklaşık 27,7 N sola ve 24 N yukarı kuvvet uygular.",
  check: "Torklar 2,5·16 = 40 ve 1·40 = 40 N·m. Düşey toplam 24 + 16 − 40 = 0 N.",
  pitfall: "Açılı kuvvetin tamamını 2,5 m ile çarpmak.",
};

export const torqueInclineSupplement = {
  title: torqueInclineTitle,
  figureTitle: torqueInclineTitle,
  appendSection: true as const,
  paragraphs: [
    "Yatay çubuğun sağ ucundaki eğik çekişin yukarı yönlü bileşeni Fᵧ, ağırlığın momentini dengeler. Sağa yönlü Fₓ yatay çubuğun doğrultusundadır ve O’ya göre tork oluşturmaz. O’daki iki tepkinin de O’ya göre torku sıfırdır.",
    "Aralıklar ve ağırlık aynı tutulunca Fᵧ tork denkleminde sabit kalır. Açı küçüldüğünde bu düşey bileşeni elde etmek için F ve Fₓ büyür. Yatay tepki de büyür. Düşey tepki ağırlık eksi Fᵧ olduğu için sabit kalır.",
  ],
  summary: "Yatay çubukta Fₓ’in etkime doğrusu O’dan geçer. Düşey Fᵧ torku dengeler. Açı değişse de aynı yük ve moment kollarıyla Fᵧ sabit kalır.",
  examples: [inclinedForceExample],
};
