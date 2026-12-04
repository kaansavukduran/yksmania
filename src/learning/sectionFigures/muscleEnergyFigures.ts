import type { El } from "./figureKit";
import { A, B, L, PL, R, T, mk } from "./biologyFigures060Kit";

const phosphateSteps = [
  {
    label: "Efor sırasında",
    left: "Kreatin fosfat + ADP",
    right: "Kreatin + ATP",
    readout: "Kreatin fosfat, ADP’ye fosfat aktarır. Oluşan ATP kasın kısa süreli ihtiyacını destekler.",
  },
  {
    label: "Toparlanma sırasında",
    left: "Kreatin + ATP",
    right: "Kreatin fosfat + ADP",
    readout: "Toparlanırken ATP’den kreatine fosfat aktarılabilir. Kreatin fosfat deposu böyle yenilenir.",
  },
] as const;

export const phosphateTransferFigure = mk({
  caption: "Fosfat aktarımının iki yönünü model üzerinde izle. İşaretli bileşenlerin dışında proton ve yük hesabı çizime alınmamıştır.",
  alt: "Üst kutuda giren, alt kutuda oluşan maddeler bulunur. Efor adımında kreatin fosfat ve ADP’den kreatin ve ATP oluşur. Toparlanma adımında ATP fosfat vererek kreatin fosfatı yeniler.",
  h: 275,
  steps: phosphateSteps.map(({ label }) => label),
  draw: (_value, step) => {
    const model = phosphateSteps[step];
    const els: El[] = [
      ...B(243, 62, model.left, { tone: "a", fill: "a", bold: true }),
      A(243, 91, 243, 184, "a", { bold: true }),
      T(270, 138, "Fosfat aktarımı", "e", { tone: "a" }),
      ...B(243, 219, model.right, { tone: "b", fill: "b", bold: true }),
    ];
    return { els, readout: [model.readout] };
  },
});

const efforts = [
  { label: "10 sn · 100 m", aerobic: 15, glycolytic: 85 },
  { label: "10 dk · 3.000 m", aerobic: 80, glycolytic: 22 },
  { label: "60 dk · uzun mesafe", aerobic: 94, glycolytic: 6 },
] as const;

export const muscleEnergySharesFigure = mk({
  caption: "MEBİ örnek grafiğinden yaklaşık çubuk yükseklikleri. Yüzdeler eksenden ayrı ayrı okunmuştur. Bunlar belirli bir kişinin ölçümü veya süreye bağlı evrensel oranlar değildir.",
  alt: "Yatay eksende iki enerji yolu, dikey eksende yüzde gösterilir. On saniyelik örnekte laktat oluşumuyla bağlantılı yolun çubuğu daha yüksek. On ve altmış dakikalık örneklerde oksijenli solunumun çubuğu daha yüksek.",
  h: 382,
  steps: efforts.map(({ label }) => label),
  draw: (_value, step) => {
    const effort = efforts[step];
    const chartBottom = 294;
    const y = (percent: number) => chartBottom - percent * 2.12;
    const els: El[] = [
      T(92, 43, "ATP payı (%)", "e", { bold: true }),
    ];
    for (const tick of [0, 20, 40, 60, 80, 100]) {
      els.push(L(92, y(tick), 455, y(tick), { tone: "muted", thin: true }));
      els.push(T(79, y(tick), String(tick), "w", { tone: "muted" }));
    }
    els.push(L(92, y(100), 92, chartBottom, { tone: "ink" }));
    els.push(R(157, y(effort.aerobic), 221, chartBottom, { tone: "a", fill: "a", bold: true }));
    els.push(R(321, y(effort.glycolytic), 385, chartBottom, { tone: "b", fill: "b", bold: true }));
    els.push(T(189, y(effort.aerobic)-16, `≈%${effort.aerobic}`, "c", { tone: "a", bold: true }));
    els.push(T(353, y(effort.glycolytic)-16, `≈%${effort.glycolytic}`, "c", { tone: "b", bold: true }));
    els.push(T(189, 324, "Oksijenli", "c", { tone: "a" }));
    els.push(T(189, 348, "solunum", "c", { tone: "a" }));
    els.push(T(353, 324, "Laktat oluşumuyla", "c", { tone: "b" }));
    els.push(T(353, 348, "ilişkili glikoliz", "c", { tone: "b" }));
    const dominant = effort.aerobic > effort.glycolytic ? "oksijenli yol" : "laktatla ilişkili glikoliz";
    return { els, readout: [
      `Bu örnekte ${dominant} daha yüksek payla gösterilir. Oksijenli solunum yaklaşık yüzde ${effort.aerobic}, laktat oluşumuyla ilişkili yol yaklaşık yüzde ${effort.glycolytic}.`,
      "İki çubuğun yaklaşık okumaları tam 100 etmeyebilir. Şema kreatin fosfat payına ayrı bir çubuk ayırmaz.",
    ] };
  },
});

const twitchStates = [
  {
    label: "Tek uyarı",
    maxTime: 60,
    starts: [0],
    readout: "Örnek eğride uyarı 0 ms’de, kuvvet artışı yaklaşık 5 ms’de başlar. Tepe yaklaşık 25 ms’de, başlangıç düzeyine dönüş yaklaşık 50 ms’dedir.",
  },
  {
    label: "Yanıtlar toplanır",
    maxTime: 120,
    starts: [0, 21, 42, 63],
    readout: "Yeni uyarı önceki mekanik yanıt gevşemeyi tamamlamadan gelir. Tepeler kısmen birleşir ve kuvvet tek uyarıdan yüksek olabilir.",
  },
  {
    label: "Sık uyarı ve tetanus",
    maxTime: 120,
    starts: Array.from({ length: 14 }, (_, i) => i * 5),
    readout: "Çok sık uyarılarda mekanik yanıtlar birbirine eklenir ve kuvvet bir süre yüksek kalır. Uyarılar kesilince gevşeme başlar. Bu, fizyolojik tetanus örneğidir.",
  },
] as const;

function twitchResponse(elapsed: number): number {
  if (elapsed <= 5 || elapsed >= 50) return 0;
  if (elapsed <= 25) return (1 - Math.cos(Math.PI * (elapsed - 5) / 20)) / 2;
  return (1 + Math.cos(Math.PI * (elapsed - 25) / 25)) / 2;
}

export const twitchTimingFigure = mk({
  caption: "Kasın mekanik kuvvetini uyarı anlarıyla karşılaştır. İlk eğri kaynak çizimindeki yaklaşık zamanları kullanır. Diğer iki adım temsili matematiksel birleştirmedir. Dikey eksen göreli kuvvettir.",
  alt: "Yatay eksen milisaniye, dikey eksen göreli kuvvettir. Tek uyarının ardından gizli evre, kasılma ve gevşeme vardır. Birkaç yakın uyarıda tepeler birleşir. Çok sık uyarılarda daha düz, yüksek bir kuvvet bölgesi oluşur ve uyarılar bitince iner.",
  h: 336,
  steps: twitchStates.map(({ label }) => label),
  draw: (_value, step) => {
    const state = twitchStates[step];
    const x = (time: number) => 80 + time / state.maxTime * 369;
    const graphBase = 243;
    const points: [number, number][] = [];
    for (let t = 0; t <= state.maxTime; t++) {
      const response = state.starts.reduce((total, start) => total + twitchResponse(t - start), 0);
      points.push([x(t), graphBase - 97 * Math.min(1.85, response)]);
    }
    const els: El[] = [
      T(82, 33, "Göreli kuvvet", "e", { bold: true }),
      L(x(0), graphBase, x(state.maxTime), graphBase, { tone: "ink" }),
      L(x(0), graphBase, x(0), 61, { tone: "ink" }),
      PL(points, { open: true, tone: "a", bold: true }),
      T(450, 313, "Zaman (ms)", "w", { bold: true }),
      T(80, 313, "Uyarı işaretleri", "e", { tone: "muted" }),
    ];
    for (const tick of (step === 0 ? [0, 10, 20, 30, 40, 50, 60] : [0, 20, 40, 60, 80, 100, 120])) {
      els.push(L(x(tick), graphBase, x(tick), graphBase + 6, { tone: "ink" }));
      els.push(T(x(tick), 266, String(tick), "c"));
    }
    for (const start of state.starts) els.push(L(x(start), 280, x(start), 293, { tone: "warn", bold: true }));
    if (step === 0) {
      els.push(T(119, 214, "Gizli", "c", { tone: "muted" }));
      els.push(T(197, 132, "Kasılma", "c", { tone: "a" }));
      els.push(T(317, 151, "Gevşeme", "c", { tone: "a" }));
    }
    return { els, readout: [state.readout, "Alt sıradaki kısa çizgiler uyarı anlarını, eğri mekanik kuvveti gösterir."] };
  },
});
