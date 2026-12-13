import type { WorkedExample } from "./guides/types";

export const arcWindowTitle = "Köşeyi taşı, gördüğü yayı bul";
export const upperArcs = [80, 120, 160, 180] as const;
export type ArcSide = "upper" | "lower";
export type ArcSettings = { upper: number; side: ArcSide; position: number };
export const arcStart: ArcSettings = { upper: 120, side: "lower", position: 2 };
export const arcCenter = { x: 175, y: 130 };
export const arcRadius = 85;
export type ArcPoint = { x: number; y: number };
const radians = (degrees: number) => (degrees * Math.PI) / 180;
export function arcPoint(center: ArcPoint, angle: number, distance: number) {
  return {
    x: center.x + distance * Math.cos(radians(angle)),
    y: center.y - distance * Math.sin(radians(angle)),
  };
}
const coords = (p: ArcPoint) => p.x + " " + p.y;
const bearing = (center: ArcPoint, to: ArcPoint) =>
  (Math.atan2(center.y - to.y, to.x - center.x) * 180) / Math.PI;

function markedAngle(
  center: ArcPoint,
  start: number,
  end: number,
  radius: number,
) {
  const delta = ((end - start + 540) % 360) - 180;
  const a = arcPoint(center, start, radius);
  const b = arcPoint(center, start + delta, radius);
  const arc =
    "M" +
    coords(a) +
    " A" +
    radius +
    " " +
    radius +
    " 0 0 " +
    (delta < 0 ? 1 : 0) +
    " " +
    coords(b);
  return {
    arc,
    sector: arc + " L" + coords(center) + " Z",
    degrees: Math.abs(delta),
  };
}

export function readArcWindow({ upper, side, position }: ArcSettings) {
  if (
    !Number.isFinite(upper) ||
    upper < 80 ||
    upper > 180 ||
    !Number.isInteger(position) ||
    position < 0 ||
    position > 4
  ) {
    throw new RangeError("Yay veya köşe konumu çizim aralığının dışında.");
  }
  const first = 90 - upper / 2,
    last = 90 + upper / 2;
  const along = (position + 2) / 8;
  const atC =
    side === "upper" ? first + along * upper : last + along * (360 - upper);
  const a = arcPoint(arcCenter, first, arcRadius),
    b = arcPoint(arcCenter, last, arcRadius),
    c = arcPoint(arcCenter, atC, arcRadius);
  const seesUpper = side === "lower";
  const intercepted = seesUpper ? upper : 360 - upper;
  const arcPath =
    "M" +
    coords(a) +
    " A" +
    arcRadius +
    " " +
    arcRadius +
    " 0 " +
    (intercepted > 180 ? 1 : 0) +
    " " +
    (seesUpper ? 0 : 1) +
    " " +
    coords(b);
  const tangentDirection = first + (seesUpper ? 90 : -90);
  const tangentEnd = arcPoint(a, tangentDirection, 42);
  const sight = markedAngle(
    c,
    bearing(c, a),
    bearing(c, b),
    Math.min(
      14,
      Math.hypot(a.x - c.x, a.y - c.y) / 2,
      Math.hypot(b.x - c.x, b.y - c.y) / 2,
    ),
  );
  const contact = markedAngle(a, bearing(a, b), tangentDirection, 17);
  return {
    a,
    b,
    c,
    first,
    last,
    atC,
    angle: intercepted / 2,
    intercepted,
    arcPath,
    tangentEnd,
    sight,
    contact,
    viewedSide: seesUpper ? "upper" : "lower",
    viewed: seesUpper ? "üst" : "alt",
    occupied: seesUpper ? "alt" : "üst",
  };
}

const arcExample: WorkedExample = {
  title: "Sahnenin öteki tarafından bak",
  prompt:
    "Dairesel bir sahnede, A ile B kapıları arasındaki üst yay 120°. Gözlemci C bu üst yayda duruyor. ACB görüş açısı kaç derece? Aynı kirişe alttan bakarsa ne olur?",
  strategy:
    "Köşenin üzerinde olmadığı A–B yayını seç, sonra bu yayın derece ölçüsünü ikiye böl.",
  steps: [
    {
      label: "C’yi bul",
      expression: "360° − 120° = 240°",
      explanation:
        "C üstte durduğundan ACB açısı, A’dan B’ye alttan giden 240° yayı görür.",
    },
    {
      label: "Açıyı hesapla",
      expression: "240° ÷ 2 = 120°",
      explanation:
        "Yayın ölçüsü ile C köşesindeki açı farklı niceliklerdir. Çevre açı yayın yarısıdır.",
    },
    {
      label: "Karşı tarafa geç",
      expression: "120° ÷ 2 = 60°",
      explanation:
        "C alt yayda durunca bu kez 120°’lik üst yayı görür. İki sonuç birlikte 180° eder.",
    },
  ],
  answer: "Üstten bakıldığında 120°, alttan bakıldığında 60°.",
  check:
    "A’daki teğetin aynı yayı gören kolu ile AB kirişi arasındaki açı da ilk durumda 120°dir.",
  pitfall:
    "C’nin durduğu yayı veya her seferinde küçük olan yayı ikiye bölmek.",
};

export const arcWindowSupplement = {
  title: arcWindowTitle,
  figureTitle: arcWindowTitle,
  appendSection: true as const,
  paragraphs: [
    "Dairesel sahnenin A ve B kapıları bir kirişi belirler. Kapılara çemberin üzerinden bakan kişinin yeri C olsun. C’den A ve B’ye uzanan iki görüş doğrultusunun arasındaki ölçü çevre açıdır.",
    "C’yi önce aynı yay üzerinde gezdir, ardından öteki yaya taşı. Belirgin çizilen A–B yayı hiçbir zaman C’den geçmez. Yayı dereceyle ölçüyoruz. Yay uzunluğu için ayrıca çemberin yarıçapı gerekir.",
  ],
  summary:
    "Çevre açının ölçüsü, köşesini içermeyen yayın yarısıdır. AB çap olduğunda iki yayın da ölçüsü 180° olduğundan her iki tarafta çevre açı 90°dir.",
  examples: [arcExample],
};
