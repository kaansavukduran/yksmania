import { dropVolume, sphericalDrop, wettingAngles, wettingAngleTitle, wettingSolutionTitle } from "../mebiWetting";
import { fmt, pol, poly, rad, seg, txt, v, type El, type FigureDef } from "./figureKit";

function dropDrawing(angle: number, x: number): El[] {
  const { radius, baseRadius, centerHeight } = sphericalDrop(angle);
  const contactX = x + baseRadius;
  const liquid = Array.from({ length: 33 }, (_, index) => pol(radius, 90 - angle + angle * index / 16, v(x, centerHeight)));
  const tangent = v(contactX - Math.cos(rad(angle)) * .83, Math.sin(rad(angle)) * .83);
  return [
    poly(liquid, { tone: "b", fill: "b" }),
    seg(v(x - 2.75, 0), v(x + 2.75, 0), { tone: "ink", bold: true }),
    seg(v(contactX, 0), tangent, { tone: "c", bold: true }),
    poly(Array.from({ length: 13 }, (_, i) => pol(.37, 180 - angle * i / 12, v(contactX, 0))), { tone: "c", open: true }),
    txt(v(x, -.55), `${angle}°`, "c", { tone: "c", bold: true }),
    txt(v(x, -1.09), `Taban ≈ ${fmt(2 * baseRadius, 2)} mm`, "c", { small: true }),
  ];
}

export const wettingFigures = {
  [wettingAngleTitle]: {
    caption: "Üç açıyı seç. Damla hacmi aynı kalırken tabanı ve yüksekliği değişir.",
    alt: "Düz yüzey üzerindeki su damlasının kesiti. Temas açısı damlanın iç tarafında işaretli.",
    steps: wettingAngles.map(angle => `${angle}°`),
    draw: (_value, step) => {
      const angle = wettingAngles[step];
      const { baseRadius, height } = sphericalDrop(angle);
      return { els: dropDrawing(angle, 0), readout: [
        `${dropVolume} mm³ damla. Temas açısı ${angle}°, taban genişliği yaklaşık ${fmt(2 * baseRadius, 2)} mm, yükseklik ${fmt(height, 2)} mm.`,
      ] };
    },
  },
  [wettingSolutionTitle]: {
    caption: "İki 12 mm³ damla aynı ölçekte. Soldaki 50° damlanın tabanı daha geniş.",
    alt: "Solda 50° geniş damla, sağda 130° daha dar ve daha yüksek damla. İki tabanın değerleri yazılı.",
    draw: () => ({
      els: [...dropDrawing(50, -2.93), ...dropDrawing(130, 2.93)],
      readout: ["Soldaki 50° damla daha geniş tabanlıdır. Sağdaki 130° damla daha yüksektir."],
    }),
  },
} satisfies Record<string, FigureDef>;
