import { geometry031Mix, geometry031Triangle, type Geometry031Point as Point } from "./geometryFoundation031Model";

export const beaconRayTitle = "Fener hangi çizginin üzerinde?";
export const beacon = { x: 2, y: 2 };
export const startPair = { A: { x: 0, y: 2 }, B: { x: 1, y: 2 } };
export const paths = { line: "AB doğrusu", ray: "AB ışını", segment: "AB doğru parçası" };
export type Path = keyof typeof paths;
export const coordinate = (p: Point) => `(${p.x}, ${p.y})`;

// Clip the half-line only for drawing. The square frame extends beyond the grid.
function edge(from: Point, through: Point) {
  const reach = (v: number, d: number) => d ? ((d > 0 ? 4.75 : -0.75) - v) / d : Infinity;
  return geometry031Mix(from, through, Math.min(reach(from.x, through.x - from.x), reach(from.y, through.y - from.y)));
}

export function beaconRay(A: Point, B: Point, path: Path) {
  if (![A.x, A.y, B.x, B.y].every(v => Number.isInteger(v) && v >= 0 && v <= 4)) throw new RangeError("BEACON_GRID");
  const { area, angles, b: af, c: ab } = geometry031Triangle(A, B, beacon);
  const forward = (beacon.x - A.x) * (B.x - A.x) + (beacon.y - A.y) * (B.y - A.y);
  const line = area === 0;
  const ray = line && forward >= 0;
  const segment = ray && forward <= (B.x - A.x) ** 2 + (B.y - A.y) ** 2;
  const angle = !ab || !af ? null : angles?.A ?? (ray ? 0 : 180);
  const contains = ab ? { line, ray, segment }[path] : null;
  const explanation = !ab ? "A ve B çakıştı. Tek nokta yön belirlemez. Doğruyu ve ışını belirlemek için birini taşı."
    : !line ? "F, A ve B ile aynı doğru üzerinde değil. Üçünden hiçbiri F’yi içermez."
    : !af ? "F tam A’da. Işın başlangıcını, parça da iki ucunu içerir."
    : B.x === beacon.x && B.y === beacon.y ? "F tam B’de. B, parçanın ucudur. Işın B’den sonra da devam eder."
    : segment ? "F, A ile B arasında. Doğru, ışın ve parça F’yi içerir."
    : ray ? "F, B’nin ilerisinde. Işın ve doğru F’ye ulaşır. Parça B’de biter."
    : "F, A’nın gerisinde. Yalnız iki yöne uzanan doğru F’den geçer.";
  const start = ab && path === "line" ? edge(B, A) : A;
  const end = ab && path !== "segment" ? edge(A, B) : B;
  const outcome = contains === null ? "İki ayrı nokta seç." : paths[path] + (contains ? " F’yi içerir." : " F’yi içermez.");
  return { A, B, path, start, end, ab, angle, contains, outcome, explanation };
}
export type BeaconView = ReturnType<typeof beaconRay>;

export const crossingQuestion = {
  prompt: "Düz bir kıyıda K, L ve M iskeleleri soldan sağa bu sırada. L’den K’ye yönelen ışın hangi iskelelerden geçer?",
  options: [
    { text: "Yalnız K", why: "L başlangıç noktasıdır. Işın başlangıcını da içerir." },
    { text: "K ve L", why: "Işın L’de başlar, K’den geçip sola uzanır. M sağda kalır." },
    { text: "K, L ve M", why: "Üç iskeleden de KL doğrusu geçer. L’den K’ye giden ışın sağa uzanmaz." },
  ],
  correct: 1,
} as const;

export const beaconRaySupplement = {
  title: beaconRayTitle, figureTitle: beaconRayTitle, appendSection: true as const,
  paragraphs: [
    "Bir nokta bir konumu gösterir. Haritadaki F, fenerin sabit konumu. A ve B iki teknenin konumları. Önce sağa, sonra yukarı doğru kareleri say. F noktası (2, 2) konumunda.",
    "AB doğrusu iki yönde uzanır. AB ışını A’da başlar ve B yönünde sınırsız uzanır. [AB] doğru parçası iki ucuyla birlikte yalnız aradaki noktaları kapsar. A ile B’nin yerini değiştir. Hangisinde fener çizginin dışında kaldı?",
    "A’yı (0, 2), B’yi (0, 4) konumuna getir. ∠BAF açısının köşesi A’dır. Bir kol B’ye, öbürü F’ye yönelir. B’yi (0, 3) konumuna çekince parçanın uzunluğu ve açının ölçüsü nasıl değişiyor?",
  ],
  summary: "A ve B farklıysa yerlerini değiştirince doğru ve doğru parçası aynı kalır. AB ve BA ışınlarının başlangıçları ve yönleri değişir. İki ışının ortak kısmı [AB] parçasıdır.",
};
