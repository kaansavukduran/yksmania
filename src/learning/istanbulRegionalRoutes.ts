import type { GuideSection, WorkedExample } from "./guides/types";
import { circle, poly, seg, txt, v, vec, type FigureDef, type El } from "./sectionFigures/figureKit";
import { istanbulRegionalCoasts } from "./istanbulRegionalCoasts";

export const istanbulRegionalRoutesTitle = "İstanbul’dan üç kıtanın bağlantısına bak";
export const istanbulRegionalRoutesSource = "https://mufredat.meb.gov.tr/Dosyalar/TTKB/Lise/10/Tarih/c1-tarih_10.pdf#page=27";

type Coordinate = readonly [longitude: number, latitude: number];
const project = ([lon, lat]: Coordinate) => v((lon - 8) * 0.29, (lat - 27) * 0.33);
const coastOptions = { tone: "muted", thin: true, open: true } as const;
const coast = istanbulRegionalCoasts.map((coastline) => poly(coastline.map(project), coastOptions));
const istanbul = [28.97, 41.02] as const;

const seaRoute = [
  [33.5, 43.65], [30.25, 42.75], [29.26, 41.72], [29.14, 41.23], [29.05, 41.03],
  [28.82, 40.86], [28.1, 40.72], [27.15, 40.52], [26.59, 40.29], [26.29, 40.06],
  [25.55, 39.85], [24.62, 38.45], [24.63, 36.85], [23.75, 34.65], [22.2, 33.38],
] satisfies Coordinate[];

const stages = [
  {
    label: "Kıtalar",
    summary: "İstanbul Avrupa ile Asya kıtalarının iki yakasına yayılır. Afrika Akdeniz’in güneyindedir ve bu ağın başka bir kıyısına bağlanır.",
    marks: [
      { at: [22.4, 48.2], name: "Avrupa" },
      { at: [40.75, 35.2], name: "Asya" },
      { at: [20.4, 29.85], name: "Afrika" },
    ],
  },
  {
    label: "İki yaka",
    summary: "İstanbul Boğazı’nın batısında Avrupa, doğusunda Anadolu yakası vardır. Haritadaki nokta bir şehri gösterir, dönemin devlet sınırını göstermez.",
    marks: [{ at: [20.1, 45.7], name: "Avrupa" }, { at: [39.2, 39.4], name: "Asya" }],
  },
  {
    label: "Su yolu",
    summary: "Karadeniz’den İstanbul Boğazı ile Marmara’ya geçilir. Çanakkale Boğazı Marmara’yı Ege’ye açar. Ege’den Akdeniz’e ulaşılır.",
    marks: [
      { at: [37.2, 43.8], name: "Karadeniz" },
      { at: [21.25, 37.85], name: "Ege" },
      { at: [16.2, 35.15], name: "Akdeniz" },
    ],
  },
] as const;

export const istanbulRegionalRoutesFigure: FigureDef = {
  caption: "Üç adımda önce kıtaları ve İstanbul’u bul. Sonra Karadeniz’den Akdeniz’e giden su yolunu takip et. Kıyılar Natural Earth güncel coğrafya verisinden çizildi.",
  alt: "Harita penceresi Avrupa, Asya ve Kuzey Afrika kıyılarını gösterir. İstanbul, Avrupa ile Anadolu arasındaki dar geçidin iki yakasına yayılır. Son adımda Karadeniz, İstanbul Boğazı, Marmara, Çanakkale Boğazı, Ege ve Akdeniz sıralanır.",
  source: { label: "TTKB Tarih 10 · Harita 1", url: istanbulRegionalRoutesSource },
  steps: stages.map(({ label }) => label),
  draw: (_value, step) => {
    const stage = stages[step];
    const centre = project(istanbul);
    const markerLabel = project([33.7, 48.55]);
    const els: El[] = [
      ...coast,
      txt(v(0, 0), " ", "c"),
      txt(project([46, 51]), " ", "c"),
      circle(centre, 0.105, { tone: "a", fill: "a" }),
    ];
    if (step === 1) {
      els.push(seg(centre, markerLabel, { tone: "a", thin: true }));
      els.push(txt(project([33.7, 49.3]), "İstanbul", "c", { tone: "ink", large: true, bold: true }));
    } else if (step === 2) {
      els.push(poly(seaRoute.slice(0, -1).map(project), { tone: "b", bold: true, open: true }));
      els.push(vec(project(seaRoute[seaRoute.length - 2]), project(seaRoute[seaRoute.length - 1]), { tone: "b", bold: true }));
    }
    for (const mark of stage.marks)
      els.push(txt(project(mark.at), mark.name, "c", { tone: "ink", large: true, bold: true }));
    return { els, readout: [stage.summary, "Kıyı çizgileri günümüze aittir. Çizim seçili bağlantıları gösterir."] };
  },
};

const relatedExample: WorkedExample = {
  title: "İki su geçidini haritadan sırala",
  scopeNote: "TTKB harita etkinliğine bağlı özgün örnek",
  prompt: "Karadeniz’den çıkan bir geminin Ege’ye ulaşmak için geçeceği iki boğazı ve aradaki denizi sırala. İstanbul hangi boğazın iki yakasındadır?",
  strategy: "Karadeniz ucunda başla. Her dar su geçidinden sonra hangi denize ulaştığını söyle.",
  steps: [
    { label: "İlk dar geçidi bul", explanation: "Karadeniz’den güneye inen gemi İstanbul Boğazı’nı geçerek Marmara’ya ulaşır." },
    { label: "İkinci dar geçidi bul", explanation: "Marmara ile Ege, Çanakkale Boğazı üzerinden birbirine bağlanır.", figureTitle: istanbulRegionalRoutesTitle },
    { label: "Şehri ve denizi ayır", explanation: "İstanbul şehri ilk boğazın iki yakasındadır. İkinci boğaz Marmara’nın güneybatısındaki ayrı geçittir." },
  ],
  answer: "İstanbul Boğazı → Marmara → Çanakkale Boğazı. İstanbul ilk boğazın iki yakasındadır.",
  check: "Güneyden kuzeye ters yolculukta aynı iki geçidin sırasını ters çevir.",
  pitfall: "İstanbul ve Çanakkale boğazlarını aynı geçit saymak veya Marmara’yı aradan çıkarmak.",
};

export const istanbulRegionalRoutesSupplement = {
  title: istanbulRegionalRoutesTitle,
  figureTitle: istanbulRegionalRoutesTitle,
  appendSection: true as const,
  paragraphs: ["İstanbul Boğazı, şehrin Avrupa ve Asya yakaları arasından geçer. Karadeniz’i Marmara’ya bağlar. Çanakkale Boğazı üzerinden Ege ve oradan Akdeniz’e erişilir. Kuzey Afrika, Akdeniz ağının güney kıyısında yer alır. Bu konum, kara yolları ile deniz geçitlerini birlikte gözetme imkânı verir. Bir limanın erzak sağlayabilmesi, bir kalenin geçidi koruyabilmesi ve filonun hareket edebilmesi ayrıca değerlendirilir. Harita tek başına belirli bir tarihte hangi suların denetlendiğini göstermez."],
  summary: "İstanbul Boğazı Karadeniz ile Marmara’yı, Çanakkale Boğazı Marmara ile Ege’yi bağlar.",
  table: {
    headers: ["Geçit", "Bağladığı sular"],
    rows: [["İstanbul", "Karadeniz ve Marmara"], ["Çanakkale", "Marmara ve Ege"]],
    rowHeaders: true,
    layout: "table",
  } satisfies NonNullable<GuideSection["table"]>,
  examples: [relatedExample],
};
