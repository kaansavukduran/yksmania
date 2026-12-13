import { geometry031Triangle } from "./geometryFoundation031Model";
import type { WorkedExample } from "./guides/types";

export const angleFitTitle = "Üç köşe bir doğruyu nasıl doldurur?";
export const firstFit = { b: 35, c: 55, left: false, right: false };

export function fitAngles({ b, c, left, right }: typeof firstFit) {
  if (![b, c].every(n => Number.isInteger(n) && n >= 25 && n <= 75))
    throw new RangeError("Taban açılarını 25° ile 75° arasında seç.");
  // B ve C ışınlarının kesişimi. Yükseklik h için taban h·(cot B + cot C).
  const cot = (degrees: number) => 1 / Math.tan(degrees * Math.PI / 180);
  const h = Math.min(176, 248 / (cot(b) + cot(c)));
  const half = h * (cot(b) + cot(c)) / 2;
  const B = { x: 170 - half, y: 222 };
  const C = { x: 170 + half, y: 222 };
  const A = { x: B.x + h * cot(b), y: B.y - h };
  const { angles } = geometry031Triangle(A, B, C);
  if (!angles) throw new RangeError("Üçgen oluşturulamadı.");
  const a = Math.round(angles.A);
  const placed = Math.round(angles.A + (left ? angles.B : 0) + (right ? angles.C : 0));
  const proof = left && right ? "Boşluk kalmadı. B, A ve C yan yana bir doğru açı oluşturur."
    : left ? "Sol taraf doldu. Sağdaki açıklığı C ile karşılaştır."
    : right ? "Sağ taraf doldu. Soldaki açıklığı B ile karşılaştır."
    : "A’nın iki yanında boşluk var. B ve C açılarını sırayla taşı.";
  return { A, B, C, angles, a, b, c, left, right, placed, gap: 180 - placed, proof };
}

export function sector(start: number, angle: number) {
  const point = (degrees: number) => {
    const t = degrees * Math.PI / 180;
    return (33 * Math.cos(t)).toFixed(5) + " " + (33 * Math.sin(t)).toFixed(5);
  };
  return "M0 0 L" + point(start) + " A33 33 0 0 1 " + point(start + angle) + " Z";
}

const cornerExample: WorkedExample = {
  title: "Doğru üzerinde kalan açı",
  prompt: "ABC üçgeninde B açısı 35°, C açısı 55°. A’dan BC’ye paralel bir doğru çiz. A köşesindeki iç açı kaç derecedir?",
  strategy: "Doğrunun üçgene bakan tarafını incele. A’nın iki yanındaki açıları iç ters açılardan bul.",
  steps: [
    { label: "AB’yi izle", expression: "Sol açı = 35°", explanation: "AB, iki paraleli keser. B ile A’nın solundaki açı iç ters açılardır ve ölçüleri eşittir." },
    { label: "AC’yi izle", expression: "Sağ açı = 55°", explanation: "AC de iki paraleli keser. C ile A’nın sağındaki açı aynı nedenle eşittir." },
    { label: "Ortayı bul", expression: "180° − 35° − 55° = 90°", explanation: "Üç açı doğru üzerinde yan yana geldi. İki yandaki açıları çıkarınca A’nın iç açısı kalır." },
  ],
  answer: "A açısı 90° olduğundan ABC dik üçgendir.",
  check: "35° + 90° + 55° = 180°. B açısını 5° küçültüp C’yi sabit tutarsan A açısı 95° olur.",
  pitfall: "Paralelliği göstermeden açıları eşit saymak. Yardımcı doğru özellikle BC’ye paralel çizilir.",
};

export const angleFitSupplement = {
  title: angleFitTitle, figureTitle: angleFitTitle, appendSection: true as const, examples: [cornerExample],
  paragraphs: [
    "A köşesinden geçen kesikli doğru BC tabanına paralel. Bir kesen, iki paralel çizgiyi de kesen doğrudur. Paralellerin arasında ve kesenin zıt yanlarında kalan iç ters açıların ölçüleri eşittir.",
    "B ve C’deki açıların kopyalarını yarım tur çevirerek A’ya getir. Sol tarafta AB, sağ tarafta AC kesendir. Taban açılarını değiştirince de kopyaların boşlukları tam doldurup doldurmadığına bak.",
  ],
  summary: "A’dan BC’ye paralel çiz. A’nın solundaki açı B’ye, sağındaki C’ye eşit. Üçü birlikte 180°. B = 35° ve C = 55° ise ortadaki A = 90°.",
};
