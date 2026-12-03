import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = NonNullable<Geometry["points"]>[number];

function electronPair(x: number, y: number): Point[] {
  return [{ at: [x - 8, y], emphasis: true }, { at: [x + 8, y], emphasis: true }];
}

function terminalOxygen(x: number, side: -1 | 1, pairs: 2 | 3): Point[] {
  const vertical = [...electronPair(x, 38), ...electronPair(x, 116)];
  return pairs === 2 ? vertical : [...vertical,
    { at: [x + side * 20, 71], emphasis: true }, { at: [x + side * 20, 87], emphasis: true },
  ];
}

function carbonDioxideCard(final: boolean): Geometry {
  const yPositions = final ? [72, 85] : [79];
  const lonePairs = final ? 2 : 3;
  return {
    kind: "geometry",
    title: final ? "İki yalnız çift ortaklaştırıldı" : "Verilen O–C–O çizimi",
    alt: final
      ? "O ile C arasında iki çift bağ, her O’da iki yalnız elektron çifti. Ortak elektron sekiz, yalnız elektron sekiz, toplam on altı."
      : "O, C ve O soldan sağa. C her O’ya bir çizgiyle bağlı. Her O’da üç nokta çifti var.",
    caption: null,
    viewBox: [0, 0, 330, 155],
    segments: yPositions.flatMap((y) => [{ from: [91, y], to: [141, y] }, { from: [190, y], to: [240, y] }]),
    labels: [{ at: [64, 87], text: "O" }, { at: [165, 87], text: "C" }, { at: [266, 87], text: "O" }],
    points: [...terminalOxygen(64, -1, lonePairs), ...terminalOxygen(266, 1, lonePairs)],
  };
}

function math(title: string, expression: string): SourceQuestionFigureSpec {
  return { kind: "math", title, alt: expression, expression: { kind: "text", text: expression } };
}

export const carbonDioxideCardFigures = {
  figure: carbonDioxideCard(false),
  hintFigure: math("Bütçeyi ve merkez çevresini ayrı say", "Toplam: bütün bağ ve noktalar. Merkez: C’nin çevresindekiler."),
  stepFigures: [
    math("Başlangıç çizimini say", "2 × 2 + 6 × 2 = 16. C çevresinde 4 elektron."),
    carbonDioxideCard(true),
    math("Son çizimin bütçesini doğrula", "Bağlarda 8 + yalnız çiftlerde 8 = 16. C, O, O çevresinde sekizer."),
  ],
};

const nitrogenMonoxideLabels = [{ at: [80, 87], text: "N" }, { at: [249, 87], text: "O" }] as const;
const nitrogenMonoxideFigure: Geometry = {
  kind: "geometry", title: "Verilen N=O çizimi",
  alt: "N ile O arasında iki çizgi. N’nin üstünde bir nokta çifti, solunda tek nokta. O’nun üstünde ve altında birer nokta çifti.",
  caption: null, viewBox: [0, 0, 330, 155],
  segments: [{ from: [104, 72], to: [222, 72] }, { from: [104, 85], to: [222, 85] }],
  labels: nitrogenMonoxideLabels,
  points: [...electronPair(80, 38), { at: [48, 79], emphasis: true }, ...terminalOxygen(249, 1, 2)],
};

export const nitrogenMonoxideCardFigures = {
  figure: nitrogenMonoxideFigure,
  hintFigure: math("Tek nokta ile yükü ayır", "Bir çizgi iki ortak elektron. Bir nokta bir elektron. Yükü soru bilgisiyle denetle."),
  stepFigures: [
    math("Nötr türün bütçesi", "5 + 6 = 11. Nötr tür için yük düzeltmesi yok."),
    { kind: "table", title: "Verilen çizimdeki elektronları say", alt: "Çift bağ dört, N’nin bağ dışı elektronları üç, O’nunkiler dört. Toplam on bir.",
      headers: ["Çizimin bölgesi", "Elektron"], rows: [["İki bağ çizgisi", "4"], ["N üzerindeki noktalar", "3"], ["O üzerindeki noktalar", "4"], ["Toplam", "11"]] } satisfies SourceQuestionFigureSpec,
    { ...nitrogenMonoxideFigure, title: "Tek nokta ve yerel çevre", alt: "N çevresinde yedi, O çevresinde sekiz elektron. N’nin tek noktası eşleşmemiş elektrondur. Tür nötr.",
      labels: [...nitrogenMonoxideLabels, { at: [47, 114], text: "Tek nokta" }] } satisfies Geometry,
  ],
};
