import { glucoseObservationDiagram, glucoseStemDiagram } from "./carrierQuestionFigures";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const membraneConcentrationSource = "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/konu-pekistirme/tyt/biyoloji/files/basic-html/page90.html";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Table = Extract<SourceQuestionFigureSpec, { kind: "table" }>;
type Point = readonly [number, number];
type Experiment = {
  name: string;
  outside: number;
  inside: number;
  pathway: string;
  directlyUsesATP: boolean;
};

const oxygen: Experiment = { name: "O₂", outside: 8, inside: 2, pathway: "Zar, protein olmadan", directlyUsesATP: false };
const glucose: Experiment = { name: "Glikoz", outside: 6, inside: 2, pathway: "Glikoza uygun taşıyıcı", directlyUsesATP: false };
const sodium: Experiment = { name: "Na⁺", outside: 8, inside: 2, pathway: "Na⁺ pompası", directlyUsesATP: true };

function dataTable(molecule: Experiment): Table {
  return {
    kind: "table",
    title: `${molecule.name} için verilen koşullar`,
    alt: `Dışta ${molecule.outside}, içte ${molecule.inside} derişim birimi. Geçiş yolu ve doğrudan ATP kullanımı tabloda.`,
    headers: ["Verilen", "Değer"],
    rows: [
      ["Dış derişim", String(molecule.outside)], ["İç derişim", String(molecule.inside)],
      ["Geçiş yolu", molecule.pathway], ["Doğrudan ATP", molecule.directlyUsesATP ? "Var" : "Yok"],
    ],
  };
}

function hintTable(molecule: Experiment): Table {
  return {
    kind: "table",
    title: `${molecule.name} için yönü ve yolu ayrı düşün`,
    alt: "Önce iki tarafın derişimini, ardından gözlenen yönü ve geçiş yolunu karşılaştır.",
    headers: ["Kavram", "Nereye bakılır?"],
    rows: [["Derişim", "Aynı maddenin iki taraftaki değerleri"], ["Geçiş yolu", "Protein ve doğrudan ATP koşulu"]],
  };
}

function movement(
  molecule: Experiment, title: string, alt: string, outward = false, gate = "",
): Geometry {
  const midpoint = 156;
  const from = outward ? 230 : 83;
  const to = outward ? 83 : 230;
  const tail = to + (outward ? 12 : -12);
  const membrane = [midpoint - 5, midpoint + 5];
  return {
    kind: "geometry", title, alt, caption: null,
    viewBox: [0, 0, 312, 188],
    segments: [
      ...membrane.flatMap(x => gate
        ? [{ from: [x, 22] as Point, to: [x, 78] as Point }, { from: [x, 121] as Point, to: [x, 155] as Point }]
        : [{ from: [x, 22] as Point, to: [x, 155] as Point }]),
      { from: [from, 99], to: [to, 99], emphasis: true },
      { from: [tail, 90], to: [to, 99], emphasis: true },
      { from: [tail, 108], to: [to, 99], emphasis: true },
    ],
    circles: gate ? [{ center: [midpoint, 99], radius: 21 }] : undefined,
    labels: [
      { at: [76, 45], text: "Hücre dışı", anchor: "middle", size: 18 },
      { at: [236, 45], text: "Hücre içi", anchor: "middle", size: 18 },
      { at: [76, 74], text: String(molecule.outside), anchor: "middle", size: 20 },
      { at: [236, 74], text: String(molecule.inside), anchor: "middle", size: 20 },
      { at: [midpoint, 177], text: gate || "Zar", anchor: "middle", size: 18 },
    ],
  };
}

function resultTable(molecule: Experiment, conclusion: string, direction: string): Table {
  return {
    kind: "table",
    title: `${molecule.name} için gözlem ve yorum`,
    alt: `${direction}. ${conclusion}.`,
    headers: ["Kanıt", "Gözlem"],
    rows: [
      ["Net yön", direction], ["Yol", molecule.pathway],
      ["Doğrudan ATP", molecule.directlyUsesATP ? "Var" : "Yok"], ["Yorum", conclusion],
    ],
  };
}

export const oxygenQuestionFigures = {
  figure: dataTable(oxygen),
  hintFigure: hintTable(oxygen),
  stepFigures: [
    {
      kind: "table", title: "O₂ derişim farkı",
      alt: "Dış 8 eksi iç 2, 6 birim fark.",
      headers: ["Ölçüm", "Derişim birimi"],
      rows: [["Hücre dışı", "8"], ["Hücre içi", "2"], ["Dış − iç", "6"]],
    },
    movement(oxygen, "O₂ için ilk net hareket", "Net ok, dıştaki 8 birimden içteki 2 birime yönelir."),
    resultTable(oxygen, "Basit difüzyon", "Dıştan içe, çoktan aza"),
  ],
} satisfies { figure: Table; hintFigure: Table; stepFigures: readonly SourceQuestionFigureSpec[] };

const glucoseConclusion = resultTable(glucose, "Kolaylaştırılmış difüzyonla uyumlu", "Dıştan içe, çoktan aza");

export const glucoseQuestionFigures = {
  figure: {
    kind: "group",
    title: "Glikozun derişimi ve geçiş yolu",
    alt: "Aynı glikoz gözlemi bir zar çizimi ve verilenler tablosuyla gösteriliyor.",
    figures: [dataTable(glucose), glucoseStemDiagram],
  },
  hintFigure: hintTable(glucose),
  stepFigures: [
    glucoseObservationDiagram,
    movement(glucose, "Glikoz taşıyıcıdan geçiyor", "Glikoz taşıyıcı üzerinden dışarıdan içeri geçer. Doğrudan ATP tüketilmiyor.", false, "Taşıyıcı"),
    { ...glucoseConclusion, rows: [...glucoseConclusion.rows, ["Bu veride sınanmadı", "Başka bir gradyana eşlenme"]] },
  ],
} satisfies { figure: SourceQuestionFigureSpec; hintFigure: Table; stepFigures: readonly SourceQuestionFigureSpec[] };

export const sodiumQuestionFigures = {
  figure: dataTable(sodium),
  hintFigure: hintTable(sodium),
  stepFigures: [
    movement(sodium, "Na⁺ derişiminin gösterdiği yön", "Derişim farkının gösterdiği eğilim dıştaki 8 birimden içteki 2 birime doğrudur. Bu ok varsayımsal pasif yönü gösterir."),
    movement(sodium, "Na⁺ pompasında gözlenen yön", "Gözlenen hareket içteki 2 birimden dıştaki 8 birime, derişim yönünün tersine doğrudur.", true, "Pompa"),
    resultTable(sodium, "Aktif taşıma", "İçten dışa, azdan çoğa"),
  ],
} satisfies { figure: Table; hintFigure: Table; stepFigures: readonly SourceQuestionFigureSpec[] };
