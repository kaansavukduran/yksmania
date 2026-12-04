import type { El } from "./figureKit";
import { C, L, PL, T, lead, mk } from "./biologyFigures060Kit";

const walls = [
  {
    name: "Atardamar",
    size: [82, 66, 39] as const,
    tone: "warn",
    detail:
      "Elastik lif ve düz kas içeren göreli kalın orta katman, atardamar duvarına esneme ve dayanıklılık kazandırır.",
  },
  {
    name: "Kılcal damar",
    size: [43, 40, 37] as const,
    tone: "a",
    detail:
      "Kılcalın duvarında ince endotel bulunur. Çizim hücre ile kan arasındaki kısa değişim yolunu vurgular.",
  },
  {
    name: "Toplardamar",
    size: [82, 67, 60] as const,
    tone: "b",
    detail:
      "Toplardamarın lümeni görece geniş, orta kas katmanı görece incedir. Uygun toplardamar bölgelerinde kapak, geri akımı sınırlar.",
  },
] as const;

export const vesselWallFigure = mk({
  caption:
    "Damar duvarlarının şematik kesitleri. Çizimler aynı ölçekte değildir. Katman kalınlığı göreli bir karşılaştırma verir.",
  alt: "Atardamarın dış bağ dokusu, belirgin kas ve elastik lif katı, iç endotel ve lümeni. Kılcal tek ince endotel duvarıyla, toplardamar ise geniş lümeni ve daha ince kas katıyla gösterilir.",
  h: 309,
  steps: walls.map(({ name }) => name),
  draw: (_value, step) => {
    const wall = walls[step];
    const [edge, muscle, lumen] = wall.size;
    const els: El[] = [
      C(156, 149, edge, { tone: "muted", fill: "muted", bold: step !== 1 }),
      C(156, 149, muscle, {
        tone: wall.tone,
        fill: wall.tone,
        bold: step !== 1,
      }),
      C(156, 149, lumen, { tone: "ink", bold: true }),
      T(155, 149, "Lümen", "c", { tone: "ink", bold: true }),
    ];
    if (step === 1) {
      els.push(...lead(183, 124, 280, 99, "Tek katlı endotel", "a", true));
    } else {
      els.push(
        ...lead(154, 149 - edge, 274, 60, "Dış bağ doku", "muted", true),
        ...lead(156 + muscle - 7, 149, 279, 123, "Düz kas", "ink", true),
        ...lead(156 + lumen, 149, 280, 210, "Endotel", "ink", true),
      );
      if (step === 0)
        els.push(
          T(264, 262, "Elastik lifler kas katına eşlik eder.", "c", {
            tone: "warn",
          }),
        );
    }
    return { els, readout: [wall.detail] };
  },
});

const stations = [
  { name: "Aort", x: 111, area: 4, pressure: 100 },
  { name: "Arteriyol", x: 205, area: 6, pressure: 60 },
  { name: "Kılcal", x: 318, area: 2800, pressure: 25 },
  { name: "Ven", x: 433, area: 5.5, pressure: 7 },
] as const;
const flow = 120;
const profiles = [
  {
    name: "Toplam kesit alanı",
    unit: "cm²",
    max: 3000,
    ticks: [0, 1000, 2000, 3000],
    tone: "b",
    values: stations.map(({ area }) => area),
    detail:
      "Tek bir kılcalın alanı küçüktür. Bu grafikteki değer aynı düzeydeki bütün paralel kılcalların toplamıdır.",
  },
  {
    name: "Ortalama hız",
    unit: "cm/s",
    max: 30,
    ticks: [0, 10, 20, 30],
    tone: "a",
    values: stations.map(({ area }) => flow / area),
    detail:
      "Örnek Q = 120 cm³/s sabittir. Her noktadaki hız Q ÷ toplam kesit alanından gelir.",
  },
  {
    name: "Ortalama basınç",
    unit: "mmHg",
    max: 100,
    ticks: [0, 25, 50, 75, 100],
    tone: "warn",
    values: stations.map(({ pressure }) => pressure),
    detail:
      "Bu basınçlar eğilimi gösteren örnek değerlerdir. Damar direnci akış yönündeki düşüşe katkı verir.",
  },
] as const;
const tr = (value: number) =>
  value.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

export const vesselProfilesFigure = mk({
  caption:
    "Kaynaktaki eğilimleri üç model grafiğiyle karşılaştır. Alan ve hız aynı örnek debiye bağlıdır. Basınç ayrı temsili veridir.",
  alt: "Dört istasyon aort, arteriyol, kılcal ve vendir. İlk grafikte kılcal düzeyde toplam alan en büyük, ikinci grafikte akış hızı en küçüktür. Üçüncü grafikte ortalama basınç akış boyunca düşer.",
  h: 312,
  steps: profiles.map(({ name }) => name),
  draw: (_value, step) => {
    const profile = profiles[step];
    const y = (value: number) => 242 - (170 * value) / profile.max;
    const els: El[] = [
      T(278, 34, `${profile.name} (${profile.unit})`, "c", {
        bold: true,
        tone: profile.tone,
      }),
    ];
    for (const tick of profile.ticks) {
      els.push(
        L(96, y(tick), 466, y(tick), { tone: "muted", thin: true }),
        T(87, y(tick), tr(tick), "w", { tone: "muted" }),
      );
    }
    const path = stations.map(({ x }, index): [number, number] => [
      x,
      y(profile.values[index]),
    ]);
    els.push(PL(path, { tone: profile.tone, open: true, bold: true }));
    stations.forEach(({ x, name }, index) => {
      els.push(
        C(x, y(profile.values[index]), 5, {
          tone: profile.tone,
          fill: profile.tone,
        }),
        T(x, 272, name, "c", { tone: "muted" }),
      );
    });
    return {
      els,
      readout: [
        profile.detail,
        stations
          .map(
            ({ name }, index) =>
              `${name}: ${tr(profile.values[index])} ${profile.unit}`,
          )
          .join(" · "),
      ],
    };
  },
});
