import { txt as localized, type Question } from "../domain/model";
import { circle, seg, txt, v, type FigureDef } from "./sectionFigures/figureKit";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";
import type { WorkedExample } from "./guides/types";

type Coordinate = readonly [number, number];
type MapFigure = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;

// Contemporary coastline subset clipped from the repository's Natural Earth
// 1:50m public-domain land data. It does not encode medieval borders.
const coastlines: readonly (readonly Coordinate[])[] = [
  [
    [26.158, 39.7], [26.15, 39.87], [26.18, 39.99], [26.31, 40.02],
    [26.48, 40.2], [26.74, 40.4], [27.01, 40.4], [27.12, 40.45],
    [27.28, 40.46], [27.33, 40.38], [27.48, 40.32], [27.73, 40.33],
    [27.85, 40.38], [27.73, 40.48], [27.77, 40.51], [27.87, 40.51],
    [27.99, 40.49], [27.93, 40.38], [27.96, 40.37], [28.29, 40.4],
    [28.63, 40.38], [29.01, 40.39], [29.05, 40.42], [28.79, 40.53],
    [28.96, 40.63], [29.85, 40.74], [29.85, 40.76], [29.36, 40.81],
    [29.12, 40.94], [29.05, 41.01], [29.09, 41.18], [29.15, 41.22],
    [29.32, 41.23], [29.92, 41.15], [30.35, 41.2], [30.81, 41.08], [30.85, 41.083],
  ],
  [
    [28.324, 41.48], [28.34, 41.47], [29.06, 41.23], [28.96, 41.01],
    [28.78, 40.97], [28.17, 41.08], [27.92, 40.99], [27.75, 41.01],
    [27.5, 40.97], [27.43, 40.84], [27.26, 40.69], [26.77, 40.5],
    [26.33, 40.12], [26.2, 40.07], [26.26, 40.2], [26.25, 40.31],
    [26.45, 40.44], [26.72, 40.54], [26.79, 40.63], [26.11, 40.61],
    [26.01, 40.77], [25.86, 40.84], [25.8, 40.848],
  ],
  [[25.97, 40.14], [25.8, 40.118]],
  [[25.8, 40.213], [25.92, 40.24], [25.98, 40.18], [25.97, 40.14]],
];

function project([longitude, latitude]: Coordinate): Coordinate {
  return [28 + 85.5 * (longitude - 25.8), 37 + 112 * (41.48 - latitude)];
}

const shoreline = coastlines.flatMap((line) =>
  line.slice(1).map((point, i) => ({ from: project(line[i]), to: project(point) })),
);

export const ottomanMapSites = [
  { name: "Bursa", year: 1326, side: "Anadolu", coordinate: [29.06, 40.20], offset: [-8, 45] },
  { name: "İznik", year: 1331, side: "Anadolu", coordinate: [29.72, 40.43], offset: [44, 55] },
  { name: "İzmit", year: 1337, side: "Anadolu", coordinate: [29.94, 40.77], offset: [37, 28] },
  { name: "Çimpe", year: 1353, side: "Rumeli", coordinate: [26.84, 40.58], offset: [-7, -35] },
] as const;

const straitLeader = { from: project([26.47, 40.27]), to: [86, 244] as Coordinate, dashed: true };
const straitShore = new Set([project([26.48, 40.2])[0], project([26.77, 40.5])[0]]);
const compass = [
  { from: [440, 77], to: [440, 49] },
  { from: [432, 57], to: [440, 49] },
  { from: [440, 49], to: [448, 57] },
] satisfies { from: Coordinate; to: Coordinate }[];

type MapFocus = "given" | "hint" | "cities" | "fort";
function makeMap(title: string, alt: string, focus: MapFocus): MapFigure {
  const visibleSites = ottomanMapSites.filter(({ side }) => focus !== "cities" || side === "Anadolu");
  return {
    kind: "geometry", title, alt, viewBox: [0, 8, 486, 305],
    caption: "İşaretler seçili olayların yaklaşık yerlerini gösterir. Kıyı çizgisi günümüz harita verisinden alınmıştır.",
    segments: [
      ...shoreline.map((line) => ({ ...line, emphasis: focus === "hint" && straitShore.has(line.from[0]) })),
      ...compass.map((line) => ({ ...line, emphasis: focus === "hint" })),
      straitLeader,
    ],
    points: visibleSites.map(({ coordinate, side }) => ({
      at: project(coordinate),
      emphasis: (focus === "cities" && side === "Anadolu") || (focus === "fort" && side === "Rumeli"),
    })),
    labels: [
      { at: [440, 39], text: "K", size: 22, anchor: "middle" },
      { at: [128, 73], text: "Rumeli", size: 23, anchor: "middle" },
      { at: [225, 276], text: "Anadolu", size: 23, anchor: "middle" },
      { at: [234, 112], text: "Marmara", size: 22, anchor: "middle" },
      { at: [88, 269], text: "Çanakkale", size: 22, anchor: "middle" },
      { at: [88, 293], text: "Boğazı", size: 22, anchor: "middle" },
      ...visibleSites.map(({ name, year, coordinate, offset }) => {
        const [x, y] = project(coordinate);
        return { at: [x + offset[0], y + offset[1]] as Coordinate, text: `${name} ${year}`, size: 21, anchor: "middle" as const };
      }),
    ],
  };
}

const mapGiven = "Kuzey üstte. Bursa 1326, İznik 1331 ve İzmit 1337 işaretleri Marmara’nın güneyindeki ve doğusundaki kara parçasında. Çimpe 1353, Çanakkale Boğazı’nın kuzeybatı kıyısında. Haritada Anadolu ve Rumeli adları yazılı.";
export const ottomanStraitMapQuestion = {
  id: "osmanli-kurulus-harita-sehirden-use",
  prompt: localized("Haritadaki ilk üç işaret Orhan Bey dönemindeki şehir fetihlerini, son işaret Çimpe’de bir üs edinilmesini gösteriyor. Son kayıt, ilk üçüne hangi yeni mekânsal bilgiyi ekler?"),
  options: [
    "Marmara Denizi’nin bütün kıyıları aynı tarihte alındı.",
    "Haritada Anadolu dışındaki bir kıyıda da bir Osmanlı üssü görülür.",
    "Üç şehir de Çanakkale Boğazı’nın Rumeli kıyısına kurulmuştu.",
    "Çimpe, İzmit’in doğusundaki ilerleyişin devamında yer alır.",
    "Haritadaki tarihler bütün Rumeli’nin 1353’te alındığını gösterir.",
  ].map(localized),
  answer: 1,
  hint: localized("Önce kuzey okunu, sonra Çanakkale Boğazı’nın iki yakasını bul. Her işaretin hangi kara parçasında kaldığını ayrı ayrı oku."),
  explanation: localized("Bursa, İznik ve İzmit Anadolu’dadır. Çimpe’nin işareti Çanakkale Boğazı’nın Rumeli yakasında bir üs edinildiğini gösterir. Harita yalnız seçili yerleri verir."),
  guidance: {
    knowledge: ["Yer işareti tek bir konum gösterir. Bir bölgenin tamamının kime ait olduğunu belirlemek için sınır veya başka kaynak gerekir."],
    strategy: "Önce üç şehir işaretini tek bölge adı altında topla. Sonra yeni işaretin boğaza göre konumuna bak.",
    steps: [
      "Bursa, İznik ve İzmit üç farklı yılda alınmıştır. Haritada üçünün de Anadolu tarafına düştüğünü izle.",
      "Çimpe, boğazın Rumeli yakasındadır. Bir üssün konumu, bütün bölgenin denetimini göstermez.",
    ],
    optionReasons: [
      "Üç yıl birbirinden farklı. Haritada bütün kıyıların hâkimiyeti verilmemiş.",
      "Çimpe işareti önceki üç şehrin bulunduğu Anadolu kara parçasının dışında, Rumeli yakasında.",
      "Şehir işaretleri Anadolu tarafına düşer.",
      "Kuzey üstteyken Çimpe, İzmit’in batısında ve boğazın karşı yakasındadır.",
      "Tek üs yerinden tüm Rumeli’nin yönetimi çıkarılamaz.",
    ],
    commonError: "Nokta işaretini bütün bölgeyi gösteren bir egemenlik alanı gibi okumak.",
    check: "Üç eski noktanın yanında Anadolu, son noktanın bulunduğu kara parçasında Rumeli yazıyor.",
  },
  skill: "Tarih haritasında kıyı, olay tarihi ve kanıtın kapsamını ayırma",
} satisfies Question;

export const ottomanStraitMapFigures = {
  figure: makeMap("Marmara çevresinde dört olay", mapGiven, "given"),
  hintFigure: makeMap("Kuzey oku ve iki kıyı", `${mapGiven} Kuzey oku ve Çanakkale Boğazı’nın iki kıyısı belirgin çizilmiştir.`, "hint"),
  stepFigures: [
    makeMap("Anadolu’daki üç şehir", "Bursa 1326, İznik 1331 ve İzmit 1337 Anadolu’da vurgulanmıştır.", "cities"),
    makeMap("Çimpe’nin boğazın Rumeli yakasındaki yeri", "Çimpe 1353, Çanakkale Boğazı’nın kuzeybatı kıyısında vurgulanmıştır. Tek üs noktası gösterilir.", "fort"),
  ],
} satisfies { figure: MapFigure; hintFigure: MapFigure; stepFigures: readonly MapFigure[] };

export const ottomanStraitSectionTitle = "Şehir fetihlerinden boğazın karşı yakasına";
const modelPoint = ([x, y]: Coordinate) => v(x / 38, (310 - y) / 38);
const mapPhases = [
  {
    label: "Anadolu’da şehirler",
    view: ottomanStraitMapFigures.stepFigures[0],
    detail: "Bursa, İznik ve İzmit’in tarihlerini birlikte oku. Üçü de boğazın Anadolu tarafındaki kara parçasında.",
  },
  {
    label: "Rumeli’de üs",
    view: ottomanStraitMapFigures.stepFigures[1],
    detail: "Çimpe’yi Gelibolu Yarımadası’nda bul. Bu üs, Rumeli’de hareket alanı sağladı. Bir işaret tek bir konumu gösterir.",
  },
];

export const ottomanStraitSectionFigure: FigureDef = {
  caption: "Şehir fetihleriyle boğazın karşı yakasında üs edinmeyi iki adımda karşılaştır. Kıyı çizgisi Natural Earth’ten, yer işaretleri yaklaşık.",
  alt: mapGiven,
  steps: mapPhases.map(({ label }) => label),
  draw: (_values, step) => {
    const { view, detail } = mapPhases[step];
    return {
      els: [
        ...(view.segments ?? []).map(({ from, to, dashed }) =>
          seg(modelPoint(from), modelPoint(to), { tone: dashed ? "a" : "ink", thin: true, dash: dashed })),
        ...(view.points ?? []).map(({ at, emphasis }) =>
          circle(modelPoint(at), 0.12, { tone: emphasis ? "a" : "ink", fill: emphasis ? "a" : "ink" })),
        ...(view.labels ?? []).map(({ at, text, anchor }) => txt(modelPoint(at), text, anchor === "middle" ? "c" : "e", { small: true })),
      ],
      readout: [detail],
    };
  },
};


export const ottomanStraitWorkedExample: WorkedExample = {
  title: "1340’a kadar hangi işaretler kalır?",
  prompt: "Bir sergi için yalnız 1340’a kadar gerçekleşen olayları gösterecek bir Marmara haritası hazırlanıyor. Dört işaretten hangileri kalmalı? Çimpe’nin yerini de göstermek için zaman aralığını en az hangi yıla uzatmak gerekir?",
  strategy: "Önce olayların yıllarını üst sınırla karşılaştır. Sonra haritada kalan konumlara bak.",
  steps: [
    { label: "1340 ile karşılaştır", expression: "1326, 1331, 1337 ≤ 1340 < 1353", explanation: "Bursa, İznik ve İzmit zaman aralığında. Çimpe henüz yok." },
    { label: "Bir sonraki kıyıya bak", expression: "1353 → Çimpe", explanation: "1353 de kapsandığında Çimpe, Rumeli yakasında yeni bir üs olarak görünür.", figureTitle: ottomanStraitSectionTitle },
  ],
  answer: "1340’a kadar yalnız Bursa, İznik ve İzmit. Çimpe’yi eklemek için 1353 de kapsanmalı.",
  check: "Harita iki adımda tarih sınırının değişince hangi noktayı eklediğini gösteriyor.",
  pitfall: "Bir yerin haritada görünmemesini, o yerleşimin o tarihte hiç var olmaması olarak yorumlamak.",
};
