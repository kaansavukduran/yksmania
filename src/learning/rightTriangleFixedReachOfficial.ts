import type { PastExamReference } from "../domain/pastExams";
import type { ExamTeachingCase } from "./pastExamCases";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

function measuredPositions(cord: number, firstHeight: number, firstDiagonal: number, secondDiagonal: number) {
  const firstRise = firstHeight - cord;
  const commonReach = Math.sqrt(firstDiagonal ** 2 - firstRise ** 2);
  const secondRise = Math.sqrt(secondDiagonal ** 2 - commonReach ** 2);
  const secondHeight = cord + secondRise;
  return { cord, firstHeight, firstDiagonal, secondDiagonal, firstRise, commonReach, secondRise,
    secondHeight, increase: secondHeight - firstHeight };
}

const original = measuredPositions(46, 60, 50, 80);
const practice = measuredPositions(24, 33, 15, 20);
const { cord, firstHeight, firstDiagonal, secondDiagonal, firstRise, commonReach, secondRise, secondHeight, increase } = practice;

type GeometryFigure = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = NonNullable<GeometryFigure["segments"]>[number]["from"];

function positionDiagram(
  title: string,
  alt: string,
  position: "first" | "second",
  role: "given" | "hint" | "solution",
  model = practice,
): GeometryFigure {
  const { cord, firstHeight, firstDiagonal, secondDiagonal, firstRise, commonReach, secondRise, secondHeight } = model;
  const scale = 160 / secondHeight;
  const first = position === "first";
  const rise = first ? firstRise : secondRise;
  const diagonal = first ? firstDiagonal : secondDiagonal;
  const ground = 195;
  const mastX = 126;
  const cableX = mastX - scale * commonReach;
  const endY = ground - scale * rise;
  const topY = endY - scale * cord;
  const base: Point = [mastX, ground];
  const support: Point = [mastX, topY];
  const top: Point = [cableX, topY];
  const end: Point = [cableX, endY];
  const foot: Point = [cableX, ground];
  const showTriangle = role !== "given";
  return {
    kind: "geometry", title, alt, caption: null,
    viewBox: [0, 14, 206, 212],
    segments: [
      { from: [54, ground], to: [157, ground] },
      { from: base, to: support, emphasis: true },
      { from: support, to: top },
      { from: [mastX - 8, topY], to: [mastX - 8, topY + 8] },
      { from: [mastX - 8, topY + 8], to: [mastX, topY + 8] },
      { from: [mastX, ground - 8], to: [mastX + 8, ground - 8] },
      { from: [mastX + 8, ground - 8], to: [mastX + 8, ground] },
      { from: top, to: end, emphasis: true },
      { from: end, to: base, dashed: role === "given" },
      ...(showTriangle ? [
        { from: end, to: foot, dashed: true },
        { from: [cableX, ground - 10] as Point, to: [cableX + 10, ground - 10] as Point },
        { from: [cableX + 10, ground - 10] as Point, to: [cableX + 10, ground] as Point },
      ] : []),
    ],
    labels: [
      { at: [cableX - 31, (topY + endY) / 2], text: `${cord} cm` },
      { at: [166, (topY + ground) / 2], text: first ? `${firstHeight} cm` : "?", size: 15 },
      { at: [(cableX + mastX) / 2, (endY + ground) / 2 - 11], text: `${diagonal} cm` },
      ...(showTriangle ? [
        { at: [102, 216] as Point, text: role === "hint" ? "a" : `${commonReach} cm` },
        { at: [53, (endY + ground) / 2] as Point, text: role === "hint" ? "h" : `${rise} cm` },
      ] : []),
    ],
  };
}

export const fixedReach2024Reference: PastExamReference = {
  id: "2024-TYT-MAT-33",
  bookletId: "2024-tyt",
  test: "Temel Matematik",
  question: 33,
  page: 34,
  answerPage: 43,
  answer: "C",
  topicIds: ["topic-tyt-geo-dik-ucgen-031"],
  title: "İki konumda sabit kalan yatay açıklık",
  figures: [
    positionDiagram("Resmî kaynak ölçüleri · İlk konum", "Direk 60 cm, ip 46 cm ve ipin ucundan direğin tabanına eğik uzaklık 50 cm. Direk askı koluna ve yere dik.", "first", "given", original),
    positionDiagram("Resmî kaynak ölçüleri · İkinci konum", "Direğin boyu soruluyor. İp 46 cm, eğik uzaklık 80 cm. Yatay açıklık ilk konumla eşit. Direk askı koluna ve yere dik.", "second", "given", original),
  ],
  connection: "İlk dik üçgenden yatay açıklığı bul. Aynı açıklıkla ikinci dik üçgenin düşey kenarını hesapla.",
  solution: [
    "İlk direk 60 cm ve ip 46 cm olduğundan ilk düşey fark 14 cm’dir. Eğik uzaklık 50 cm, yatay açıklık 48 cm.",
    "İkinci eğik uzaklık 80 cm ve yatay açıklık yine 48 cm. İkinci düşey fark 64 cm.",
    "İp boyunu yeni düşey farka ekleyince direk 110 cm olur. Uzama 50 cm, resmî anahtar C.",
  ],
};

export const fixedReach2024TeachingCase: ExamTeachingCase = {
  prompt: `Bir ışık askısının ucundan ${cord} cm’lik düşey ip sarkıyor. İpin ucu ile dik direğin tabanı arasında eğik bir ölçüm yapılıyor. İlk durumda direk ${firstHeight} cm, eğik ölçüm ${firstDiagonal} cm. Direk yükselince eğik ölçüm ${secondDiagonal} cm oluyor. İpin boyu ve yatay askı kolu aynı kalıyor. Direk kaç santimetre uzadı?`,
  hint: {
    message: "İpin alt ucundan zemine dik in. İki durumda değişmeyen kenarı ara. İp, dik üçgenin üstünde kalır.",
    figure: positionDiagram("Değişmeyen yatay kenarı belirle", "İpin alt ucundan zemine bir dikme iniyor. Zemindeki parça a, dikmenin uzunluğu h. İp dik üçgenin üstünde.", "first", "hint"),
  },
  steps: [
    `İlk düşey fark ${firstHeight} − ${cord} = ${firstRise} cm. Pisagor’la yatay açıklık √(${firstDiagonal}² − ${firstRise}²) = ${commonReach} cm.`,
    `İkinci durumda yatay açıklık yine ${commonReach} cm. Yeni düşey fark √(${secondDiagonal}² − ${commonReach}²) = ${secondRise} cm.`,
    `Direğin yeni boyu ${secondRise} + ${cord} = ${secondHeight} cm. Eski boyu çıkar, ${secondHeight} − ${firstHeight} = ${increase} cm.`,
  ],
  answer: `Direk ${increase} cm uzadı.`,
  pitfall: "İpin boyunu ilk direğin yüksekliğinden çıkarıp yerden ip ucuna olan dik kenarı bul. Yeni direği hesaplarken ip boyunu yeni dik kenara ekle.",
  illustrations: {
    figures: [
      positionDiagram("İlk direk ve eğik ölçüm", `Direk ${firstHeight} cm, ip ${cord} cm. İpin ucundan direk tabanına eğik ölçüm ${firstDiagonal} cm.`, "first", "given"),
      positionDiagram("Yükselen direk ve ikinci ölçüm", `Direğin boyu bilinmiyor. İp ${cord} cm, eğik ölçüm ${secondDiagonal} cm. Yatay askı kolu aynı.`, "second", "given"),
    ],
    steps: [
      positionDiagram("İlk üçgende açıklığı hesapla", `Düşey fark ${firstRise} cm, eğik ölçüm ${firstDiagonal} cm. Zemindeki kenar ${commonReach} cm.`, "first", "solution"),
      positionDiagram("Sabit açıklıkla yeni düşey farkı bul", `Zemindeki kenar ${commonReach} cm, eğik ölçüm ${secondDiagonal} cm. Yeni düşey fark ${secondRise} cm.`, "second", "solution"),
      {
        kind: "math",
        title: "Yeni ve eski boyun farkı",
        alt: `Yeni boy ${secondHeight} santimetre. Eski boy ${firstHeight} santimetre çıkarılınca uzama ${increase} santimetredir.`,
        expression: { kind: "row", wrap: true, items: [
          { kind: "text", text: `${secondRise} + ${cord} = ${secondHeight} cm` },
          { kind: "text", text: `${secondHeight} − ${firstHeight} = ${increase} cm` },
        ] },
      },
    ],
  },
};
