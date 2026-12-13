import type { WorkedExample } from "./guides/types";
import { geometry031Centers, geometry031Distance, geometry031Mix, type Geometry031Point as Point } from "./geometryFoundation031Model";

export const centerPanelTitle = "Aynı üçgende dört merkez nerede?";
export const centerStart = { x: 2, y: 4 };
type Segment = [Point, Point];
export type Construction = {
  name: string; helpers: string; center: Point; lines: Segment[]; extensions?: Segment[]; where: string;
};

// Doğrunun görünen kısmı, tüm verilen noktaları içerir. O tam orta noktadayken
// bile yönü merkezden bağımsız olarak kenarın normalinden elde edilir.
function perpendicular(p: Point, q: Point, at: Point, through: Point[], extra = 0): Segment {
  const length = geometry031Distance(p, q);
  const u = (p.y - q.y) / length, v = (q.x - p.x) / length;
  const distances = through.map(t => (t.x - at.x) * u + (t.y - at.y) * v);
  const point = (d: number) => ({ x: at.x + u * d, y: at.y + v * d });
  return [point(Math.min(0, ...distances) - extra), point(Math.max(0, ...distances) + extra)];
}

export function centerPanels(A: Point) {
  if (![A.x, A.y].every(Number.isInteger) || A.x < 2 || A.x > 8 || A.y < 3 || A.y > 8)
    throw new RangeError("Tepe noktası çizim alanının dışında.");
  const B = { x: 0, y: 0 }, C = { x: 10, y: 0 };
  const m = geometry031Centers(A, B, C)!;
  // B ve C dar. A'dan çıkan iki vektörün iç çarpımı A'nın türünü verir.
  const kind = Math.sign(A.y ** 2 - A.x * (10 - A.x));
  const type = kind > 0 ? "Dar açılı" : kind < 0 ? "Geniş açılı" : "Dik açılı";
  const where = kind > 0 ? "İçeride" : "Dışarıda";
  const vertices = [A, B, C];
  const feet = [m.altitudeFootA, m.altitudeFootB, m.altitudeFootC];
  const medians: Segment[] = [], bisectors: Segment[] = [], normals: Segment[] = [], heights: Segment[] = [];
  vertices.forEach((vertex, i) => {
    const p = vertices[(i+1)%3], q = vertices[(i+2)%3];
    const mid = geometry031Mix(p,q,0.5);
    const vp = geometry031Distance(vertex,p), vq = geometry031Distance(vertex,q);
    medians.push([vertex,mid]);
    bisectors.push([vertex,geometry031Mix(p,q,vp/(vp+vq))]);
    const margin = geometry031Distance(mid, m.circumcenter) < 0.25 ? 1.2 : 0.55;
    normals.push(perpendicular(p,q,mid,[m.circumcenter],margin));
    heights.push(perpendicular(p,q,feet[i],[vertex,m.orthocenter]));
  });
  const panels: Construction[] = [
    { name: "G · Ağırlık merkezi", helpers: "Kenarortaylar", lines: medians, center: m.centroid, where: "İçeride" },
    { name: "I · İç merkez", helpers: "İç açıortaylar", lines: bisectors, center: m.incenter, where: "İçeride" },
    { name: "O · Çevrel merkez", helpers: "Kenar orta dikmeler", lines: normals, center: m.circumcenter, where: kind ? where : "BC’nin ortasında" },
    { name: "H · Diklik merkezi", helpers: "Yükseklikler", lines: heights, center: m.orthocenter, where: kind ? where : "A köşesinde",
      extensions: kind < 0 ? [[A,feet[1]], [A,feet[2]]] : [] },
  ];
  const reason = kind > 0 ? "Dört merkez de üçgenin içinde."
    : kind < 0 ? "O, BC’nin altına indi. H, A’nın üstüne çıktı. G ve I içeride kaldı."
    : "O hipotenüsün ortasında. H dik açının köşesinde. G ve I içeride.";
  return { panels, vertices, type, reason };
}

const example: WorkedExample = {
  title: "Dik üçgende iki farklı kesişim",
  prompt: "A açısı 90° ve BC uzunluğu 10 birim. H ve O nerede? OA kaç birim?",
  strategy: "Önce birbirine dik kenarları bul. Sonra hipotenüsün orta noktasının üç köşeye uzaklıklarını düşün.",
  steps: [
    { label: "Yükseklikleri izle", expression: "AB ⟂ AC", explanation: "B ve C’den inen yükseklikler AB ve AC kenarlarının üzerinde. İkisi A’da kesişir. H bu köşedir." },
    { label: "Orta noktayı bul", expression: "OB = OC = 10 ÷ 2 = 5", explanation: "Dik üçgende çevrel çemberin merkezi hipotenüsün orta noktasıdır." },
    { label: "Yarıçapları karşılaştır", expression: "OA = OB = OC", explanation: "A, B ve C aynı çemberdedir. Merkeze eşit uzaklıktadırlar." },
  ],
  answer: "H, A köşesinde. O, BC’nin ortasında. OA = 5 birim.",
  check: "Hipotenüse ait kenarortayın uzunluğu da hipotenüsün yarısıdır.",
  pitfall: "Kenar orta dikmesini köşeden geçen yükseklikle karıştırmak. Orta dikme o kenarın orta noktasından geçer.",
};

export const centerPanelSupplement = {
  title: centerPanelTitle, figureTitle: centerPanelTitle, appendSection: true as const, examples: [example],
  paragraphs: [
    "Kenarortay köşeyi karşı kenarın ortasına bağlar. İç açıortay köşedeki açıyı iki eş açıya böler. Kesişimleri sırasıyla ağırlık merkezi G ve iç merkez I’dır.",
    "Kenar orta dikmeleri kenarların ortasından dik geçer ve köşelere eşit uzaklıktaki O’da buluşur. Yükseklikler köşelerden karşı kenara ya da uzantısına dik iner. Yükseklik doğrularının kesişimi H’dir.",
  ],
  summary: "G ve I hep içeride. Dar açılı üçgende O ve H de içeride. Dik üçgende O hipotenüsün ortasında, H dik köşede. Geniş açılı üçgende O ve H dışarıda.",
};
