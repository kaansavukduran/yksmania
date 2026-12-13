import type { WorkedExample } from "./guides/types";

export const prismDialTitle = "Dönen prizmada hangi ışın sağ yüzden çıkar?";
export const prismColors = {
  red: { name: "Kırmızı", index: 1.50 },
  violet: { name: "Mor", index: 1.54 },
} as const;
export type PrismColor = keyof typeof prismColors;
export type Point = { x: number; y: number };

const rad = Math.PI / 180;
const halfHeight = Math.sqrt(3) / 2;
const format = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });
export const angleText = (value: number) => format.format(value) + "°";
const unit = (degrees: number): Point => ({ x: Math.cos(degrees * rad), y: Math.sin(degrees * rad) });
const extend = (p: Point, d: Point, length: number): Point => ({ x: p.x + d.x * length, y: p.y + d.y * length });

function rotate(p: Point, degrees: number): Point {
  const { x: c, y: s } = unit(degrees);
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c };
}

export function prismVertices(turn: number) {
  return [
    { x: -0.5, y: -halfHeight }, { x: 0.5, y: halfHeight }, { x: 1.5, y: -halfHeight },
  ].map(p => rotate(p, turn));
}

// The origin is the fixed beam's entry point, halfway along the left face.
// Trace in prism coordinates first, then rotate around that point into the laboratory frame.
export function traceDial(turn: number, color: PrismColor) {
  const n = prismColors[color].index;
  const incidence = 30 - turn;
  const internalEntry = Math.asin(Math.sin(incidence * rad) / n) / rad;
  const internalExit = 60 - internalEntry;
  const critical = Math.asin(1 / n) / rad;
  const exitSine = n * Math.sin(internalExit * rad);
  const exit = exitSine > 1 + 1e-12 ? null : Math.asin(Math.min(1, exitSine)) / rad;
  const origin = { x: 0, y: 0 };
  const inside = unit(internalEntry - 30);
  // Right face has outward normal at 30° and perpendicular distance √3/2 from the pivot.
  const contact = extend(origin, inside, halfHeight / Math.cos(internalExit * rad));
  const direction = exit === null ? unit(-90 - internalEntry) : unit(30 - exit);
  // At total internal reflection the next intersection is with the base for every dial setting.
  const length = exit === null ? (-halfHeight - contact.y) / direction.y : 1.45;
  return {
    incidence, internalEntry, internalExit, critical, exit,
    deviation: exit === null ? null : incidence + exit - 60,
    contact: rotate(contact, turn), end: rotate(extend(contact, direction, length), turn),
    entryNormal: unit(turn - 30), exitNormal: unit(turn + 30),
  };
}

const redZero = traceDial(0, "red");
const violetZero = traceDial(0, "violet");
export const prismDialExample: WorkedExample = {
  title: "Sağ gözlem kolunda kaybolan mor çizgi",
  prompt: "Döner tabladaki prizmanın giriş noktasına kırmızı ve mor ışık düşüyor. Tabla −10° konumundayken sağ yüzden iki renk çıkıyor. Tabla 0° konumuna gelince mor çizgi kayboluyor. Mor ışığın cam içinde izlediği yolu nasıl açıklarsın?",
  strategy: "Her ışının ikinci yüze geliş açısını o rengin camdan havaya geçişindeki sınır açısıyla karşılaştır.",
  steps: [
    { label: "Kırmızı izi takip et", explanation: `Kırmızı ışık sağ yüze ${angleText(redZero.internalExit)} ile gelir. Bu değer ${angleText(redZero.critical)} sınırının altında kalır. Işık havaya geçer.` },
    { label: "Mor izi takip et", explanation: `Mor ışık aynı yüze ${angleText(violetZero.internalExit)} ile gelir. Bu değer ${angleText(violetZero.critical)} sınırını aşar. Işın sağ yüzde tam yansır ve prizmanın tabanına yönelir.` },
  ],
  answer: "Sağ yüzden yalnız kırmızı ışık çıkar. Mor ışık cam içinde yoluna devam eder.",
  check: "Tablayı yeniden −10° konumuna getir. Sağ yüzde mor ışının da havaya geçtiğini gör.",
  pitfall: "İki ışın aynı yüzeye düşse bile camın kırılma indisi ve sınır açısı renge bağlıdır.",
};

export const prismDialSupplement = {
  title: prismDialTitle, figureTitle: prismDialTitle, appendSection: true as const,
  paragraphs: [
    "Bir optik deneyinde iki dar ışık demeti aynı yatay yolu izleyerek eşkenar bir cam prizmaya giriyor. Prizma, ışığın girdiği nokta çevresinde dönebiliyor. −10° konumunda sağ yüzde iki çıkış izi var. Tablayı 0° konumuna getirince hangi renk hâlâ o yüzden çıkıyor?",
    "Açıları yüzeye dik doğrultudan ölç. Her renk için önce camdaki geliş açısını, sonra o rengin sınır açısını oku. Sınır aşıldığında ışın camın içinde geri döner.",
  ],
  summary: "Tabla döndükçe iki yüzün normali de döner. Her rengin ikinci yüze geliş açısı ve sınır açısı, ışığın sağ yüzden havaya geçip geçmeyeceğini belirler.",
  examples: [prismDialExample],
};
