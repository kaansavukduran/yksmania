import { A, B, C, L, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const at = [
  { name: "Yatırım", readout: "6 karbon tek bir molekülde. Glikozu parçalanmaya hazırlayan basamaklarda 2 ATP harcanır." },
  { name: "İki kola ayrılma", readout: "Altı karbon, üçer karbonlu iki kola dağıldı. İki kol da sonraki basamaklarda G3P üzerinden ilerler." },
  { name: "Geri ödeme", readout: "Her koldan 1 piruvat, 1 NADH ve 2 ATP çıkar. Toplam 2 piruvat, 2 NADH ve 4 ATP oluşur. Başta harcanan 2 ATP çıkarılınca net kazanç 2 ATP’dir." },
];

function carbons(center: number, y: number, count: number): El[] {
  const first = center - (count - 1) * 20;
  const xs = Array.from({ length: count }, (_, index) => first + index * 40);
  return [
    L(xs[0], y, xs[count - 1], y, { tone: "a", bold: true }),
    ...xs.flatMap((x) => [C(x, y, 16, { tone: "a", fill: "a" }), T(x, y, "C", "c", { bold: true })]),
  ];
}

export const glycolysisCarbonTraceFigure = mk({
  caption: "Bu karbon sayım modelinde bir glikozu üç adımda izle. Her C bir karbon atomunu gösterir.",
  alt: "Yukarıda altı bağlı karbon. İki ok aşağıda üçer karbonlu iki kola ayrılıyor. Son adımda her kolun ürün kutusunda piruvat, ATP ve NADH gösteriliyor.",
  h: 420,
  steps: at.map(({ name }) => name),
  draw: (_value, step) => {
    const els = [...carbons(266, 67, 6)];
    els.push(T(266, 32, "Glikoz · 6 karbon", "c", { bold: true }));
    els.push(T(266, 110, "2 ATP harcanır", "c", { tone: "warn", bold: true }));
    if (step >= 1) {
      els.push(A(247, 128, 150, 169, "b"), A(285, 128, 382, 169, "b"));
      for (const x of [139, 393]) {
        els.push(...carbons(x, 196, 3), T(x, 234, "Üç karbonlu kol", "c", { bold: true }));
        if (step === 2) {
          els.push(A(x, 253, x, 278, "b"));
          els.push(...B(x, 330, "1 piruvat\n1 NADH · 2 ATP", { w: 230, tone: "b", fill: "b", bold: true }));
        }
      }
    }
    if (step === 2) els.push(T(266, 400, "Toplam ATP: 4 − 2 = 2 net", "c", { tone: "a", bold: true }));
    return { els, readout: [at[step].readout] };
  },
});
