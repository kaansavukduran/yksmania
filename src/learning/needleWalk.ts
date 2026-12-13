import { dipoleDirection } from "./forge093Physics";
import type { WorkedExample } from "./guides/types";

export const needleWalkTitle = "Pusula aynı alan çizgisinde nasıl döner?";
export const needleSides = ["sağ", "sol"] as const;
export type NeedleSide = typeof needleSides[number];

// Polar angle from the N axis, measured toward the selected side of the diagram.
// r = R sin²θ is a field line of the same point dipole used in the existing lab.
function position(degrees: number, side: NeedleSide, radius: number) {
  const a = degrees * Math.PI/180;
  const r = radius * Math.sin(a)**2;
  return { x: 190 + (side === "sağ" ? 1 : -1)*r*Math.sin(a), y: 100 - r*Math.cos(a) };
}

export const needlePaths = needleSides.flatMap(side => [92, 144, 176].map(radius => ({
  side, radius,
  points: Array.from({ length: 131 }, (_, i) => {
    const p = position(25+i, side, radius);
    return p.x.toFixed(2) + "," + p.y.toFixed(2);
  }).join(" "),
})));

export function needleWalk(side: NeedleSide, station: number) {
  if (!Number.isInteger(station) || station < 1 || station > 7) throw new RangeError("Pusula konumu 1 ile 7 arasında olmalı.");
  const angle = 30 + station * 15;
  const p = position(angle, side, 144);
  // Rotate the dipole axis to point up the page. SVG y grows downwards.
  const field = dipoleDirection(angle, true);
  const dx = station === 4 ? 0 : side === "sağ" ? field.by : -field.by;
  const dy = -field.bx;
  const direction = dx === 0 ? "tam aşağı" : (dx > 0 ? "sağa" : "sola") + (dy > 0 ? " ve aşağı" : " ve yukarı");
  const reason = station === 4 ? "Bu noktada alan çizgisine çizilen teğet çubuğa paralel. Öteki yanda da aynı hizada teğetin yönü değişmez."
    : station < 4 ? "Çizgi N kutbundan çıkıp dışa doğru kıvrılıyor. İğnenin N ucu bu noktada çubuktan uzaklaşan yöne döner."
    : "Çizgi S kutbuna doğru kıvrılıyor. İğnenin N ucu bu noktada çubuğa yaklaşan yöne döner.";
  return { ...p, side, station, dx, dy, direction, reason };
}

export const needleStops = needleSides.flatMap(side => Array.from({ length: 7 }, (_, i) => needleWalk(side, i+1)));

const needleExample: WorkedExample = {
  title: "Orta hizadaki iki pusula",
  prompt: "Çubuk mıknatısın N kutbu sayfanın üstünde, S kutbu altında. Aynı küçük pusulayı önce çubuğun sağında, sonra solunda, tam orta hizaya koy. Başka manyetik alan yok. İki okumada pusulanın N ucu hangi yönü gösterir?",
  strategy: "Mıknatısın dışındaki iki alan çizgisinin orta hizadan hangi yönde geçtiğini ayrı ayrı izle.",
  steps: [
    { label: "Sağdaki çizgi", explanation: "N’den çıkan çizgi sağa kıvrılır. Orta hizada teğet aşağı yönlüdür." },
    { label: "Soldaki çizgi", explanation: "N’den çıkan çizgi sola kıvrılır. Orta hizada bu çizginin de teğeti aşağı yönlüdür." },
    { label: "İğneyle karşılaştır", explanation: "Her konumda iğnenin N ucu o noktadaki alan yönüne döner." },
  ],
  answer: "Her ikisinde de sayfanın altına doğru.",
  check: "İki yanda da 4. durağı seç. N ucunun yönü değişmez. Bir durak yukarı çıkınca yatay bileşenleri ters yönlere döner.",
  pitfall: "Pusulayı doğrudan S kutbuna nişanlamak. Alan çizgisi kıvrıldığı için iğne yalnız bulunduğu yerdeki teğeti izler.",
};

export const needleWalkSupplement = {
  title: needleWalkTitle, figureTitle: needleWalkTitle, appendSection: true as const, examples: [needleExample],
  paragraphs: [
    "Yatay masaya bir çubuk mıknatıs koy ve yukarıdan bak. N kutbu sayfanın üstünde, S kutbu altında. Çizimde Dünya’nın ve diğer kaynakların alanlarını ihmal ediyoruz.",
    "Mıknatısın dışında alan çizgileri N’den çıkar ve S’ye girer. Her çizgi mıknatısın içinde S’den N’ye dönerek kapanır. Çizimin bu bölümünde yalnız dış alanı inceliyoruz.",
    "Küçük bir pusulayı eğri boyunca taşı. Pusulanın N ucu dengeye gelince bulunduğu yerde alan çizgisine teğet olur. Teğet, o noktada eğriyle aynı doğrultuda uzanan düz çizgidir. İğnenin N ucu bu çizgi üzerindeki iki yönden alanın yönünü seçer.",
  ],
  summary: "Pusulanın N ucu bulunduğu noktadaki alanın yönünü gösterir. N kutbu üstte, S altta olan bu çubuğun orta hizasında iğnenin N ucu iki yanda da aşağı döner.",
};
