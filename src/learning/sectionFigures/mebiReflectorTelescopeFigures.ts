import { primaryMirrorPoint, secondaryDistance, secondaryHalfHeight, telescopeMirrorTitle, telescopePaths, telescopeSolutionTitle } from "../mebiReflectorTelescope";
import { circle, fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

function telescopeDiagram(focalLength: number, step: number) {
  const { primaryFocus, sideFocus, rays } = telescopePaths(focalLength);
  const mirrorPoints = Array.from({ length: 13 }, (_, i) => primaryMirrorPoint(1.9 * (i / 6 - 1), focalLength));
  const angled = step === 1;
  const els: El[] = [
    seg(v(-7.4, 0), v(0.3, 0), { tone: "muted", dash: true, thin: true }),
    poly(mirrorPoints, { tone: "b", open: true, bold: true }),
    txt(v(0.1, 2.1), "Ana ayna", "n", { tone: "b", bold: true, small: true }),
    txt(v(-6.9, -1.8), "Gelen ışık", "s", { bold: true, small: true }),
    ...rays.flatMap(({ height, primary, fold }) => [
      vec(v(-7.15, height), primary, { tone: "a" }),
      vec(primary, angled ? fold : primaryFocus, { tone: "warn", bold: true }),
      ...(angled ? [vec(fold, sideFocus, { tone: "warn", bold: true }),
        seg(fold, primaryFocus, { tone: "muted", thin: true, dash: true })] : []),
    ]),
    circle(primaryFocus, 0.08, { tone: "b", fill: "b" }),
    txt(v(primaryFocus[0], 0), "F", "s", { tone: "b", bold: true }),
    ...(angled ? [
      seg(v(-secondaryDistance - secondaryHalfHeight, secondaryHalfHeight), v(-secondaryDistance + secondaryHalfHeight, -secondaryHalfHeight), { tone: "c", bold: true }),
      txt(v(-secondaryDistance + 0.35, -0.93), "Düz ayna", "se", { tone: "c", bold: true, small: true }),
      circle(sideFocus, 0.09, { tone: "warn", fill: "warn" }),
      txt(v(sideFocus[0] - 0.2, sideFocus[1] + 0.16), "Yan odak", "w", { bold: true, small: true }),
    ] : []),
    txt(v(-7.5, 3.7), " ", "c"),
    txt(v(1.1, -2.4), " ", "c"),
  ];
  return {
    els,
    readout: angled
      ? [`Ana odak uzaklığı ${fmt(focalLength)} birim. Düz ayna ekseni 3 birimde keser.`, `Yan odak eksenden ${fmt(sideFocus[1])} birim uzakta. Kesikli çizgiler, düz ayna olmasaydı ışınların izleyeceği yolu gösterir.`]
      : [`Ana ayna iki paralel ışını, tepeden ${fmt(focalLength)} birim uzaktaki F odağına yollar.`],
  };
}

export const telescopeMirrorFigures: Record<string, FigureDef> = {
  [telescopeMirrorTitle]: {
    caption: "Önce ana aynanın odağını gör. İleri ile düz aynayı ekle. Odak uzaklığını değiştirip yeni odağı izle.",
    alt: "Sağda çukur ana ayna, ortada eksene eğik düz ayna. Önce iki paralel ışın ana odakta birleşir. Sonraki aşamada düz ayna gerçek ışınları yandaki yeni odakta birleştirir.",
    steps: ["Ana aynanın odağı", "Düz ayna ile yan odak"],
    param: { label: "Ana aynanın odak uzaklığı", min: 4, max: 6, step: 0.5, init: 5, unit: " birim" },
    draw: telescopeDiagram,
  },
  [telescopeSolutionTitle]: {
    caption: "5 − 3 = 2 birim. Ana odağa kalan yol düz aynada 90° katlanır.",
    alt: "Düz aynanın iki kenar ışınını üstteki yan odakta birleştirdiği çizim. Yeni odak asıl eksenden 2 birim uzakta.",
    draw: () => telescopeDiagram(5, 1),
  },
};
