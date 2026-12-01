import { rampPulleyDesign, rampPulleyForceLimit, rampPulleyHeight, rampPulleyLength, rampPulleyLoad, rampPulleyOptions, rampPulleyRopeLimit } from "../rampPulleyDesign";
import { A, C, L, P, T, mk } from "./biologyFigures060Kit";
import { fmt, poly, type El } from "./figureKit";

const sine = rampPulleyHeight / rampPulleyLength;
const cosine = Math.sqrt(1 - sine * sine);
const radius = 13;
const rampPoint = (distance: number, height: number): [number, number] => [
  42 + cosine * distance - sine * height,
  228 - sine * distance - cosine * height,
];
const rampVertex = (distance: number, height: number) => P(...rampPoint(distance, height));

function fixedRope(): El[] {
  const center = rampPoint(326, 29);
  const topAngle = Math.atan2(-cosine, -sine);
  const wrap = Array.from({ length: 9 }, (_, i) => {
    const angle = topAngle * (1 - i / 8);
    return P(center[0] + radius * Math.cos(angle), center[1] + radius * Math.sin(angle));
  });
  const [endX, endY] = [center[0] + radius, center[1]];
  return [
    L(...center, center[0], center[1] - 46, { tone: "muted" }),
    C(...center, radius),
    poly([rampVertex(158, 42), ...wrap, P(endX, endY + 50)], { open: true, tone: "a" }),
    A(endX, endY + 50, endX, endY + 73, "warn", { bold: true }),
    T(endX + 18, endY + 54, "Çekiş", "e", { bold: true }),
  ];
}

function movingRope(): El[] {
  const distance = 174;
  const height = 39;
  const wrap = Array.from({ length: 13 }, (_, i) => {
    const angle = Math.PI * i / 12;
    return rampVertex(distance - radius * Math.sin(angle), height + radius * Math.cos(angle));
  });
  const anchor = rampPoint(382, height + radius);
  const freeEnd = rampPoint(395, height - radius);
  return [
    L(...rampPoint(158, height), ...rampPoint(distance, height)),
    C(...rampPoint(distance, height), radius),
    poly([P(...anchor), ...wrap, P(...freeEnd)], { open: true, tone: "a" }),
    C(...anchor, 5, { tone: "muted", fill: "muted" }),
    T(anchor[0], anchor[1] - 18, "Sabit uç", "c"),
    A(...freeEnd, ...rampPoint(433, height - radius), "warn", { bold: true }),
    T(freeEnd[0] + 21, freeEnd[1] + 19, "Çekiş", "c", { bold: true }),
  ];
}

export const rampPulleyFigure = mk({
  h: 283,
  caption: "Sürtünmesiz maket, ağırlıksız ip ve makara. Aynı rampada sabit ve hareketli makarayı karşılaştır. Kuvvet sınırını değiştirip ip yoluyla birlikte oku.",
  alt: "Yükselen bir rampa ve üstünde maket yükü. Birinci adımda üst uçtaki sabit makara çekişi aşağıya çevirir. İkinci adımda makarayı yük taşır. Rampaya paralel iki ip kolu görülür. Her iki adımın altında kuvvet, çekilen ip ve iş yazılır.",
  steps: rampPulleyOptions.map(({ title }) => title),
  param: { label: "Çekme kuvveti sınırı", min: 4, max: 12, step: 1, init: rampPulleyForceLimit, unit: " N" },
  draw: (limit, step) => {
    const moving = step === 1;
    const { force, travel, work, fits } = rampPulleyDesign(rampPulleyOptions[moving ? 1 : 0].strands, limit);
    const els: El[] = [
      poly([rampVertex(0, 0), rampVertex(326, 0), P(rampPoint(326, 0)[0], 228)], { tone: "muted", fill: "muted" }),
      poly([rampVertex(91, 2), rampVertex(158, 2), rampVertex(158, 42), rampVertex(91, 42)], { tone: "b", fill: "b" }),
      T(...rampPoint(122, 19), `${rampPulleyLoad} N`, "c", { bold: true }),
      T(181, 253, "1 m rampa", "c"),
      T(375, 233, "0,25 m yükselme", "e"),
      ...(moving ? movingRope() : fixedRope()),
    ];
    return {
      els,
      readout: [
        `Çekme kuvveti ${fmt(force)} N, çekilen ip ${fmt(travel)} m. Giren iş ${fmt(work)} J.`,
        `Kuvvet sınırı ${fmt(limit)} N, ip sınırı ${fmt(rampPulleyRopeLimit)} m. ${fits ? "Düzenek iki sınırı karşılar." : "Düzenek sınırı aşar."}`,
        moving ? "Yükü rampaya paralel iki ip kolu çeker." : "Sabit makara kuvvetin yönünü değiştirir.",
      ],
    };
  },
});
