import { poly, seg, txt, v, type El, type FigureDef, type Tone, type V } from "./sectionFigures/figureKit";

export const interpretationBranchesTitle = "Şia çatısı ve Caferilik bağı";
export const interpretationBranchesExample = "Üst kategori alt ayrımı silmez";

const groups = [
  {
    label: "İmamiye",
    title: "İmamiye · itikadi ve siyasi yorum",
    detail: ["Şia çatısı altında yer alır. İmamet anlayışında on iki imamı kabul eder."],
    position: v(-2.5, 2.45),
    tone: "c",
  },
  {
    label: "Zeydiye",
    title: "Zeydiye · itikadi ve siyasi yorum",
    detail: ["Şia çatısı altında yer alır. İmam sayısını on iki ile sınırlamaz."],
    position: v(2.5, 2.45),
    tone: "c",
  },
  {
    label: "Caferilik",
    title: "Caferilik · amelî ve fıkhi yorum",
    detail: ["İmamiye Şiasıyla bağlantılıdır. İbadet ve günlük uygulama konularındaki hükümler fıkhi eksendedir."],
    position: v(-2.5, 0.3),
    tone: "b",
  },
] satisfies { label: string; title: string; detail: string[]; position: V; tone: Tone }[];

const parent = v(0, 4.55);
const boxWidth = 3.8;
const boxHeight = 0.78;
const top = ([x, y]: V) => v(x, y + boxHeight / 2);
const bottom = ([x, y]: V) => v(x, y - boxHeight / 2);

function node([x, y]: V, label: string, tone: Tone, pick?: number): El[] {
  const corners = [
    v(x - boxWidth / 2, y - boxHeight / 2),
    v(x + boxWidth / 2, y - boxHeight / 2),
    v(x + boxWidth / 2, y + boxHeight / 2),
    v(x - boxWidth / 2, y + boxHeight / 2),
  ];
  return [
    poly(corners, { tone, fill: tone, thin: true }),
    txt(v(x, y), label, "c", { tone: "ink", bold: true, pick }),
  ];
}

export const interpretationBranchesFigure: FigureDef = {
  caption: "Alt kolları seçerek imamet görüşlerini karşılaştır. Kesik çizgi İmamiye’nin fıkhi yorumuyla ilişkisini gösterir.",
  alt: "Şia başlığından İmamiye ve Zeydiye kutularına iki sürekli çizgi uzanır. İmamiye’den Caferilik kutusuna kesik çizgi iner. Kutular ayrı ayrı seçilebilir.",
  source: {
    label: "TTKB 2026 · 10.5.4 ve 10.5.5",
    url: "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=62",
  },
  picks: groups,
  draw: (_value, _step, pick = -1) => ({
    els: [
      seg(bottom(parent), top(groups[0].position), { tone: pick === 0 ? "c" : "muted", bold: pick === 0 }),
      seg(bottom(parent), top(groups[1].position), { tone: pick === 1 ? "c" : "muted", bold: pick === 1 }),
      seg(bottom(groups[0].position), top(groups[2].position), { tone: pick === 2 ? "b" : "muted", dash: true, bold: pick === 2 }),
      ...node(parent, "Şia", "c"),
      ...groups.flatMap(({ position, label, tone }, index) => node(position, label, pick === index ? tone : "muted", index)),
    ],
    readout: ["Şia ortak başlıktır. İmamiye ve Zeydiye iki alt yorumdur. Caferilik fıkhi bir yorum olarak ayrı eksende gösterilir."],
  }),
};
