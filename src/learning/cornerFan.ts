import { polygon032 } from "./geometryExpansion032Model";

export const cornerFanTitle = "Bir köşeden üçgenler kur";
export const fanShapes = [
  { n: 4, name: "Kare" }, { n: 5, name: "Beşgen" }, { n: 6, name: "Altıgen" }, { n: 8, name: "Sekizgen" },
] as const;
export const vertex = (i: number) => "ABCDEFGH"[i];
const faceNames = ["", "", "", "üçgen", "dörtgen", "beşgen", "altıgen", "yedigen", "sekizgen"];

export function cornerFan(n: number, selected: number[]) {
  if (!fanShapes.some(s => n === s.n) || selected.some(i => !Number.isInteger(i) || i < 2 || i > n - 2)) {
    throw new RangeError("FAN_VERTEX");
  }
  const polygon = polygon032(n);
  const vertices = polygon.vertices.map((v, i) => ({
    x: v.x / polygon.radius, y: v.y / polygon.radius, label: vertex(i),
  }));
  const cuts = [...new Set(selected)].sort((a, b) => a - b);
  // AB and the closing side bound the sweep. Each adjacent pair of spokes encloses one face.
  const bounds = [1, ...cuts, n - 1];
  const regions = bounds.slice(1).map((last, i) => {
    const points = [vertices[0], ...vertices.slice(bounds[i], last + 1)];
    const label = points.map(p => p.label).join("");
    return { points, label, kind: faceNames[points.length], triangle: points.length === 3 };
  });
  const triangles = regions.filter(r => r.triangle).length;
  const complete = triangles === regions.length;
  const summary = cuts.length + " köşegen · " + regions.length + " bölge · " + triangles + " üçgen";
  const result = complete
    ? `İç açılar toplamı ${triangles} × 180° = ${polygon.interiorSum}°. Çokgen düzgün olduğundan bir iç açı ${polygon.interiorSum}° ÷ ${n} = ${polygon.interiorAngle}°.`
    : regions.map(r => r.label + " (" + r.kind + ")").join(", ") + ". Üçten fazla kenarı olan bölgeyi A’dan böl.";
  return { n, vertices, cuts, regions, triangles, complete, summary, result };
}

export const panelQuestion = {
  prompt: "Düzgün ongen biçimindeki bir panonun bir iç açısı kaç derecedir?",
  options: [
    { text: "36°", why: "360° ÷ 10 = 36° bir dış açıdır. Aynı köşedeki iç açıyla toplamı 180° olur." },
    { text: "144°", why: "Sekiz üçgenin iç açıları toplamı 8 × 180° = 1440°. On eş açıdan her biri 1440° ÷ 10 = 144°." },
    { text: "1440°", why: "1440° sekiz üçgenin iç açıları toplamıdır. Panonun on eş iç açısından yalnız biri soruluyor." },
  ],
  correct: 1,
} as const;

export const cornerFanSupplement = {
  title: cornerFanTitle, figureTitle: cornerFanTitle, appendSection: true as const,
  paragraphs: [
    "Köşegen, komşu olmayan iki köşeyi birleştiren doğru parçasıdır. Düzgün altıgende A’dan karşı köşe D’ye bir çizgi çek. İki bölge oluşur. İkisinin de kenarlarını say. Her bölge üçgen mi?",
    "Şimdi AC ve AE’yi çiz. Her bölgenin üç kenarı olduğunda iç açıları toplayabilirsin. Çizgiler yeni bir iç nokta oluşturmadan, yalnızca köşelerdeki açıları daha küçük açılara ayırır.",
  ],
  summary: "Dışbükey n kenarlı bir çokgen, bir köşeden çizilen yardımcı çizgilerle n − 2 üçgene ayrılır. İç açılar toplamı (n − 2) × 180° olur. Düzgün çokgende bütün iç açılar eşit olduğu için bu toplamı n’ye bölebilirsin.",
};
