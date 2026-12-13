import type { WorkedExample } from "./guides/types";

export const tracingTriangleTitle = "Aydıngerle iki üçgeni çakıştır";
export type TracePoint = { x: number; y: number };
type Triangle = readonly [TracePoint, TracePoint, TracePoint];
export type TraceScale = 0.5 | 1 | 1.5;
export type TraceSettings = { slide: number; turn: number; scale: TraceScale };
export const traceStart: TraceSettings = { slide: 6, turn: 60, scale: 1 };
const outline: Triangle = [
  { x: 0, y: 0 },
  { x: 4, y: 0 },
  { x: 0, y: 3 },
];
const pivot = { x: 4 / 3, y: 1 };
export const toBoard = (p: TracePoint): TracePoint => ({
  x: 100 + 18 * (p.x - pivot.x),
  y: 98 - 18 * (p.y - pivot.y),
});

const vector = (a: TracePoint, b: TracePoint) => ({
  x: b.x - a.x,
  y: b.y - a.y,
});
const length = (u: TracePoint) => Math.hypot(u.x, u.y);
const determinant = (u: TracePoint, v: TracePoint) => u.x * v.y - u.y * v.x;
function innerAngle(left: TracePoint, center: TracePoint, right: TracePoint) {
  const u = vector(center, left),
    v = vector(center, right);
  return (
    (Math.atan2(Math.abs(determinant(u, v)), u.x * v.x + u.y * v.y) * 180) /
    Math.PI
  );
}

export function measureTrace([a, b, c]: Triangle) {
  const u = vector(a, b),
    w = vector(b, c),
    v = vector(a, c);
  return {
    sides: [length(u), length(w), length(v)],
    area: Math.abs(determinant(u, v)) / 2,
    angles: [innerAngle(b, a, c), innerAngle(a, b, c), innerAngle(a, c, b)],
  };
}

export function readTrace({ slide, turn, scale }: TraceSettings) {
  const theta = (turn * Math.PI) / 180;
  function move(p: TracePoint): TracePoint {
    const dx = p.x - pivot.x,
      dy = p.y - pivot.y;
    return {
      x:
        pivot.x + slide + scale * (Math.cos(theta) * dx - Math.sin(theta) * dy),
      y: pivot.y + scale * (Math.sin(theta) * dx + Math.cos(theta) * dy),
    };
  }
  const copy: Triangle = [move(outline[0]), move(outline[1]), move(outline[2])];
  const originalMeasures = measureTrace(outline);
  const copyMeasures = measureTrace(copy);
  const samePlace = copy.every((p, i) => length(vector(outline[i], p)) < 1e-9);
  const congruent = copyMeasures.sides.every(
    (side, i) => Math.abs(side - originalMeasures.sides[i]) < 1e-9,
  );
  return {
    original: outline,
    copy,
    originalMeasures,
    copyMeasures,
    samePlace,
    congruent,
  };
}

const tracingExample: WorkedExample = {
  title: "Dönen asetatın ölçeği",
  prompt:
    "Kenarları 3, 4 ve 5 cm olan üçgen biçimli kalıbın fotokopisi %150 boyda çıkarılıp 90° döndürülüyor. Aslı ve kopyası eş mi? Kopyanın alanı kaç cm²?",
  strategy:
    "Döndürmeyi büyütmeden ayır. Önce karşılıklı kenarları, ardından dik kenarlarla alanı karşılaştır.",
  steps: [
    {
      label: "Uzunlukları taşı",
      expression: "3 × 1,5 = 4,5; 4 × 1,5 = 6; 5 × 1,5 = 7,5",
      explanation:
        "Kopyadaki her uzunluk aslındakinin bir buçuk katı. Döndürmek bu ölçüleri değiştirmez.",
    },
    {
      label: "Açıları karşılaştır",
      expression: "A = A′ = 90°",
      explanation:
        "Dik açı iki kalıpta da korunur. Diğer karşılıklı açılar da eşit ve bütün karşılıklı kenar oranları aynıdır.",
    },
    {
      label: "Alanı hesapla",
      expression: "6 × 4,5 ÷ 2 = 13,5 cm²",
      explanation:
        "Alan çarpanında ölçek iki kez kullanılır. Asıl alan 6 cm² olduğundan yeni alan 6 × 1,5² olur.",
    },
  ],
  answer: "Üçgenler benzer. Kopyanın kenarları daha uzun ve alanı 13,5 cm².",
  check:
    "Kopyadaki 7,5 cm kenarı asıl kalıptaki 5 cm kenarın üstüne koyarsan diğer uçlar buluşmaz.",
  pitfall:
    "Açıların korunmasını eşlik için yeterli sanmak. Eşlik için karşılıklı uzunluklar da aynı olmalı.",
};

export const tracingTriangleSupplement = {
  title: tracingTriangleTitle,
  figureTitle: tracingTriangleTitle,
  appendSection: true as const,
  paragraphs: [
    "Aydınger, altındaki çizgileri görebildiğin ince bir kâğıttır. Kalıbın üç köşesine daire, kare ve baklava işareti koyduk. Kâğıdı çevirince de karşılık gelen köşeyi aynı işaretle bulabilirsin.",
    "Önce yalnız konumu ve yönü değiştir. Kâğıt kaynak çizime geri geldiğinde üç köşenin de buluştuğunu dene. Sonra farklı bir boy seç. Merkezler ve yönler aynı olduğunda bile hangi ölçülerin farklı kaldığına bak.",
  ],
  summary:
    "Öteleme ve dönme kenarları ve açıları korur. Düzgün ölçeklemede karşılıklı uzunlukların oranı k, alanların oranı k² olur. k = 1 ise benzer üçgenler aynı zamanda eştir.",
  examples: [tracingExample],
};
