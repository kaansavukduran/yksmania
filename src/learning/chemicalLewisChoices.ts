import { txt, type Question } from "../domain/model";
import type { PastExamReference } from "../domain/pastExams";
import type { ExamTeachingCase } from "./pastExamCases";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

export const lewisChoiceRows = [
  { option: "A", symbol: "K", valence: 1, charge: 0, shown: 2 },
  { option: "B", symbol: "Ca", valence: 2, charge: 2, shown: 2 },
  { option: "C", symbol: "Cl", valence: 7, charge: -1, shown: 8 },
  { option: "D", symbol: "Al", valence: 3, charge: 0, shown: 8 },
  { option: "E", symbol: "N", valence: 5, charge: -3, shown: 7 },
] as const;

const chargeLabels: Readonly<Record<number, string>> = { 2: "²⁺", 0: "", [-1]: "⁻", [-3]: "³⁻" };
const markCharge = (charge: number) => chargeLabels[charge];
const speciesLabel = ({ symbol, charge }: { symbol: string; charge: number }) => symbol + markCharge(charge);
const expectedDots = ({ valence, charge }: { valence: number; charge: number }) => valence - charge;

const dotPlaces = [
  [122, 47], [185, 104], [122, 149], [59, 104],
  [139, 47], [185, 121], [139, 149], [59, 121],
] as const;
const brackets = [
  { from: [46, 31], to: [33, 31] }, { from: [33, 31], to: [33, 168] }, { from: [33, 168], to: [46, 168] },
  { from: [194, 31], to: [207, 31] }, { from: [207, 31], to: [207, 168] }, { from: [207, 168], to: [194, 168] },
] as const;

function drawnSymbol(row: (typeof lewisChoiceRows)[number]): SourceQuestionFigureSpec {
  const { option, symbol, charge, shown } = row;
  return {
    kind: "geometry", title: `${option} · ${speciesLabel(row)} çizimi`,
    alt: `${speciesLabel(row)} için çizimde ${shown} nokta var. ${charge ? "Sembol köşeli ayraç içinde ve iyon yükü sağ üstte." : "Yüksüz atom sembolü."}`,
    caption: null, viewBox: [0, 0, 250, 191],
    segments: charge ? brackets : [],
    labels: [{ at: [128, 126], text: symbol }, ...(charge ? [{ at: [227, 69] as const, text: markCharge(charge) }] : [])],
    points: dotPlaces.slice(0, shown).map((at) => ({ at, emphasis: true })),
  };
}

export const lewisOptions = lewisChoiceRows.map(drawnSymbol);
export const lewisDotComparison: SourceQuestionFigureSpec = {
  kind: "table", title: "Beklenen ve çizilen noktaları karşılaştır",
  alt: "A, B, D ve E’de çizilen sayı bütçeden farklı. C’de sekiz bekleniyor ve sekiz çizilmiş.",
  headers: ["Tür", "Beklenen nokta", "Çizilen nokta"],
  rows: lewisChoiceRows.map((row) => [speciesLabel(row), String(expectedDots(row)), String(row.shown)]),
};

const lewisHelp: SourceQuestionFigureSpec = {
  kind: "math", title: "Yükü işaretiyle uygula",
  alt: "Lewis noktası sayısı, nötr değerlik elektron sayısı eksi işaretli iyon yüküdür. Pozitif yük elektron kaybını gösterir.",
  expression: { kind: "text", text: "Nokta = nötr değerlik elektronu − işaretli yük" },
};

export const lewisChoiceQuestion = {
  id: "chemical-species-source-lewis-dot-choices",
  prompt: txt("K, Ca, Cl, Al ve N sırasıyla 1, 2, 17, 13 ve 15. gruptadır. Her şıkta türün çizilmiş Lewis sembolü var. Hangi çizimde bu tür için doğru sayıda Lewis noktası gösterilmiş?"),
  options: lewisChoiceRows.map((row) => txt(speciesLabel(row))),
  answer: 2,
  hint: txt("Bir türün önce nötr değerlik elektronlarını bul. Elektron kaybında çıkar, elektron alımında ekle. Beklenen sayıyı şıktaki çizimle karşılaştır."),
  explanation: txt("Cl nötrken yedi değerlik elektronu taşır. Cl⁻ bir elektron aldığı için sekiz nokta ve eksi yüküyle çizilir. C’de ikisi de doğru. K için 1, Ca²⁺ için 0, Al için 3, N³⁻ için 8 nokta gerekir. Diğer çizimlerde bu sayılar yok."),
  skill: "Çizilmiş Lewis sembolü ile değerlik bütçesini karşılaştırma",
  guidance: {
    knowledge: ["Okul düzeyindeki ana grup Lewis sembolü bütün elektronları göstermez. Türün nötr değerlik elektronundan verilenleri çıkar, alınanları ekle."],
    strategy: "Grup bilgisinden beklenen sayıyı yaz, sonra görünen nokta sayısını gerçekten say.",
    steps: ["K 1, Ca 2, Cl 7, Al 3 ve N 5 değerlik elektronuyla başlar. Nötr türlerde bu sayılar değişmez.", "Ca²⁺ 2 elektron verdiği için 0, Cl⁻ bir elektron alıp 8, N³⁻ üç elektron alıp 8 Lewis noktası taşır.", "Sayıları seçeneklerdeki çizimlerle karşılaştır. Yalnız Cl⁻ sekiz noktayla ve uygun yükle çizilmiş. Doğru C."],
    optionReasons: [
      "Nötr K için tek nokta gerekir. Çizimde iki nokta var.",
      "Ca²⁺ iki dış elektronu vermiş. Çizimde bulunan iki nokta kalmamalı.",
      "Cl⁻ bir elektron alır. Sekiz nokta, ayraç ve eksi yük birlikte doğru.",
      "Nötr Al üç değerlik elektronu getirir. Çizimde sekiz nokta var.",
      "N³⁻ 5 + 3 = 8 nokta gerektirir. Çizimde yedi nokta var.",
    ],
    commonError: "Yük doğru diye nokta sayısının da doğru olduğunu varsayma. Noktaları tek tek say.",
    check: "Beklenen dizi 1, 0, 8, 3, 8. Çizilen dizi 2, 2, 8, 8, 7. Yalnız üçüncü sıra eşit.",
  },
} satisfies Question;

const lewisFoundations: SourceQuestionFigureSpec = {
  kind: "table", title: "Nötr türden başla", alt: "Nötr K, Ca, Cl, Al ve N sırasıyla bir, iki, yedi, üç ve beş değerlik elektronu getirir.",
  headers: ["Nötr atom", "Değerlik elektronu"], rows: lewisChoiceRows.map(({ symbol, valence }) => [symbol, String(valence)]),
};

const chargeBudgetFigure: SourceQuestionFigureSpec = {
  kind: "table", title: "İyonların nokta bütçesi", alt: "Kalsiyum iki elektron verir. Klor bir, azot üç elektron alır. Beklenen noktalar sırasıyla sıfır, sekiz ve sekiz.",
  headers: ["İyon", "Nötr nokta", "Yük", "Beklenen"],
  rows: lewisChoiceRows.filter(({ charge }) => charge !== 0).map((row) => [speciesLabel(row), String(row.valence), markCharge(row.charge), String(expectedDots(row))]),
};

export const lewisChoiceFigures = {
  optionFigures: lewisOptions,
  hintFigure: lewisHelp,
  stepFigures: [lewisFoundations, chargeBudgetFigure, lewisDotComparison],
};

export const lewis2026Reference: PastExamReference = {
  id: "2026-TYT-FEN-10", bookletId: "2026-tyt", test: "Fen Bilimleri", question: 10, page: 40, answerPage: 45, answer: "C",
  topicIds: ["detail-152"], title: "Lewis noktalarını ve iyon yükünü ayrı denetle",
  connection: "Ana grup değerlik elektronları ve tek atomlu iyonun Lewis sembolü. Fiziksel 40. sayfadaki beş şık ayrı çizim içerir.",
  solution: ["Na için 1, Mg²⁺ için 0, S²⁻ için 8, Ca için 2 ve F⁻ için 8 nokta beklenir.", "Asıl çizimlerde Na 8, Mg²⁺ 2, S²⁻ 8, Ca 8 ve F⁻ 7 nokta taşıyor. Mg²⁺’ın yükü doğru görünse de iki nokta onu eler.", "S²⁻ dört çift nokta ve 2− yüküyle doğru eşleşir. Fiziksel 45. sayfadaki resmî cevap C."],
};

export const lewis2026TeachingCase: ExamTeachingCase = {
  prompt: "Özgün alıştırma. K, Ca, Cl, Al ve N sırasıyla 1, 2, 17, 13 ve 15. grup. Beş çizimden doğru Lewis sembolünü seç.",
  hint: { message: lewisChoiceQuestion.hint.tr, figure: lewisHelp },
  steps: lewisChoiceQuestion.guidance.steps,
  answer: "Özgün alıştırmada C · Cl⁻. Kitapçığın C seçeneğinde ayrı bir tür, S²⁻, doğru çizilmiştir.",
  pitfall: lewisChoiceQuestion.guidance.commonError,
  illustrations: { figures: lewisOptions, steps: lewisChoiceFigures.stepFigures },
};
