import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const polysomeQuestionId = "f021-bioa-ayt-protein-sentezi-7";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Segment = NonNullable<Geometry["segments"]>[number];
const sites = [102, 216, 330];
const axis = 143;
const baseline: Segment = { from: [48, axis], to: [384, axis], emphasis: true };
const given: Geometry = {
  kind: "geometry",
  title: "Aynı mRNA üzerindeki üç ribozom",
  alt: "Solda 5′, sağda 3′ ucu olan tek mRNA çizgisi. R₁, R₂ ve R₃ aynı çizgi üzerinde farklı konumlarda gösteriliyor.",
  caption: null,
  viewBox: [0, 0, 432, 256],
  segments: [baseline],
  circles: sites.map(x => ({ center: [x, 126], radius: 22 })),
  labels: [
    ...sites.map((x, index) => ({ at: [x, 190] as const, text: `R${"₁₂₃"[index]}`, anchor: "middle" as const })),
    { at: [47, 190], text: "5′", anchor: "middle" },
    { at: [385, 190], text: "3′", anchor: "middle" },
    { at: [216, 233], text: "mRNA →", anchor: "middle" },
  ],
};

// The positions are schematic. Only the attachment to separate ribosomes is read from each path.
const chains = sites.flatMap((x, index): Segment[] => {
  const points = Array.from({ length: 4 + index * 2 }, (_, n) => [x + (n % 2 ? -7 : 0), 105 - n * 10] as const);
  return points.slice(1).map((to, n) => ({ from: points[n], to, emphasis: true }));
});

export const polysomeQuestionFigures = {
  figure: given,
  hintFigure: {
    ...given,
    title: "Ribozomları ve mRNA çizgisini ayrı izle",
    alt: "Üç ribozom farklı yerlerde. mRNA çizgisi bir ribozomun altında bitmeyip sağdaki 3′ ucuna dek sürüyor.",
    caption: "Önce mRNA’yı baştan sona izle. Sonra ribozomları ayrı ayrı say.",
  },
  stepFigures: [
    {
      kind: "table",
      title: "Tek şablonu üç ribozom okur",
      alt: "Bir mRNA şablonunu R₁, R₂ ve R₃ farklı konumlardan okur.",
      headers: ["Şekildeki öğe", "Sayı", "Görev"],
      rows: [["mRNA", "1", "Kodonları taşır"], ["Ribozomlar", "3", "Aynı mRNA’yı okur"]],
    },
    {
      ...given,
      title: "Her ribozom kendi zincirini uzatır",
      alt: "Her ribozomun üstünden ayrı kısa bir çizgi çıkar. Sağdaki ribozomlar ileride olduğu için şemadaki zincirleri daha uzundur.",
      caption: "Zincirlerin boyu bu andaki ilerlemeyi gösterir. Her zincir kendi ribozomuna bağlıdır.",
      segments: [baseline, ...chains],
    },
    {
      kind: "table",
      title: "Zincirler ayrı, tamamlanan dizi aynı",
      alt: "R₁, R₂ ve R₃ aynı kodlama bölgesini tamamladığında üç ayrı polipeptit oluşur.",
      headers: ["Ribozom", "Tamamladığı ürün", "Kodlama bölgesi"],
      rows: sites.map((_, index) => [`R${"₁₂₃"[index]}`, `Zincir ${index + 1}`, "Aynı bölge"]),
    },
  ],
} satisfies { figure: Geometry; hintFigure: Geometry; stepFigures: SourceQuestionFigureSpec[] };

export const polysomeQuestionSnapshot = {
  "id": "f021-bioa-ayt-protein-sentezi-7",
  "prompt": "Aynı mRNA'nın aynı tek kodlama bölgesinde üç ribozom ayrı ayrı ilerliyor. Doğru polizom yorumu?",
  "options": [
    "Üçü zorunlu tek ortak zinciri taşır",
    "mRNA üç farklı DNA'ya dönüşür",
    "Ribozom sayısı amino asit çeşididir",
    "Her ribozom stop kodonunu yeni amino aside çevirir",
    "Her ribozom ayrı bir polipeptit zinciri oluşturur"
  ],
  "answer": 4,
  "hint": "Şablon paylaşılır, büyüyen ürünler ayrı taşınır.",
  "explanation": "Polizom aynı mRNA'dan çok sayıda ürün yapımına katkı verir. Her ribozom kendi zincirini uzatır; aynı belirtilen kodlama bölgesinden başlangıç dizileri aynı olabilir."
};
