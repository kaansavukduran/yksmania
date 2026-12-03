import { sarcomere017 } from "./forge017Biology";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const sarcomereBookletPage = "https://dokuman.osym.gov.tr/pdfdokuman/2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf#page=46";

export const sarcomereQuestionSnapshot = {
  id: "f017-bio-kas-doku-5",
  prompt: "Kayan filament modelinde sarkomer kısalırken hangisi sabit kalır?",
  options: [
    "Z çizgileri arasındaki mesafe",
    "Her koşulda H bölgesinin boyu",
    "Her koşulda I alanlarının toplamı",
    "Örtüşme miktarının kesin sıfır olması",
    "Aktin ve miyozinin kendi boyları; dolayısıyla A bandı",
  ],
  answer: 4,
  hint: "Kayan parçanın boyuyla parçalar arası konumu ayır.",
  explanation: "Filamentler birbirine göre kayar; kendi uzunlukları küçülmez. Z çizgileri yaklaşırken I ve H daralabilir, örtüşme artar. A kalın filament boyunu temsil ettiği için bu modelde değişmez.",
};

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Segment = NonNullable<Geometry["segments"]>[number];
type Label = NonNullable<Geometry["labels"]>[number];
const pxPerMicrometre = 115;
const center = 220;
const row = (length: number, y: number, comparison: boolean) => {
  const model = sarcomere017(length);
  const z1 = center - model.length * pxPerMicrometre / 2;
  const z2 = center + model.length * pxPerMicrometre / 2;
  const a1 = center - model.thick * pxPerMicrometre / 2;
  const a2 = center + model.thick * pxPerMicrometre / 2;
  const thin = model.thin * pxPerMicrometre;
  const els: Segment[] = [
    { from: [z1, y - 30], to: [z1, y + 31], emphasis: true },
    { from: [z2, y - 30], to: [z2, y + 31], emphasis: true },
    { from: [a1, y], to: [a2, y], emphasis: true },
    { from: [z1, y - 14], to: [z1 + thin, y - 14] },
    { from: [z2 - thin, y - 14], to: [z2, y - 14] },
    { from: [z1, y + 14], to: [z1 + thin, y + 14] },
    { from: [z2 - thin, y + 14], to: [z2, y + 14] },
  ];
  const labels: Label[] = [
    { at: [z1, y - 38], text: "Z", anchor: "middle" },
    { at: [z2, y - 38], text: "Z", anchor: "middle" },
  ];
  if (comparison) {
    els.push(
      { from: [a1, y + 43], to: [a2, y + 43], emphasis: true },
      { from: [a1, y + 35], to: [a1, y + 51], emphasis: true },
      { from: [a2, y + 35], to: [a2, y + 51], emphasis: true },
    );
    labels.push({ at: [center, y + 75], text: "A bandı", anchor: "middle" });
  }
  return { els, labels };
};

const relaxed = row(2.8, 109, false);
const open: Geometry = {
  kind: "geometry",
  title: "Bir sarkomerin filamentleri",
  alt: "İki Z çizgisi arasında, Z çizgilerinden merkeze doğru uzanan ince aktin çizgileri ve ortada kalın miyozin çizgisi bulunur.",
  caption: "İnce yatay çizgiler aktini, kalın orta çizgi miyozini gösterir.",
  viewBox: [0, 0, 440, 164],
  segments: relaxed.els,
  labels: relaxed.labels,
};

function comparison(title: string, alt: string, band: boolean): Geometry {
  const top = row(2.8, 106, band);
  const bottom = row(2.2, 302, band);
  return {
    kind: "geometry",
    title,
    alt,
    viewBox: [0, 0, 440, 401],
    segments: [...top.els, ...bottom.els],
    labels: [
      { at: [220, 30], text: "Başlangıç", anchor: "middle" },
      ...top.labels,
      { at: [220, 239], text: "Kasılma", anchor: "middle" },
      ...bottom.labels,
    ],
  };
}

export const sarcomereQuestionFigures = {
  figure: open,
  hintFigure: {
    ...open,
    title: "Her çizgiyi kendi uçlarından izle",
    alt: "İki Z sınırını, her ince çizginin iki ucunu ve ortadaki kalın çizginin uçlarını ayrı izle.",
    caption: "İki parçanın birbirine yaklaşması, parçaların kendi uzunluğunun değiştiğini gösterir mi?",
  },
  stepFigures: [
    comparison("Z sınırları iki durumda", "Kasılmada Z çizgileri birbirine yaklaşır. Aktin ve miyozin çizgileri ayrı ayrı aynı uzunlukta kalır.", false),
    {
      kind: "table",
      title: "I ve H alanlarının değişimi",
      alt: "Örtüşme arttığında yalnız ince filamentli I alanı ve yalnız kalın filamentli H alanı daralır.",
      headers: ["Alan", "İçeriği", "Kasılma"],
      rows: [
        ["I", "Yalnız ince filament", "Daralır"],
        ["H", "Yalnız kalın filament", "Daralır"],
      ],
    } satisfies SourceQuestionFigureSpec,
    comparison("A bandını aynı ölçekle karşılaştır", "A bandının çizgisi kalın filamentin iki ucuna hizalıdır ve iki durumda aynı genişliktedir. H ve I alanları daralır.", true),
    {
      kind: "table",
      title: "Kasılmada değişen ve sabit kalanlar",
      alt: "Z çizgileri yaklaşır. Aktin, miyozin ve A bandının uzunlukları aynı kalır.",
      headers: ["Ölçüm", "Kasılmada"],
      rows: [
        ["Z–Z arası", "Kısalır"],
        ["Aktin ve miyozin boyları", "Sabit"],
        ["A bandı", "Sabit"],
      ],
    } satisfies SourceQuestionFigureSpec,
  ],
};
