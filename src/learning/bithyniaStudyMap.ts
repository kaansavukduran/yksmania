import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, poly, seg, txt, v, type El, type FigureDef } from "./sectionFigures/figureKit";

type Location = readonly [number, number];

// Regional clip of the repository's Natural Earth 1:50m land data, public domain.
const coastlines: readonly (readonly Location[])[] = [
  [[27.8, 40.3592], [27.85, 40.38], [27.8, 40.4217]],
  [[27.8, 40.51], [27.87, 40.51], [27.99, 40.49], [27.93, 40.38], [27.96, 40.37], [28.29, 40.4], [28.63, 40.38], [29.01, 40.39], [29.05, 40.42], [28.79, 40.53], [28.96, 40.63], [29.85, 40.74], [29.85, 40.76], [29.36, 40.81], [29.12, 40.94], [29.05, 41.01], [29.09, 41.18], [29.15, 41.22], [29.32, 41.23], [29.92, 41.15], [30.35, 41.2], [30.81, 41.08], [31.25, 41.11], [31.35, 41.16], [31.46, 41.32], [32.09, 41.59], [32.3, 41.73], [33.15, 41.9642]],
  [[27.9988, 42.0], [28.01, 41.97], [27.99, 41.86], [28.05, 41.73], [28.2, 41.56], [28.34, 41.47], [29.06, 41.23], [28.96, 41.01], [28.78, 40.97], [28.17, 41.08], [27.92, 40.99], [27.8, 41.0041]],
];

export const bithyniaStudyMapTitle = "Bitinya’da kıyı ve iç kesim";
export const bithyniaStudyMapSource = "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=53";

export const bithyniaSites = [
  [
    { name: "Bursa", location: [29.06, 40.20], offset: "w" },
    { name: "Yalova", location: [29.27, 40.65], offset: "sw" },
    { name: "İzmit", location: [29.94, 40.77], offset: "se" },
    { name: "İznik", location: [29.72, 40.43], offset: "e" },
  ],
  [
    { name: "Sakarya", location: [30.40, 40.78], offset: "s" },
    { name: "Düzce", location: [31.16, 40.84], offset: "ne" },
    { name: "Bolu", location: [31.61, 40.74], offset: "s" },
    { name: "Zonguldak", location: [31.79, 41.45], offset: "nw" },
    { name: "Bartın", location: [32.34, 41.64], offset: "e" },
  ],
  [
    { name: "Bilecik", location: [29.98, 40.14], offset: "nw" },
    { name: "Söğüt", location: [30.18, 40.02], offset: "e" },
    { name: "Domaniç", location: [29.61, 39.80], offset: "sw" },
  ],
] as const;

const bands = [
  { label: "Marmara çevresi", detail: "Yalova ve İzmit Marmara çevresinde. Bursa, denizin güneyinde. İznik, İznik Gölü’nün doğusundaki yerleşimdir." },
  { label: "Karadeniz ve iç kesim", detail: "Haritanın kuzeyindeki Zonguldak kıyıda. Bartın’ın şehir merkezi kıyının biraz gerisinde. Düzce ve Bolu daha güneyde iç kesimdedir." },
  { label: "Kuruluş çevresi", detail: "Bilecik, Söğüt ve Domaniç işaretlerini karşılaştır. Söğüt, Domaniç’in kuzeydoğusunda. Aynı haritada yer almak, yerlerin aynı tarihte ele geçirildiğini göstermez." },
] as const;

const latitude = 41;
const longitudeScale = Math.cos(latitude * Math.PI / 180);
const zoom = 3.3;
const project = ([lon, lat]: Location) => v((lon - 27.8) * zoom * longitudeScale, (lat - 39.55) * zoom);
const outlines = coastlines.map((line) => poly(line.map(project), { open: true, tone: "muted" }));
// İznik Gölü, OpenStreetMap relation 1319095, simplified from WGS84.
const lakeOutline: readonly Location[] = [[29.3359, 40.4599], [29.3431, 40.4321], [29.3613, 40.4152], [29.379, 40.4131], [29.4128, 40.4243], [29.4555, 40.3949], [29.57, 40.382], [29.6209, 40.3896], [29.6368, 40.3855], [29.661, 40.3963], [29.6759, 40.3929], [29.691, 40.3984], [29.7027, 40.4093], [29.7159, 40.4416], [29.7101, 40.4489], [29.682, 40.4463], [29.6316, 40.4917], [29.5576, 40.4784], [29.4079, 40.5039], [29.3896, 40.5018], [29.3703, 40.487], [29.3448, 40.4791], [29.3359, 40.4599]];
const lake = poly(lakeOutline.map(project), { tone: "b", thin: true });
const barStart = v(10.6, 0.7);
const barEnd = v(barStart[0] + (50 / 111.32) * zoom, barStart[1]);
const compassBase = v(12.6, 7.2);
const compassTip = v(12.6, 7.9);

export const bithyniaStudyMap: FigureDef = {
  caption: "Marmara, Karadeniz ve kuruluş çevresindeki seçili yerleri sırayla aç. Kıyı çizgisi Natural Earth, İznik Gölü © OpenStreetMap katılımcıları. Ölçek yaklaşık.",
  alt: "Kuzey yukarıda, Marmara solda ve Karadeniz üstte. Üç adım Marmara çevresini, Karadeniz ile iç kesimini ve Söğüt–Domaniç çevresini gösterir.",
  source: { label: "OGM Tarih 10 · Harita 2.2", url: bithyniaStudyMapSource },
  steps: bands.map(({ label }) => label),
  draw: (_, step) => {
    const els: El[] = [
      ...outlines, lake,
      seg(compassBase, compassTip), seg(compassTip, v(12.43, 7.64)), seg(compassTip, v(12.77, 7.64)),
      txt(v(12.6, 8.17), "K", "c", { small: true, bold: true }),
      txt(v(2.34, 4.24), "Marmara", "c", { small: true }),
      txt(v(6.7, 7.36), "Karadeniz", "c", { small: true }),
      seg(barStart, barEnd),
      seg(v(barStart[0], 0.62), v(barStart[0], 0.79)), seg(v(barEnd[0], 0.62), v(barEnd[0], 0.79)),
      txt(v((barStart[0] + barEnd[0]) / 2, 0.41), "≈ 50 km", "c", { small: true }),
      txt(v(0, 8.65), " ", "c"), txt(v(13.4, 0.0), " ", "c"),
    ];
    for (const { name, location, offset } of bithyniaSites[step]) {
      const site = project(location);
      els.push(circle(site, 0.12, { tone: "a", fill: "a" }), txt(site, name, offset, { small: true, bold: true }));
    }
    return { els, readout: [bands[step].detail] };
  },
};

export const bithyniaStudyExample: WorkedExample = {
  title: "Söğüt ve Domaniç’in haritadaki ilişkisini bul",
  prompt: "Bir öğrenci Söğüt’ü Domaniç’in güneybatısında gösteriyor. Kendi işaretini kuzey oku ve iki yer noktasıyla nasıl kontrol eder?",
  strategy: "Önce haritanın kuzeyini bul. Sonra iki yeri doğu-batı ve kuzey-güney bakımından ayrı karşılaştır.",
  steps: [
    { label: "Kuzey oku", explanation: "Haritada üst taraf kuzey, sağ taraf doğudur.", figureTitle: bithyniaStudyMapTitle },
    { label: "İki işaret", explanation: "Kuruluş çevresi adımında Söğüt, Domaniç’in sağına ve üstüne düşer.", figureTitle: bithyniaStudyMapTitle },
    { label: "Yönü söyle", explanation: "Yukarı ve sağ, kuzeydoğuyu gösterir. Söğüt, Domaniç’in kuzeydoğusundadır." },
  ],
  answer: "Söğüt, Domaniç’in kuzeydoğusundadır.",
  check: "İkinci yerden birinciye yürüdüğünü düşün. Önce yukarı, sonra sağa mı gidiyorsun?",
  pitfall: "Söğüt’ün Domaniç’e göre yönü ile Domaniç’in Söğüt’e göre yönünü karıştırmak.",
};

export const bithyniaStudySection: GuideSection & { summary: string; examples: readonly WorkedExample[] } = {
  title: bithyniaStudyMapTitle,
  figureTitle: bithyniaStudyMapTitle,
  paragraphs: [
    "Bitinya, kaynaklarda Batı Anadolu’nun kuzeybatısı için kullanılan tarihî bir bölge adıdır. Harita 2.2 bugünkü bazı yerleşimleri bu bölgeyi tanımak için bir arada gösterir. İzmit, Kocaeli’nin merkez ilçesidir. İznik, Bursa’ya bağlı bir ilçedir.",
    "Kuzeyi ve denizleri bulduktan sonra kıyı ve iç kesimdeki noktaları karşılaştır. Haritadaki adlar bugünkü konumları bulmaya yarar. Tarihî bölgenin sınırları ve bağlı olduğu yönetimler zamanla değişmiştir.",
  ],
  summary: "Bitinya’yı bulmak için Marmara, Karadeniz ve kuzey okunu oku. Yerlerin bugünkü konumu ile tarihî dönemdeki siyasi bağlılığı ayrı sor.",
  examples: [bithyniaStudyExample],
};
