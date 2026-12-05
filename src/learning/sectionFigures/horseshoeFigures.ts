import { horseshoeFieldTitle, localMagneticDirection, modelGapField, suspensionExampleTitle, suspensionTitle } from "../horseshoeMagnet";
import { ang, poly, pt, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

function horseshoe(offset: number, northAbove: boolean) {
  const a: Tone = northAbove ? "warn" : "b";
  const b: Tone = northAbove ? "b" : "warn";
  const strength = modelGapField(offset, northAbove);
  const pX = 1.85 + offset * .72;
  const arrowTop = strength * .48;
  return {
    els: [
      poly([v(-1.84, 0), v(-1.84, 1.4), v(2.13, 1.4), v(2.13, .88), v(-1.28, .88), v(-1.28, 0)], { fill: a, tone: a }),
      poly([v(-1.84, 0), v(-1.84, -1.4), v(2.13, -1.4), v(2.13, -.88), v(-1.28, -.88), v(-1.28, 0)], { fill: b, tone: b }),
      txt(v(2.31, 1.52), northAbove ? "N" : "S", "e", { small: true, bold: true, tone: a }),
      txt(v(2.31, -1.52), northAbove ? "S" : "N", "e", { small: true, bold: true, tone: b }),
      seg(v(1.35, 0), v(3.25, 0), { tone: "muted", dash: true }),
      vec(v(-1.55, northAbove ? -.46 : .46), v(-1.55, northAbove ? .46 : -.46), { tone: "c", bold: true }),
      txt(v(-2.01, .08), "İç yol", "w", { small: true, bold: true }),
      pt(v(pX, 0), "P", "e", "ink"),
      vec(v(pX, 0), v(pX, arrowTop), { tone: "c", bold: true }),
      txt(v(pX - .33, arrowTop + (northAbove ? -.18 : .18)), "B", "w", { small: true, bold: true, tone: "c" }),
    ],
    readout: [
      `P’de alan ${northAbove ? "aşağı" : "yukarı"} yönlü.`,
      offset === 0 ? "P kutup yüzlerinin orta çizgisinde. Bu modelde ok en uzun." : "P aralıktan uzaklaştı. Aynı modelde ok kısaldı.",
    ],
  };
}

function hang(degrees: number) {
  const [x, y] = localMagneticDirection(degrees);
  const endpoint = (length: number) => v(length * x, length * y);
  const east: El[] = [
    seg(v(-2.2, 0), v(2.2, 0), { tone: "muted", dash: true }),
    txt(v(2.22, -.41), "Doğu", "e", { small: true }),
    txt(v(-2.22, -.41), "Batı", "w", { small: true }),
  ];
  const direction = degrees === 0 ? "coğrafi kuzeyle aynı yönde" : `kuzeyden ${Math.abs(degrees)}° ${degrees > 0 ? "doğuya" : "batıya"}`;
  return {
    els: [
      ...east,
      vec(v(0, 0), v(0, 2.37), { tone: "muted", dash: true, bold: true }),
      txt(v(0, 2.72), "Coğrafi kuzey", "c", { bold: true }),
      seg(endpoint(-1.63), v(0, 0), { tone: "b", bold: true }),
      vec(v(0, 0), endpoint(1.63), { tone: "warn", bold: true }),
      ...(degrees === 0 ? [] : [
        ang(v(0, 0), v(0, 1), endpoint(1), undefined, { tone: "c", r: 28 }),
        txt(v(degrees > 0 ? 1.28 : -1.28, 1), `${Math.abs(degrees)}°`, "c", { small: true, bold: true, tone: "c" }),
      ]),
      txt(endpoint(-1.87), "S", "s", { bold: true, tone: "b" }),
      txt(endpoint(1.74), "N", degrees < 0 ? "w" : "e", { bold: true, tone: "warn" }),
      pt(v(0, 0), undefined, "c", "ink"),
    ],
    readout: [`N ucu ${direction} bakar. Kırmızı ok yerel yatay B yönüne bakar.`],
  };
}

export const horseshoeFigures = {
  [horseshoeFieldTitle]: {
    caption: "Aralıktaki P’yi yerinden oynat. Kutupları ters çevirip ok yönünü ve boyunu gözle.",
    alt: "U mıknatısta seçilen P noktasının dış alanı ve mıknatısın iç dönüş yönü. Dış alan N ucundan S ucuna, iç dönüş S ucundan N ucuna doğrudur.",
    steps: ["N üstte", "N altta"],
    param: { label: "Aralığın ortasına uzaklık", unit: " birim", min: 0, max: 2, step: .5, init: 0 },
    draw: (offset, step) => horseshoe(offset, step === 0),
  },
  [suspensionTitle]: {
    caption: "Örnek yerel manyetik sapmayı değiştir ve çubuğun N ucunu coğrafi kuzeyle karşılaştır.",
    alt: "Üstte coğrafi kuzey oku. Kırmızı N ucu seçilen manyetik sapmada yerel yatay alanı, mavi S ucu ters yönü gösterir.",
    param: { label: "Manyetik sapma", unit: "°", min: -30, max: 30, step: 10, init: 0 },
    draw: hang,
  },
  [suspensionExampleTitle]: {
    caption: "Yerel alan coğrafi kuzeyin 20° doğusunda.",
    alt: "Haritada doğu sağda. N ucu coğrafi kuzeyden saat yönünde 20 derece sapmış.",
    draw: () => hang(20),
  },
} satisfies Record<string, FigureDef>;
