import type { GuideSection, WorkedExample } from "./guides/types";
import { ball, poly, seg, txt, v, vec, type FigureDef } from "./sectionFigures/figureKit";

export const iranIraqMapTitle = "İran–Irak Savaşı haritasında cepheyi, su yolunu ve sivil kaybı ayır";

const basra = v(5.15, 2.6);
const khorramshahr = v(6.65, 2.46);
const halabja = v(4.88, 6.65);
const waterway = [v(4.58, 3.66), v(5.02, 3.28), v(5.4, 2.72), v(5.87, 2.32), v(6.15, 1.45)];
const border = [v(4.1, 8.2), v(4.65, 7.2), v(5.25, 6.17), v(4.96, 5.52), v(5.2, 4.81), v(5.94, 3.71),
  v(5.8, 2.45), v(6.15, 1.45)];
const places = [
  { point: basra, number: "1", labelPoint: v(4.4, 2.45) },
  { point: khorramshahr, number: "2", labelPoint: v(7.2, 2.6) },
  { point: halabja, number: "3", labelPoint: v(4.17, 6.65) },
] as const;

const layers = [
  { title: "Su yolu ve yerler",
    meaning: "Şattülarap ve kıyı yerleri",
    note: "Dicle ile Fırat’ın birleştiği Şattülarap su yolu Basra Körfezi’ne ulaşır. Basra su yolunun Irak tarafında, Hürremşehr İran tarafındadır." },
  { title: "1980 · Irak’ın ilerlemesi",
    meaning: "Irak’tan İran’a genel hareket",
    note: "Irak 1980’de sınırı geçerek İran’a saldırdı. OGM haritasındaki sarı alanlar bu ilerlemeyi gösterir. Ok, sınırın iki yanı arasındaki genel yönü gösterir." },
  { title: "1985 · İran’ın ilerlemesi",
    meaning: "İran’dan Irak’a genel hareket",
    note: "İran önce kaybettiği alanların bir bölümünü geri aldı ve daha sonra Irak yönünde karşı ilerlemeler yaptı. OGM haritasındaki mor alanlar 1985’teki ilerlemeyi gösterir." },
  { title: "1988 · Halepçe ve ateşkes",
    meaning: "Sivil kayıp ve ateşkes",
    note: "16 Mart 1988’de Irak’ın Halepçe kentinde kimyasal saldırı nedeniyle siviller hayatını kaybetti. 20 Ağustos 1988’de iki ülke arasındaki ateşkes yürürlüğe girdi." },
] as const;

export const iranIraqMapFigure: FigureDef = {
  alt: "Yaklaşık konum şeması. Irak batıda, İran doğuda, Şattülarap güneyde Basra Körfezi’ne bağlanır. Basra, Hürremşehr ve Halepçe sabit noktalardır. Döneme göre tek genel yön oku veya Halepçe noktası vurgulanır.",
  caption: "Sayılar yer adlarını, iki renk yaklaşık sınırın yanlarını gösterir. Oklar genel hareketi gösterir. Alan veya mesafe ölçülmez.",
  steps: layers.map(({ title }) => title),
  draw: (_value, step) => ({
    els: [
      poly([v(0.7, 1.2), v(6.15, 1.45), ...border.slice(0, -1).reverse(), v(0.7, 8.2)],
        { tone: "muted", fill: "b", thin: true }),
      poly([v(6.15, 1.45), v(9.55, 1.2), v(9.55, 8.2), ...border],
        { tone: "muted", fill: "c", thin: true }),
      ...border.slice(1).map((point, index) => seg(border[index], point, { tone: "muted", dash: true })),
      ...waterway.slice(1).map((point, index) => seg(waterway[index], point, { tone: step === 0 ? "a" : "ink" })),
      txt(v(2.15, 7.3), "Irak", "c", { small: true }),
      txt(v(8.15, 7.3), "İran", "c", { small: true }),
      txt(v(7.25, 0.6), "Basra Körfezi", "c", { small: true }),
      ...places.flatMap(({ point, number, labelPoint }, index) => {
        const tone = (step === 0 && index < 2) || (step === 3 && index === 2) ? "a" : "ink";
        return [ball(point, 0.20, tone), txt(labelPoint, number, "c", { tone, small: true, bold: true })];
      }),
      ...(step === 1 ? [vec(v(4.44, 3.73), v(7.44, 3.73), { tone: "a" })] : []),
      ...(step === 2 ? [vec(v(7.58, 4.68), v(3.68, 4.68), { tone: "a" })] : []),
      txt(v(0.25, 0.1), "", "c"),
      txt(v(10, 8.6), "", "c"),
    ],
    readout: [layers[step].note, "1 Basra · 2 Hürremşehr · 3 Halepçe"],
  }),
};

const table: GuideSection["table"] = {
  layout: "table",
  headers: ["Adım", "Haritadaki ilişki"],
  rows: layers.map(({ title, meaning }) => [title, meaning]),
};

const example: WorkedExample = {
  title: "Şattülarap’ın iki yakasındaki yerleri ayır",
  prompt: "Şattülarap’ın Basra Körfezi’ne yaklaştığı yerde Basra ve Hürremşehr etiketlerini buldun. Kaynakta 1980 ve 1985 ilerlemeleri farklı renkte. Haritadaki bu bilgileri nasıl okursun?",
  strategy: "Önce iki yerin hangi ülkede olduğunu belirle. Ardından ilerleme yılını ve yönünü ayır.",
  steps: [
    { label: "Yerleri bul", explanation: "Basra Irak’ta, Hürremşehr İran’dadır. Şattülarap bu bölgeden Basra Körfezi’ne uzanır.", figureTitle: iranIraqMapTitle },
    { label: "Yönleri ayır", explanation: "1980’deki genel yön Irak’tan İran’a, 1985’teki karşı ilerleme İran’dan Irak’a olarak okunur." },
  ],
  answer: "İki işaret aynı su yolu çevresindedir. Farklı yıllardaki hareketler karşı yönlerdedir.",
  check: "Bir sonraki adımda Halepçe noktası bir sivil kayıp olayını işaretler.",
  pitfall: "İlerleme işaretini barış antlaşmasının sınırı olarak okuma.",
};

export const iranIraqMapSupplement = {
  title: iranIraqMapTitle,
  figureTitle: iranIraqMapTitle,
  paragraphs: [
    "Şattülarap sınır ve su yolu anlaşmazlığının merkezindeki yerlerden biriydi. Su yolunun iki yanındaki Basra ve Hürremşehr’i bul. Kaynak haritada 1980 ve 1985 farklı ilerleme dönemleridir.",
    "Kaynak harita ilerleme alanlarıyla kimyasal saldırı noktalarını da ayrı gösterir. Halepçe 1988’de sivil kayıplar yaşanan bir kentti. Ağustosta başlayan ateşkes ise iki ülke arasında savaşın durmasını sağlayan ayrı süreçtir.",
  ],
  summary: "Basra Irak’ta, Hürremşehr İran’da. İlerlemelerin yönü, Halepçe’deki sivil kayıp ve ateşkes birbirinden ayrı okunur.",
  appendSection: true as const,
  table,
  examples: [example],
};
