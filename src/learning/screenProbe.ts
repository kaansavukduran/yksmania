import { shadowWidths213 } from "./depth213";
import type { WorkedExample } from "./guides/types";

export const screenProbeTitle = "Perdedeki noktadan lamba görünür mü?";
export const edges = ["İki kenar", "Üst kenar", "Alt kenar"] as const;
export type Edge = typeof edges[number];

export function screenProbe(source: number, point: number, edge: Edge = edges[0]) {
  if (!Number.isInteger(source) || source < 0 || source > 16 ||
      !Number.isInteger(2*point) || Math.abs(point) > 16) throw new RangeError("Kaynak veya perde ölçüsü");
  const sizes = shadowWidths213({ D: source, a: 24, b: 48 }, 6);
  // At the obstacle halfway to the screen a segment from s to p has height (s+p)/2.
  const clip = (s: number) => Math.min(source/2, Math.max(-source/2, s));
  const low = clip(-6-point), high = clip(6-point);
  const rays = [3,-3].filter(y => edge === edges[0] || (y > 0 ? edge === edges[1] : edge === edges[2]))
    .flatMap(y => (source ? [source/2,-source/2] : [0]).map(s => ({
      start: s, edge: y, end: 2*y-s, cross: y*s < 0,
    })));
  const distance = 2*Math.abs(point);
  const reading = distance === sizes.total
    ? (source ? "Dış sınır. Engel kaynağın bir ucuna teğet görünür." : "Keskin sınır. Işın engelin kenarından geçer.")
    : distance > sizes.total ? "Aydınlık. Kaynağın tamamı görünür."
    : distance === sizes.rawUmbra
      ? (distance === 0 ? "Tam gölge tek bir noktaya indi." : "İç sınır. Tam gölge burada biter.")
    : distance < sizes.rawUmbra ? "Tam gölge. Kaynağın hiçbir bölümü görünmez."
    : high < source/2 && low > -source/2 ? "Yarı gölge. Kaynağın iki ucu da görünür, ortası örtülüdür."
    : point > 0 ? "Yarı gölge. Kaynağın sadece üst bölümü görünür."
      : "Yarı gölge. Kaynağın sadece alt bölümü görünür.";
  return { source, point, edge, low, high, rays, reading, ...sizes };
}

const example: WorkedExample = {
  title: "Perdeye düşen gölgenin üst yarısı",
  prompt: "Çizimde lamba 8 cm, opak kart 6 cm boyunda. Kart, lamba ile perdenin tam ortasında. Merkez çizgisinin 6 cm üstündeki işarete lambanın hangi bölümünden ışık gelir?",
  strategy: "İşaretten iki yöne doğru bak. Kartın üst kenarına değen görüş çizgisini lambaya kadar geri izle.",
  steps: [
    { label: "İşareti bul", expression: "Üst kenar → perde", explanation: "Üçgen, kartın üst kenarından geçen iki sınır ışını arasında kalıyor." },
    { label: "Kaynağa dön", expression: "İşaret → kartın üst kenarı → lambanın ortası", explanation: "İşaretten bu kenara uzanan çizgi geriye doğru izlendiğinde lambanın ortasına gelir." },
    { label: "Görünen kısmı ayır", expression: "Üst yarı görünür, alt yarı örtülür", explanation: "Lambanın alt yarısından işarete giden yolları kart kesiyor. Üst yarıdan ışık ulaşır." },
  ],
  answer: "İşaret yarı gölgede. Buradan lambanın üst yarısı görünür.",
  check: "İşareti merkezden aynı uzaklıkta aşağı alırsan bu kez alt yarı görünür.",
  pitfall: "Yarı gölge, her noktada lambanın tam yarısını görmek demek değildir. İşareti kaydırınca görünen pay değişir.",
};

export const screenProbeSupplement = {
  title: screenProbeTitle, figureTitle: screenProbeTitle, appendSection: true as const, examples: [example],
  paragraphs: [
    "Işık aynı saydam ortamda doğrusal yayılır. Opak kart ışık geçirmez. Perdede bir noktaya ışık ulaşıp ulaşmadığını anlamak için o noktadan kaynağa hangi yolların açık kaldığına bak.",
    "Lamba, kart ve perde birbirine paralel. Ortaları aynı hizada. Önce kartın üst kenarına değen ışınları, sonra alt kenarına değenleri izle. Kaynak genişledikçe tam gölge daralır. İç sınırlar perdeye gelmeden kesişirse tam gölge kalmaz.",
  ],
  summary: "Kaynak bütünüyle örtülürse tam gölge, bir bölümü örtülürse yarı gölge oluşur. Noktasal kaynakta yarı gölge yoktur.",
};
