import type { GuideSection, WorkedExample } from "./guides/types";
import { pt, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const travelComparisonTitle = "Yolculuk seçeneklerinin süresini ve bedelini karşılaştır";

const routes = [
  { label: "A", name: "Otobüs", legs: [{ starts: 10, ends: 60, fare: 45 }] },
  { label: "B", name: "Metro ve tren", legs: [{ starts: 5, ends: 20, fare: 30 }, { starts: 30, ends: 50, fare: 35 }] },
];

const clock = (elapsed: number) => {
  const minute = 8 * 60 + elapsed;
  return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
};

export function travelComparisonAt(limit: number) {
  return routes.map(({ label, name, legs }) => {
    const arrival = legs[legs.length - 1].ends;
    const moving = legs.reduce((minutes, leg) => minutes + leg.ends - leg.starts, 0);
    return {
      label, name, arrival, moving,
      waiting: arrival - moving,
      fare: legs.reduce((total, leg) => total + leg.fare, 0),
      arrivesByLimit: arrival <= limit,
    };
  });
}

const endpoints = [0, 30, 60];

export const travelComparisonFigure: FigureDef = {
  alt: "Öğrenci 08:00’de hazır. A otobüsü 08:10–09:00 arasında gider. B metrosu 08:05–08:20, B treni 08:30–08:50 arasında gider. Eksendeki dikey çizgi son varış saatini gösterir. Bekleme kesikli, araçta geçen süre düz çizgidir.",
  caption: "Son varış saatini değiştir. Başlangıcı aynı olan iki seçeneğin bekleme sürelerini, varış saatlerini ve örnek fiyatlarını karşılaştır.",
  param: { label: "08:00’den sonra en geç varış", min: 45, max: 65, step: 1, init: 55, unit: "dk" },
  steps: ["Otobüsü incele", "Metro ve treni incele", "İki yolu birlikte karşılaştır"],
  draw: (limit, step) => {
    const totals = travelComparisonAt(limit);
    const shown = step === 2 ? routes : [routes[step]];
    const x = (elapsed: number) => elapsed / 10;
    return {
      els: [
        seg(v(0, 0), v(x(65), 0), { tone: "ink" }),
        ...endpoints.flatMap((tick) => [
          seg(v(x(tick), -0.08), v(x(tick), 0.08), { tone: "ink", thin: true }),
          txt(v(x(tick), 0), clock(tick), "s", { small: true }),
        ]),
        seg(v(x(limit), 0), v(x(limit), shown.length + 0.55), { tone: "warn", thin: true }),
        ...shown.flatMap(({ label, legs }, row) => {
          const y = shown.length - row;
          return [
            txt(v(-0.3, y), label, "w", { small: true, bold: true }),
            ...legs.flatMap((leg, i) => [
              seg(v(x(i === 0 ? 0 : legs[i - 1].ends), y), v(x(leg.starts), y), { tone: "ink", dash: true }),
              seg(v(x(leg.starts), y), v(x(leg.ends), y), { tone: label === "A" ? "a" : "b", bold: true }),
              pt(v(x(leg.ends), y), undefined, "n", "ink"),
            ]),
          ];
        }),
      ],
      readout: [
        `Son varış ${clock(limit)}. Kesikli çizgi beklemeyi, düz çizgi araçta geçen zamanı gösterir.`,
        ...totals.filter(({ label }) => shown.some((route) => route.label === label))
          .map(({ label, name, arrival, moving, waiting, fare, arrivesByLimit }) =>
            `${label} · ${name}: ${clock(arrival)} varış. ${moving} dk araçta, ${waiting} dk bekleme, ${fare} TL. ${arrivesByLimit ? "Zamanında." : "Geç kalır."}`),
      ],
    };
  },
};

const timetable: GuideSection["table"] = {
  layout: "table",
  headers: ["Seçenek", "Hareket ve varış", "Örnek bilet"],
  rows: routes.flatMap(({ name, legs }) => legs.map(({ starts, ends, fare }, index) => [
    legs.length === 1 ? name : (index === 0 ? "Metro" : "Tren"),
    `${clock(starts)}–${clock(ends)}`,
    `${fare} TL`,
  ])),
};

const example: WorkedExample = {
  title: "Daha ucuz yol varış saatine uyuyor mu?",
  prompt: "08:00’de hazırsın. Otobüs 08:10–09:00 arasında gider ve 45 TL’dir. Metro 08:05–08:20 arasında 30 TL, tren 08:30–08:50 arasında 35 TL. En geç 08:55’te buluşmada olmalısın. Hangi yol sınırı karşılar?",
  strategy: "Önce varış saatine göre ele. Ardından uygun seçeneklerin toplam bilet bedelini karşılaştır.",
  steps: [
    { label: "Otobüsü hesapla", explanation: "10 dakika ilk bekleme ve 50 dakika yol, toplam 60 dakika. Varış 09:00, sınırdan 5 dakika sonra.", figureTitle: travelComparisonTitle },
    { label: "Aktarmalı yolu hesapla", explanation: "5 dakika ilk bekleme, 15 dakika metro, 10 dakika aktarma beklemesi ve 20 dakika tren. Toplam 50 dakika, varış 08:50." },
    { label: "Bedeli ve sınırı birlikte kontrol et", explanation: "Metro ve tren 30 + 35 = 65 TL. Otobüs 20 TL daha ucuzdur ancak 08:55 saatine yetişmez." },
  ],
  answer: "Metro ve tren seçeneği 08:55 sınırına uyar. Örnek maliyeti 65 TL’dir.",
  check: "Varış sınırı 09:00 olsaydı iki seçenek de uygun olurdu ve otobüsün bedeli daha düşük kalırdı.",
  pitfall: "Yalnız araçta geçen dakikaları toplarsan ilk beklemeyi ve aktarmayı dışarıda bırakırsın.",
};

export const travelComparisonSupplement = {
  title: travelComparisonTitle,
  figureTitle: travelComparisonTitle,
  paragraphs: [
    "Aynı hazır olma anından başla. İlk aracı beklediğin, araçta geçirdiğin ve aktarmada beklediğin süreleri zaman çizelgesinde ayrı göster.",
    "Bir seçenek için son varış saatine uyulup uyulmadığına bak. Birden çok seçenek uygunsa aynı kişi sayısı için toplam biletleri karşılaştır. Bu örnekte ücretler temsilîdir.",
  ],
  summary: "Varış saatini beklemelerle birlikte hesapla. Yolun toplam bilet bedelini ayrı topla. Önce zaman sınırına uyan seçenekleri seç.",
  appendSection: true as const,
  table: timetable,
  examples: [example],
};
