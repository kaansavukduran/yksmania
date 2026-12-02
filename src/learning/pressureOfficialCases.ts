import type { PastExamReference } from "../domain/pastExams";
import type { ExamTeachingCase } from "./pastExamCases";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;

export const cartPressureReference: PastExamReference = {
  id: "2021-TYT-FEN-3",
  bookletId: "2021-tyt",
  test: "Fen Bilimleri",
  question: 3,
  page: 38,
  answerPage: 45,
  answer: "D",
  topicIds: ["detail-125"],
  title: "Yüklü römorkta temas alanı",
  connection: "Yükü, zemine temas eden alanı ve araçların geçiş sırasını dört ayrı şemada karşılaştır.",
  solution: [
    "I. öneride aynı yük daha geniş temas alanına dağıtılır, basınç azalır.",
    "II. öneride her seferde taşınan yük azalır, aynı temas alanında basınç düşer. Aracın kendi ağırlığı da zemine etki eder.",
    "III. öneride römorklar sırayla geçer. Bu değişiklik bir römorkun kendi ağırlığını veya tekerlek temas alanını değiştirmez. I ve II, resmî cevap D.",
  ],
};

const emptyWeight = 300;
const fullCargo = 900;
const regularArea = 300;
const croppedCargo = fullCargo / 2;
const wheelCases = [
  { title: "Başlangıç", cargo: fullCargo, area: regularArea, note: "İki araç birlikte" },
  { title: "I. Daha geniş temas", cargo: fullCargo, area: 450, note: "Yedek tekerlek takılı" },
  { title: "II. Daha az yük", cargo: croppedCargo, area: regularArea, note: "Yük iki seferde" },
  { title: "III. Ayrı geçiş", cargo: fullCargo, area: regularArea, note: "Araçlar sırayla" },
];

export function teachingCartPressure(cargo: number, areaInSquareCentimetres: number) {
  return (emptyWeight + cargo) / (areaInSquareCentimetres * 0.0001);
}

function cartFigure({ title, cargo, area, note }: (typeof wheelCases)[number]): Geometry {
  const tyreCount = area === regularArea ? 2 : 3;
  const wheelCenters = tyreCount === 2 ? [77, 153] : [63, 119, 175];
  const crateTop = cargo === fullCargo ? 37 : 49;
  return {
    kind: "geometry",
    title,
    caption: "Şema bir aracın üzerindeki yükü gösterir.",
    alt: `${note}. Boş araç 300 N. Üzerinde ${cargo} N yük var. Tekerleklerin toplam temas alanı ${area} santimetrekare.`,
    viewBox: [0, 0, 238, 133],
    circles: wheelCenters.map((x) => ({ center: [x, 88], radius: 10 })),
    segments: [
      { from: [24, 98], to: [214, 98] },
      { from: [43, 78], to: [196, 78] },
      { from: [61, 78], to: [61, crateTop], emphasis: true },
      { from: [61, crateTop], to: [176, crateTop], emphasis: true },
      { from: [176, crateTop], to: [176, 78], emphasis: true },
    ],
    labels: [
      { at: [119, 21], text: note, anchor: "middle" },
      { at: [119, 68], text: `Yük ${cargo} N`, anchor: "middle" },
      { at: [119, 120], text: `Temas ${area} cm²`, anchor: "middle" },
    ],
  };
}

const pressureChoices: SourceQuestionFigureSpec = {
  kind: "table",
  title: "Dört düzenin basıncı",
  alt: "Başlangıca göre geniş temas ve az yük basıncı azaltır. Sırayla geçiş basıncı değiştirmez.",
  headers: ["Düzen", "Yere aktarılan yük", "Temas", "Basınç"],
  rows: wheelCases.map(({ title, cargo, area }) => [
    title,
    `${emptyWeight + cargo} N`,
    `${area} cm²`,
    `${(teachingCartPressure(cargo, area) / 1000).toLocaleString("tr-TR", { maximumFractionDigits: 2 })} kPa`,
  ]),
};

export const cartPressureTeachingCase: ExamTeachingCase = {
  prompt: "İki aynı araç yumuşak zeminden geçecek. Çizimlerin her biri bir aracı gösteriyor. Boş araç 300 N. Yük ve tekerleklerin toplam temas alanı her çizimde yazıyor. I, II ve III’ten hangileri aracın zemine uyguladığı basıncı başlangıca göre azaltır?",
  steps: [
    "Başlangıçta araç ve yük birlikte 300 + 900 = 1200 N. Yatay denge var. Toplam temas alanı 300 cm² = 0,03 m². Başlangıç basıncı 40 kPa.",
    "I’de ağırlık 1200 N kalır ve alan 0,045 m² olur. Basınç yaklaşık 26,67 kPa. II’de araca yalnız 450 N yük biner. Toplam 750 N ve basınç 25 kPa.",
    "III’te her aracın 1200 N ağırlığı ve 0,03 m² temas alanı değişmez. Her biri sırayla geçse de kendi basıncı 40 kPa.",
  ],
  hint: {
    message: "Her düzeni tek araç için düşün. Basınç kesrinin üstüne ve altına hangi ölçünün gireceğini ayrı bul.",
    figure: {
      kind: "math",
      title: "Yük ve temas alanı",
      alt: "Basınç, aracın zemine uyguladığı dik kuvvetin toplam temas alanına bölümüdür.",
      expression: { kind: "text", text: "P = F⊥ / A" },
    },
  },
  answer: "I ve II basıncı azaltır.",
  pitfall: "Araç sayısıyla tek aracın zemine temas eden alanını karıştırma. Yük yarıya inse bile boş aracın ağırlığı değişmediği için toplam kuvvet yarıya inmez.",
  illustrations: {
    figures: wheelCases.map(cartFigure),
    steps: [
      { kind: "math", title: "Başlangıç basıncı", alt: "Bin iki yüz newton bölü sıfır virgül sıfır üç metrekare, kırk kilopascal.", expression: { kind: "text", text: "1200 N / 0,03 m² = 40 kPa" } },
      pressureChoices,
      cartFigure(wheelCases[3]),
    ],
  },
};

export const pipePressureReference: PastExamReference = {
  id: "2022-TYT-FEN-3",
  bookletId: "2022-tyt",
  test: "Fen Bilimleri",
  question: 3,
  page: 38,
  answerPage: 45,
  answer: "E",
  topicIds: ["detail-125"],
  title: "Geniş ve dar kesitte su jeti",
  connection: "Aynı yatay borunun geniş ve dar kesitlerinde akış süratini ve suyun yükselmesini birlikte karşılaştır.",
  solution: [
    "Sabit hacim debisinde geniş K kesitinden geçen su, dar L kesitindeki sudan daha yavaştır.",
    "Sürtünme ve yükseklik farkı ihmal edildiğinde, K’deki statik basınç L’den daha büyüktür.",
    "Özdeş çıkışlardan aynı atmosfere fışkıran su K’de daha yüksek çıkar. hK > hL ve vK < vL, resmî cevap E.",
  ],
};

export function teachingPipePressure(wideSpeed: number) {
  const narrowSpeed = 2 * wideSpeed;
  const pressureDifference = 500 * (narrowSpeed ** 2 - wideSpeed ** 2);
  return { narrowSpeed, pressureDifference, jetDifference: pressureDifference / 10000 };
}

function pipeFigure(hole: "K" | "L"): Geometry {
  const x = hole === "K" ? 76 : 190;
  const opening = hole === "K" ? 61 : 75;
  return {
    kind: "geometry",
    title: `${hole} kesitinde küçük çıkış`,
    caption: "İki çıkış aynı yükseklikte. Çizimden jet yüksekliği okunmaz.",
    alt: `Yatay su borusunda geniş K ve dar L kesiti. Yalnız ${hole} noktasında küçük çıkış açık. Çıkışın üstündeki kesikli çizgi ölçülecek düşey yüksekliği gösterir.`,
    viewBox: [0, 0, 264, 133],
    segments: [
      { from: [21, 61], to: [113, 61] },
      { from: [113, 61], to: [147, 75] },
      { from: [147, 75], to: [242, 75] },
      { from: [21, 123], to: [113, 123] },
      { from: [113, 123], to: [147, 109] },
      { from: [147, 109], to: [242, 109] },
      { from: [x, opening], to: [x, 44], emphasis: true },
      { from: [x, 44], to: [x, 18], dashed: true, emphasis: true },
    ],
    labels: [
      { at: [76, 98], text: "K · 4 cm²", anchor: "middle" },
      { at: [190, 98], text: "L · 2 cm²", anchor: "middle" },
      { at: [x + 10, 35], text: `h${hole} ?`, anchor: "start" },
    ],
  };
}

const jetChoices: SourceQuestionFigureSpec = {
  kind: "table",
  title: "Sürat ve yükselme adayları",
  alt: "Beş olası cevap. Her satır L kesitindeki yatay sürati ve daha yüksek jetin hangi çıkışta olacağını eşleştirir.",
  headers: ["Satır", "L sürati", "Daha yüksek jet"],
  rows: [
    ["I", "2 m/s", "K"],
    ["II", "4 m/s", "Aynı"],
    ["III", "4 m/s", "K"],
    ["IV", "4 m/s", "L"],
    ["V", "1 m/s", "K"],
  ],
};

const pipe = teachingPipePressure(2);
export const pipePressureTeachingCase: ExamTeachingCase = {
  prompt: "Yatay boruda suyun K ve L kesit alanları 4 cm² ve 2 cm². K kesitindeki sürat 2 m/s. Ayrı denemelerde özdeş küçük çıkışlar aynı yükseklikten atmosfere açılıyor. Akış yaklaşık kayıpsız, küçük çıkışın ana debiye etkisi ihmal ediliyor. Su 1000 kg/m³, g = 10 m/s². Tabloda L sürati ile daha yüksek jetin doğru eşleşmesini seç. Sonra iki jetin yükseklik farkını bul.",
  steps: [
    "Sabit debi için K kesit alanı ile K süratinin çarpımı, L’deki çarpıma eşit. Alan yarıya indiği için L sürati iki katına çıkar.",
    "Düşey yükseklik değişmiyor. Bernoulli bağıntısında dar kesitteki daha büyük akış enerjisi daha küçük statik basınçla denkleşir. K’nin basıncı 6000 Pa daha büyük.",
    "Çıkışlar aynı havaya açık. İdeal modelde statik basınç farkı su sütunu yüksekliği farkını verir. K’de su 6000 / (1000 × 10) = 0,6 m daha yükseğe çıkar.",
  ],
  hint: {
    message: "Önce suyun bir saniyede iki kesitten de aynı hacimde geçtiğini kullan. Jetin yüksekliği hesabına sonra geç.",
    figure: {
      kind: "math",
      title: "Eşit debi",
      alt: "K kesit alanı ile K sürati çarpımı, L kesit alanı ile L sürati çarpımına eşit.",
      expression: { kind: "text", text: "AK × vK = AL × vL" },
    },
  },
  answer: "Satır III. L’de sürat 4 m/s ve K’de su 0,6 m daha yükseğe çıkar.",
  pitfall: "Boru içindeki yatay akış süratiyle çıkıştaki su jetinin yüksekliğini aynı bölgede doğrudan orantılı sayma. Burada jet yüksekliğini statik basınç belirler.",
  illustrations: {
    figures: [pipeFigure("K"), pipeFigure("L"), jetChoices],
    steps: [
      { kind: "math", title: "Süreklilik", alt: "Dört çarpı iki, iki çarpı dört ile aynı debiyi verir.", expression: { kind: "text", text: `4 × 2 = 2 × ${pipe.narrowSpeed}` } },
      { kind: "math", title: "İki kesitin basınç farkı", alt: "K basıncı eksi L basıncı, altı bin pascal.", expression: { kind: "text", text: `PK − PL = ½ × 1000 × (4² − 2²) = ${pipe.pressureDifference} Pa` } },
      { kind: "math", title: "Jetlerin farkı", alt: "K’deki jet L’dekinden sıfır virgül altı metre daha yüksek.", expression: { kind: "text", text: `hK − hL = 6000 / (1000 × 10) = ${pipe.jetDifference.toLocaleString("tr-TR")} m` } },
    ],
  },
};
