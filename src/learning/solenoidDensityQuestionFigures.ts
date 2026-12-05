import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Segment = NonNullable<Geometry["segments"]>[number];

function coil(doubled: boolean): Geometry {
  const factor = doubled ? 2 : 1;
  const length = 85 * factor;
  const start = 35;
  const finish = start + length;
  const visibleTurns = 5 * factor;
  return {
    kind: "geometry",
    title: doubled ? "İki kat uzunluk ve iki kat sarım" : "İlk uzunluk ve ilk sarım",
    alt: doubled ? "İkinci bobinde 2N sarım ve 2ℓ uzunluk. Ortam ve akım aynı." : "İlk bobinde N sarım ve ℓ uzunluk. Ortam ve akım aynı.",
    viewBox: [0, 0, 318, 160],
    segments: [
      { from: [start - 8, 72], to: [finish + 8, 72], dashed: true },
      ...Array.from({ length: visibleTurns }, (_, i): Segment => {
        const at = start + (i + .5) * length / visibleTurns;
        return { from: [at - 2, 98], to: [at + 2, 46], emphasis: true };
      }),
      { from: [start, 124], to: [finish, 124] },
      { from: [start, 119], to: [start, 129] },
      { from: [finish, 119], to: [finish, 129] },
    ],
    labels: [
      { at: [(start + finish) / 2, 32], text: doubled ? "2N sarım" : "N sarım", anchor: "middle", size: 19 },
      { at: [(start + finish) / 2, 148], text: doubled ? "2ℓ" : "ℓ", anchor: "middle", size: 20 },
      { at: [299, 78], text: "I aynı", anchor: "end", size: 18 },
    ],
  };
}

export const solenoidDensityQuestionFigures = {
  figure: {
    kind: "group",
    title: "İlk ve yeni bobinin verilenleri",
    alt: "İlk bobinin sarım sayısı N, uzunluğu ℓ. Yeni bobinin sarımı 2N, uzunluğu 2ℓ. Akım ve ortam aynı.",
    figures: [coil(false), coil(true)],
  },
  hintFigure: {
    kind: "table",
    title: "Sarım ile uzunluğu aynı oranda karşılaştır",
    alt: "Yeni sarım sayısı iki N, uzunluk iki ℓ. Sarım yoğunluğu için sarım sayısını uzunluğa böl.",
    headers: ["Girdi", "İlk", "Yeni"],
    rows: [["Sarım", "N", "2N"], ["Uzunluk", "ℓ", "2ℓ"], ["Akım ve ortam", "Aynı", "Aynı"]],
  },
  stepFigures: [
    {
      kind: "table",
      title: "İlk ve yeni sarım yoğunluğu",
      alt: "İlk N bölü ℓ, yeni 2N bölü 2ℓ.",
      headers: ["İlk yoğunluk", "Yeni yoğunluk"],
      rows: [["N/ℓ", "2N/(2ℓ)"]],
    },
    {
      kind: "table",
      title: "Pay ve paydadaki ikiyi sadeleştir",
      alt: "Sarım yoğunluğu, akım ve ortam aynı kalır.",
      headers: ["Çarpan", "Değişim"],
      rows: [["N/ℓ", "2N/(2ℓ) = N/ℓ"], ["I ve μ", "Aynı"]],
    },
    {
      kind: "table",
      title: "Alan büyüklüğü için yeni ve ilk oranı",
      alt: "Sarım yoğunluğu, akım ve ortam değişmedi. B büyüklüğü aynı, yeni bölü ilk oranı bir.",
      headers: ["B ilk", "B yeni", "Oran"],
      rows: [["μ(N/ℓ)I", "μ(N/ℓ)I", "1"]],
    },
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: SourceQuestionFigureSpec; stepFigures: readonly SourceQuestionFigureSpec[] };
