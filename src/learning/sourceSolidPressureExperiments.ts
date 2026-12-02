import type { WorkedExample } from "./guides/types";
import { circle, fmt, poly, seg, txt, v, vec, type El, type FigureDef } from "./sectionFigures/figureKit";

export const pulleyContactTitle = "Makara çekilirken iki zemin kuvveti";
export const pressureExperimentTitle = "Bir değişkeni sabit tut, izi karşılaştır";

const loadWeight = 180;
const studentWeight = 420;
const loadArea = 0.06;

export function pulleyGroundForces(tension: number) {
  const loadReaction = loadWeight - tension;
  return { loadReaction, loadPressure: loadReaction / loadArea, studentReaction: studentWeight - tension };
}

export const pulleyContactFigure: FigureDef = {
  caption: "İdeal sabit makara. İki cisim de zeminde ve durgun. Gerilmeyi değiştir.",
  alt: "Yatay zeminde solda 180 newtonluk yük, sağda 420 newtonluk öğrenci. İp iki yanda dikeydir. Öğrenci ipi aşağı çeker, ipin yük ve öğrenciye uyguladığı kuvvetler yukarı yönlüdür.",
  param: { label: "İp gerilmesi", min: 0, max: 120, step: 20, init: 60, unit: " N" },
  draw: (tension) => {
    const { loadReaction, loadPressure, studentReaction } = pulleyGroundForces(tension);
    const arrow = (x: number, bottom: number, force: number, label: "N" | "T"): El[] => {
      const tip = v(x, bottom + force / 120);
      const tone = label === "N" ? "a" : "warn";
      return [vec(v(x, bottom), tip, { tone, bold: true }), txt(tip, label, "e", { small: true, tone })];
    };
    return {
      els: [
        seg(v(-0.35, 0), v(10.35, 0), { tone: "muted", bold: true }),
        circle(v(5, 5.85), 0.65, { tone: "ink" }),
        seg(v(5, 6.5), v(5, 7.0), { tone: "muted", bold: true }),
        seg(v(4.35, 5.85), v(4.35, 2.2), { tone: "c" }),
        seg(v(5.65, 5.85), v(5.65, 2.55), { tone: "c" }),
        poly([v(3.35, 0), v(5.35, 0), v(5.35, 2.2), v(3.35, 2.2)], { tone: "b", fill: "b" }),
        txt(v(4.35, 1.15), "Yük", "c", { small: true }),
        circle(v(7.25, 3.0), 0.42, { tone: "ink" }),
        seg(v(7.25, 2.58), v(7.25, 1.16), { tone: "ink", bold: true }),
        seg(v(7.25, 2.19), v(5.65, 2.55), { tone: "ink", bold: true }),
        seg(v(7.25, 1.16), v(6.7, 0), { tone: "ink", bold: true }),
        seg(v(7.25, 1.16), v(7.8, 0), { tone: "ink", bold: true }),
        ...arrow(2.65, 0, loadReaction, "N"),
        ...arrow(8.4, 0, studentReaction, "N"),
        ...(tension ? [...arrow(4.7, 2.55, tension, "T"), ...arrow(6.0, 2.8, tension, "T")] : []),
      ],
      readout: [
        `Yüke zeminin tepkisi ${loadReaction} N. Yükün basıncı ${fmt(loadPressure)} Pa.`,
        `Öğrencinin zemine uyguladığı kuvvet ${studentReaction} N. İp ikisini de ${tension} N yukarı çeker.`,
      ],
    };
  },
};

const people = [
  { name: "Duru", weight: 480, area: 0.024 },
  { name: "Sarp", weight: 600, area: 0.024 },
  { name: "Lina", weight: 480, area: 0.03 },
] as const;
const pairs = [
  { label: "Ağırlığın etkisi", indices: [0, 1], condition: "Taban alanı aynı. Ağırlık değişir." },
  { label: "Alanın etkisi", indices: [0, 2], condition: "Ağırlık aynı. Temas alanı değişir." },
  { label: "En büyük ve en küçük", indices: [1, 2], condition: "Bu adım iki etmenin birlikte oluşturduğu uçları karşılaştırır." },
] as const;

export function experimentPressure(index: number) {
  const { weight, area } = people[index];
  return weight / area / 1000;
}

export const pressureExperimentFigure: FigureDef = {
  caption: "Aynı kum ve durgun duruş. Tablodaki toplam temas alanı iki tabanı kapsar.",
  alt: "Seçilen iki öğrencinin basınçları aynı ölçeğe göre iki sütunda karşılaştırılır. İlk seçimde alan, ikinci seçimde ağırlık sabit. Son seçim iki uç durumu gösterir.",
  steps: pairs.map(({ label }) => label),
  draw: (_, step) => {
    const { indices, condition } = pairs[step];
    return {
      els: [
        seg(v(0, 0), v(8, 0), { tone: "muted", bold: true }),
        vec(v(0, 0), v(0, 6.45), { tone: "ink" }),
        txt(v(0, 6.45), "kPa", "n", { small: true }),
        ...[0, 10, 20, 30].flatMap((pressure) => [
          txt(v(-0.2, pressure / 5), String(pressure), "w", { small: true }),
          ...(pressure ? [seg(v(0, pressure / 5), v(8, pressure / 5), { tone: "muted", dash: true })] : []),
        ]),
        ...indices.flatMap((index, i) => {
          const x = 1 + i * 4;
          const pressure = experimentPressure(index);
          const h = pressure / 5;
          return [
            poly([v(x, 0), v(x + 2, 0), v(x + 2, h), v(x, h)], { tone: i ? "b" : "a", fill: i ? "b" : "a" }),
            txt(v(x + 1, -0.28), people[index].name, "s", { bold: true }),
            txt(v(x + 1, h + 0.22), `${pressure} kPa`, "n", { small: true }),
          ];
        }),
      ],
      readout: [condition],
    };
  },
};

const worked: WorkedExample[] = [
  {
    title: "Sabit makaranın iki yanında destek kuvveti",
    scopeNote: "Ek pratik",
    prompt: "180 N ağırlıklı yük 0,06 m² alanla yere temas ediyor. 420 N ağırlıklı öğrenci, sabit makaradan geçen düşey ipi aşağı doğru çekiyor. İp gerilmesi 60 N. İkisi de durgun ve temas sürüyor. Yükün basıncını ve öğrencinin zemine uyguladığı kuvveti bul.",
    strategy: "Yük ve öğrenci için iki ayrı kuvvet dengesi yaz.",
    steps: [
      { label: "İpin yönü", explanation: "İp yükü yukarı çeker. Öğrenci ipi aşağı çekerken ip de öğrenciyi yukarı çeker.", figureTitle: pulleyContactTitle },
      { label: "Yükün basıncı", expression: "(180 − 60) / 0,06 = 2000 Pa", explanation: "Zemin yükün yalnız 120 N’unu taşır." },
      { label: "Öğrencinin kuvveti", expression: "420 − 60 = 360 N", explanation: "Öğrenci zemine 360 N uygular. Burada alan veya basınç sorulmadı." },
    ],
    answer: "2000 Pa ve 360 N.",
    check: "Çekişten önce 3000 Pa ve 420 N. İp nedeniyle ikisi de azaldı.",
    pitfall: "Öğrenci ipi aşağı çekiyor diye ipin de öğrenciyi aşağı çektiğini düşünme.",
  },
  {
    title: "Kumdaki iki değişkeni deneyle ayır",
    scopeNote: "Ek pratik",
    prompt: "Duru 480 N ve 0,024 m², Sarp 600 N ve 0,024 m², Lina 480 N ve 0,030 m² taban temasıyla aynı homojen kumda duruyor. I. Yalnız ağırlığın etkisi için bir çift seç. II. Yalnız alanın etkisi için bir çift seç. III. En büyük ve küçük ortalama basınç hangi iki öğrencidedir?",
    strategy: "İlk iki karşılaştırmada bir değişkeni sabit tut. Son karşılaştırmada basınçları sırala.",
    steps: [
      { label: "Alan sabit", explanation: "Duru ile Sarp’ın temas alanı aynı. Yalnız ağırlıkları farklı.", figureTitle: pressureExperimentTitle },
      { label: "Ağırlık sabit", explanation: "Duru ile Lina’nın ağırlığı aynı. Temas alanları farklı." },
      { label: "Uçları karşılaştır", explanation: "Sarp 25, Duru 20, Lina 16 kPa. Uçlar Sarp ile Lina." },
    ],
    answer: "I Duru–Sarp, II Duru–Lina, III Sarp–Lina.",
    check: "İlk iki çiftin her birinde tabloda yalnız bir sütundaki ölçü değişir.",
    pitfall: "Ağırlık ve alan birlikte değişiyorsa gözlenen farkı tek değişkene bağlayamazsın.",
  },
];

export const pressureExperimentSupplements = [
  {
    title: pulleyContactTitle,
    figureTitle: pulleyContactTitle,
    appendSection: true as const,
    paragraphs: ["Sabit makara gerilmeyi büyütmeden kuvvetin yönünü değiştirir. İdeal modelde ipin iki yanında aynı büyüklükte gerilme vardır.", "İp, yük ve öğrenciye yukarı kuvvet uygular. İkisi de zeminde durduğu için zeminin her ikisine verdiği tepki, ağırlıklarından ip gerilmesi kadar azdır."],
    summary: "Yükün basıncı (180 − T) / 0,06. Öğrencinin zemine uyguladığı kuvvet 420 − T. T = 60 N ise 2000 Pa ve 360 N.",
  },
  {
    title: pressureExperimentTitle,
    figureTitle: pressureExperimentTitle,
    appendSection: true as const,
    paragraphs: ["Ağırlığın etkisini görmek için aynı taban alanıyla başla. Alanın etkisini görmek için ağırlığı sabit tut. Ortam ve duruş her karşılaştırmada aynı.", "Son karşılaştırmada ikisi birden değişebilir. Oranı hesaplayınca kimin en büyük veya en küçük basıncı yaptığını bulursun."],
    summary: "Ağırlığı incelerken alanı, alanı incelerken ağırlığı sabit tut. Uç değer için basıncı hesapla.",
    table: {
      layout: "table" as const,
      headers: ["Öğrenci", "Ağırlık", "Temas alanı"],
      rows: people.map(({ name, weight, area }) => [name, `${weight} N`, `${fmt(area, 3)} m²`]),
    },
    examples: worked,
  },
];
