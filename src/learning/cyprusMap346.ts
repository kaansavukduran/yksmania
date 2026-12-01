import type { GuideSection, WorkedExample } from "./guides/types";
import { ball, poly, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";

export const cyprusMapTitle = "Kıbrıs haritasında yerleri ve ateşkes hattını ayır";

const outline = [
  v(0.06, 2.98), v(0.36, 2.45), v(0.06, 1.22), v(0.56, 0.94),
  v(1.90, 0.65), v(3.07, 0.52), v(3.62, 0.05), v(4.01, 0.55),
  v(5.18, 0.88), v(6.29, 1.35), v(6.7, 2.18), v(7.15, 2.55),
  v(8.10, 2.58), v(8.70, 2.42), v(8.1, 3.29), v(8.38, 3.87),
  v(8.35, 4.44), v(9.50, 5.04), v(10.52, 5.74), v(11.08, 6.65),
  v(10.16, 6.42), v(9.22, 5.84), v(8.08, 5.14), v(7.37, 4.89),
  v(5.48, 4.53), v(4.28, 4.58), v(3.36, 4.92), v(3.21, 3.94), v(2.55, 3.54),
  v(1.32, 3.13), v(0.74, 2.76),
];

const towns = [
  { name: "Girne", point: v(5.09, 4.48), label: v(5.18, 4.99) },
  { name: "Lefkoşa", point: v(5.17, 3.37), label: v(4.75, 3.28) },
  { name: "Gazimağusa", point: v(8.16, 3.23), label: v(8.58, 3.45) },
  { name: "Larnaka", point: v(6.36, 2.1), label: v(6.71, 1.98) },
] as const;

const bufferBand = [
  v(1.80, 3.20), v(2.43, 3.27), v(3.01, 3.38), v(3.57, 3.37),
  v(4.12, 3.58), v(4.63, 3.62), v(5.18, 3.48), v(5.72, 3.27),
  v(6.22, 3.16), v(6.82, 2.98), v(7.43, 3.03), v(8.09, 3.11),
];
const northLine = bufferBand.map(([x, y]) => v(x, y + 0.11));
const southLine = bufferBand.map(([x, y]) => v(x, y - 0.11));
const phases = [
  { name: "Şehirleri bul", note: "Girne kuzey kıyısında, Lefkoşa adanın iç kesiminde, Gazimağusa doğu kıyısında, Larnaka güneydoğu kıyısındadır." },
  { name: "Ateşkes hatlarını ayır", note: "16 Ağustos 1974’teki fiilî ateşkesin ardından BM iki tarafın durduğu hatları kaydetti. Tampon bölge bu hatların arasında kaldı. Şemadaki genişlik yerel uzaklıkları temsil etmez." },
  { name: "Ateşkes sonrası görevi oku", note: "BM barış gücü ateşkesi gözlemledi. Lefkoşa’da tampon bölge kentin içinden geçer. BM’nin tarihli haritasında ateşkes hatları ve aralarındaki tampon bölge okunur." },
];

export const cyprusMapFigure: FigureDef = {
  alt: "Kuzeyi yukarıda olan Kıbrıs adası konum şeması. 1 Girne, 2 Lefkoşa, 3 Gazimağusa, 4 Larnaka. Son iki adımda adanın batısından doğusuna uzanan yaklaşık ateşkes kuşağı gösterilir.",
  caption: "Yerleri numarayla eşleştir, sonra tampon bölgeyi aç. İki çizginin arasındaki renkli kuşak tampon bölgeyi temsil eder. Şemanın çizgi kalınlığı ölçek vermez.",
  steps: phases.map(({ name }) => name),
  draw: (_value, step) => ({
    els: [
      poly(outline, { tone: "ink", fill: "b", thin: true }),
      ...(step === 0 ? [] : [
        poly([...northLine, ...[...southLine].reverse()], { tone: "a", fill: "a", thin: true }),
        ...[northLine, southLine].flatMap((line) => line.slice(1).map((point, index) =>
          seg(line[index], point, { tone: "a", dash: true }))),
      ]),
      ...towns.flatMap(({ point, label }, index) => [
        ball(point, 0.16, step === 2 && index === 1 ? "a" : "ink"),
        txt(label, String(index + 1), "c", { small: true, bold: true }),
      ]),
      txt(v(1.96, 5.43), "Akdeniz", "c", { small: true }),
      txt(v(-0.30, -0.33), "", "c"),
      txt(v(11.46, 7.1), "", "c"),
    ],
    readout: [phases[step].note, towns.map(({ name }, index) => `${index + 1} ${name}`).join(" · ")],
  }),
};

const table: GuideSection["table"] = {
  layout: "table",
  headers: ["İşaret", "Haritadaki anlamı"],
  rows: [
    ["1–4", "Dört şehir için sabit yaklaşık konumlar"],
    ["İki hat ve renkli kuşak", "Ateşkes hatları arasındaki tampon bölgenin yaklaşık yönü"],
    ["Lefkoşa vurgusu", "Tampon bölgenin kentin içinden geçtiği yer"],
  ],
};

const example: WorkedExample = {
  title: "Haritada ateşkes hattını nasıl okursun?",
  prompt: "Bir haritada Lefkoşa’nın içinde kesikli bir kuşak görüyorsun. Haritanın dayandığı BM kaydı, kuşağın 1974’te tarafların durduğu hatları izlediğini söylüyor. Kuşağın anlamı nedir?",
  strategy: "Önce yerin adını, sonra haritanın tarihini ve anahtarını oku.",
  steps: [
    { label: "Lefkoşa’yı bul", explanation: "2 numaralı nokta adanın içindeki Lefkoşa’yı işaret eder.", figureTitle: cyprusMapTitle },
    { label: "Anahtarı oku", explanation: "Kesikli şerit, 1974 ateşkes hatları arasındaki tampon bölgenin yaklaşık yönünü işaret eder." },
  ],
  answer: "Kuşak BM’nin gözlemlediği tampon bölgeyi gösterir.",
  check: "Bu bilgi ateşkes dönemi ve barış gücü görevi hakkında kullanılır.",
  pitfall: "Şemanın çizgi kalınlığından bölgenin gerçek genişliğini hesaplama.",
};

export const cyprusMapSupplement = {
  title: cyprusMapTitle,
  figureTitle: cyprusMapTitle,
  paragraphs: [
    "Önce şehirlerin adını ve yönünü oku. Girne kuzey kıyısında, Lefkoşa iç kesimde, Gazimağusa doğu kıyısında ve Larnaka güneydoğu kıyısındadır.",
    "16 Ağustos 1974 ateşkesinden sonra tarafların durduğu hatlar kayda geçirildi. İki hat arasındaki tampon bölge, yer yer çok daralır ve Lefkoşa’nın içinden de geçer. Buradaki ölçeksiz şema bu ilişkiyi öğretir.",
  ],
  summary: "Şehir, ateşkes hattı ve tampon bölge farklı harita bilgileridir.",
  appendSection: true as const,
  table,
  examples: [example],
};
