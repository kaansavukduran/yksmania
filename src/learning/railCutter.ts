import type { WorkedExample } from "./guides/types";

export const railCutterTitle = "İki rayı kesen çubuk";
export const anglePairs = [
  { key: "corresponding", name: "Yöndeş", position: "İki açı da kendi rayının üstünde ve kesenin aynı yanında." },
  { key: "alternateInside", name: "İç ters", position: "İki açı rayların arasında ve kesenin karşı yanlarında." },
  { key: "sameInside", name: "Aynı yan iç", position: "İki açı rayların arasında ve kesenin aynı yanında." },
  { key: "alternateOutside", name: "Dış ters", position: "İki açı da rayların dışında ve kesenin karşı yanlarında." },
] as const;
export type AnglePair = typeof anglePairs[number]["key"];
export type RailTilt = 0 | 10;
export type Point = { x: number; y: number };
const radians = (deg: number) => deg * Math.PI / 180;
export function onRay(origin: Point, degrees: number, distance: number): Point {
  return { x: origin.x + Math.cos(radians(degrees)) * distance, y: origin.y - Math.sin(radians(degrees)) * distance };
}

function sector(center: Point, start: number, end: number) {
  const radius = 25;
  const a = onRay(center,start,radius);
  const b = onRay(center,end,radius);
  const arc = "M" + a.x + " " + a.y + " A" + radius + " " + radius + " 0 0 0 " + b.x + " " + b.y;
  return { center, start, end, size: end - start, arc, fill: arc + " L" + center.x + " " + center.y + "Z" };
}

export function readRails(theta: number, tilt: RailTilt, pair: AnglePair) {
  if (theta < 40 || theta > 140 || !Number.isFinite(theta)) throw new RangeError("Çubuk açısı 40° ile 140° arasında olmalı.");
  const upper = { x: 228, y: 76 };
  const lowerPivot = { x: 228, y: 148 };
  // The lower rail rotates about its own pin, so its intersection must move.
  const gap = lowerPivot.y - upper.y;
  const distance = -gap * Math.cos(radians(tilt)) / Math.sin(radians(theta - tilt));
  const lower = onRay(upper, theta, distance);
  const lowerRailAt = (x: number) => ({ x, y: lowerPivot.y - (x - lowerPivot.x) * Math.tan(radians(tilt)) });
  const upperStart = pair === "alternateInside" || pair === "sameInside" ? 180 : 0;
  const lowerStart = pair === "sameInside" ? theta : pair === "alternateOutside" ? 180 + tilt : tilt;
  const lowerEnd = pair === "sameInside" ? 180 + tilt : pair === "alternateOutside" ? 180 + theta : theta;
  const top = sector(upper, upperStart, upperStart + theta);
  const bottom = sector(lower, lowerStart, lowerEnd);
  const sum = top.size + bottom.size;
  const reading = pair === "sameInside" ? top.size + "° + " + bottom.size + "° = " + sum + "°"
    : top.size + "° " + (top.size === bottom.size ? "=" : "≠") + " " + bottom.size + "°";
  return { top, bottom, upper, lower, lowerPivot, lowerLeft: lowerRailAt(87), lowerRight: lowerRailAt(363),
    rodTop: onRay(upper,theta,40), rodEnd: onRay(lower,theta,-33), sum, reading };
}

const railExample: WorkedExample = {
  title: "Yan yana değil, aynı yanda",
  prompt: "Paralel iki rayı kesen çubukta aynı yandaki iç açılardan üstteki 65° ölçülüyor. Alttaki kaç derecedir? Alt ray 10° döndürülürse eski sonuç geçerli kalır mı?",
  strategy: "Önce iki açının da rayların arasında ve kesenin aynı tarafında olduğunu belirle. Sonra paralellik koşulunu denetle.",
  steps: [
    { label: "Üst raydan alt raya geç", expression: "180° − 65° = 115°", explanation: "Paralel raylarda aynı yandaki iç açıların toplamı 180°dir." },
    { label: "Alt rayı çevir", expression: "180° + 10° − 65° = 125°", explanation: "Alt rayın sağ ucu yükseltilince sol kolunun yönü 180°den 190°ye döner. Bu kolla kesenin 65° yönü arasındaki açıklık 125° olur." },
    { label: "Koşulu sınama", expression: "65° + 125° = 190°", explanation: "Alt ray artık üsttekine paralel olmadığı için bu iki iç açının bütünler olması gerekmez." },
  ],
  answer: "Paralel konumda 115°, ikinci konumda 125°.",
  check: "Ray paralel konuma döndüğünde toplam tekrar 65° + 115° = 180° olur.",
  pitfall: "Raylar paralel olmasa bile aynı yandaki iç açılara 180° kuralını uygulamak.",
};

export const railCutterSupplement = {
  title: railCutterTitle, figureTitle: railCutterTitle, appendSection: true as const,
  paragraphs: ["Çubuk üst ve alt rayı ayrı noktalarda kesiyor. İki açı seçtiğinde konumlarını önce raylara, ardından kesene göre tarif et. Aynı kesişimde karşılıklı duran ters açıyla, farklı kesişimlerdeki iç ters açıları ayır.",
    "Alt ray yatayken çubuğu döndür. Sonra çubuğu sabit tutup alt rayın sağ ucunu kaldır. Hangi ölçünün değiştiğini ve eşitlik için hangi koşula ihtiyaç olduğunu kontrol et."],
  summary: "Paralel doğrularda yöndeş, iç ters ve dış ters açılar eşittir. Aynı yandaki iç açılar bütünlerdir. Her karşılaştırmada önce paralellik bilgisini kontrol et.",
  examples: [railExample],
};
