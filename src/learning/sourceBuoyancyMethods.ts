import { fmt, seg, txt, v, vec, type FigureDef, type Tone } from "./sectionFigures/figureKit";

export const forceDirectionsTitle = "Üst ip, alt ip ve el kuvvetini ayır";
const cases = [
  { label: "Üst ip", weight: 20, extraUp: 12, source: "İp" },
  { label: "Alt ip", weight: 3, extraUp: -7, source: "İp" },
  { label: "Aşağı bastıran el", weight: 4, extraUp: -5, source: "El" },
];

export function buoyancyBalancedForces(step: number) {
  const { weight, extraUp, source } = cases[step];
  return { weight, extraUp, source, buoyancy: weight - extraUp };
}

export const forceDirectionsFigure: FigureDef = {
  caption: "Aşağı ve yukarı kuvvetler eşit toplam verir. Okların uzunluğu aynı N ölçeğine göre değişir.",
  alt: "Bir yatay sıfır çizgisinden başlayan ağırlık, kaldırma ve dış kuvvet okları. Her adımda dış kuvvetin yönü ve dengedeki kaldırma değeri değişir.",
  steps: cases.map(({ label }) => label),
  draw: (_, step) => {
    const { weight, extraUp, source, buoyancy } = buoyancyBalancedForces(step);
    const arrows: { x: number; magnitude: number; name: string; tone: Tone }[] = [
      { x: 1.25, magnitude: -weight, name: "Ağırlık", tone: "c" },
      { x: 4.1, magnitude: buoyancy, name: "Kaldırma", tone: "a" },
      { x: 6.95, magnitude: extraUp, name: source, tone: "b" },
    ];
    return {
      els: [
        seg(v(0, 0), v(8.25, 0), { dash: true, tone: "muted" }),
        ...arrows.flatMap(({ x, magnitude, name, tone }) => [
          vec(v(x, 0), v(x, magnitude / 5), { bold: true, tone }),
          txt(v(x, 3.2), name, "n", { bold: true }),
          txt(v(x, -4.55), `${fmt(Math.abs(magnitude))} N`, "s", { small: true }),
        ]),
      ],
      readout: [`Ağırlık ${weight} N aşağı. ${source} ${Math.abs(extraUp)} N ${extraUp > 0 ? "yukarı" : "aşağı"}.`, `Denge için kaldırma ${buoyancy} N yukarı.`],
    };
  },
};

export const buoyancyMethodExceptions = {
  title: "Yöntemi seç ve yakın hatayı ayır",
  figureTitle: forceDirectionsTitle,
  appendSection: true as const,
  paragraphs: ["Koşulu oku, sonra bağıntıyı uygula. Benzer görünen iki düzeneğin farklı sonuç vermesi, hangi kuvvetin ve hangi hacmin sabit kaldığına bağlı olabilir.", "Oklarla önce dış desteğin yönünü karşılaştır. Yukarı yönü artı seçtiğinde dengede kaldırma + yukarı yönlü dış kuvvet = ağırlık. Dış kuvvet aşağı yönlüyse eksi işaretiyle yazılır."],
  summary: "Yüzen cisim, konumu sabitlenmiş tam batık cisim ve üstten tutulan cisim için hangi niceliğin sabit olduğunu ayrı denetle.",
  table: {
    layout: "table" as const,
    headers: ["Yöntem", "Geçerli koşul", "Koşul değişirse", "Yeni durum"],
    rows: [
      ["Serbest yüzme", "5 N cisim serbest yüzerken Fk = 5 N.", "Alttan ip 7 N çekerse aynı tam batık cisim 12 N kaldırmayla dengelenebilir.", "Toplam 50 N ağırlıklı kişi ve yelek serbest yüzüyorsa Fk = 50 N."],
      ["Batan hacim", "Tam batık 3 L cisim tatlı suda 30 N kaldırılır.", "3 L cismin yalnız yarısı batıyorsa 1,5 L su yer değiştirir ve Fk = 15 N.", "Tam batık 0,003 m³ kapalı ölçü kabı 3 L su yer değiştirir ve Fk = 30 N."],
      ["Düşey denge", "Ağırlık 20 N, üst ip 12 N yukarı. Fk = 8 N.", "Ağırlık 3 N, alt ip 7 N aşağı. Fk = 10 N.", "4 N ağırlığa 5 N aşağı el kuvveti eklenirse Fk = 9 N."],
      ["Yoğunluk", "6 N ağırlıklı cisim serbest yüzerken sıvı yoğunlaşırsa batan hacim azalır ve kaldırma 6 N kalır.", "Hacim sabit tutulup cisim tamamen batırılırsa daha yoğun sıvı kaldırmayı büyütür.", "12 N ağırlıklı şamandıra serbest yüzüyorsa Fk = 12 N."],
    ],
  },
};
