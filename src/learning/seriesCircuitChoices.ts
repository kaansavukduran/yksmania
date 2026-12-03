import { txt, type Question } from "../domain/model";
import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type CircuitSymbol = "direnç" | "bobin" | "açık anahtar" | "sığaç" | "diyot";
type Geometry = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Segment = NonNullable<Geometry["segments"]>[number];
type Point = NonNullable<Geometry["points"]>[number];
type Arc = NonNullable<Geometry["arcs"]>[number];
type Coordinate = Segment["from"];

export const seriesCircuitChoiceSymbols: readonly CircuitSymbol[] = ["direnç", "bobin", "açık anahtar", "sığaç", "diyot"];
export const seriesCircuitBookletUrl = "https://dokuman.osym.gov.tr/pdfdokuman/2026/YKS/TSK/yks_ayt_2026_kitapcik_kt12.pdf#page=41";

function line(from: Coordinate, to: Coordinate, emphasis = false): Segment {
  return { from, to, emphasis };
}

function polyline(points: readonly Coordinate[], emphasis = false): Segment[] {
  return points.slice(1).map((point, index) => line(points[index], point, emphasis));
}

function drawSymbol(symbol: CircuitSymbol, x: number, y: number) {
  const lines: Segment[] = [];
  const arcs: Arc[] = [];
  const points: Point[] = [];
  switch (symbol) {
    case "direnç":
      lines.push(...polyline([
        [x - 28, y], [x - 22, y - 9], [x - 14, y + 9], [x - 6, y - 9], [x + 2, y + 9],
        [x + 10, y - 9], [x + 18, y + 9], [x + 28, y],
      ], true));
      break;
    case "bobin":
      for (const offset of [-21, -7, 7, 21]) {
        arcs.push({ center: [x + offset, y], radius: 7, start: 180, degrees: 180 });
      }
      break;
    case "açık anahtar":
      lines.push(line([x - 26, y], [x + 17, y - 16], true));
      points.push({ at: [x - 26, y] }, { at: [x + 28, y], open: true });
      lines.push(line([x - 28, y], [x - 26, y]));
      break;
    case "sığaç":
      lines.push(
        line([x - 28, y], [x - 7, y]),
        line([x - 7, y - 17], [x - 7, y + 17], true),
        line([x + 7, y - 17], [x + 7, y + 17], true),
        line([x + 7, y], [x + 28, y]),
      );
      break;
    case "diyot":
      lines.push(
        line([x - 28, y], [x - 12, y]),
        ...polyline([[x - 12, y - 13], [x + 10, y], [x - 12, y + 13], [x - 12, y - 13]], true),
        line([x + 10, y - 13], [x + 10, y + 13], true),
        line([x + 10, y], [x + 28, y]),
      );
      break;
  }
  return { lines, arcs, points };
}

export const seriesCircuitOptionFigures: Geometry[] = seriesCircuitChoiceSymbols.map((symbol) => {
  const { lines, arcs, points } = drawSymbol(symbol, 90, 31);
  return {
    kind: "geometry", title: `${symbol} devre sembolü`, alt: `${symbol} devre sembolü.`,
    caption: null, viewBox: [0, 0, 180, 62], points, arcs,
    segments: [line([24, 31], [62, 31]), ...lines, line([118, 31], [156, 31])],
  };
});

export const seriesCircuitDiagram: Geometry = {
  kind: "geometry", title: "Seri devrenin bağlantısı",
  alt: "Değişken frekanslı alternatif gerilim kaynağı, direnç, bobin ve X kutusu tek kapalı çevrimde seri bağlı.",
  caption: null, viewBox: [0, -36, 340, 184],
  segments: [
    ...polyline([[148, 113], [34, 113], [34, 48], [60, 48]]),
    ...drawSymbol("direnç", 88, 48).lines,
    line([116, 48], [138, 48]), line([194, 48], [218, 48]),
    ...polyline([[218, 18], [274, 18], [274, 78], [218, 78], [218, 18]], true),
    ...polyline([[274, 48], [306, 48], [306, 113], [192, 113]]),
    ...polyline([[156, 113], [161, 107], [166, 107], [174, 119], [179, 119], [184, 113]], true),
  ],
  circles: [{ center: [170, 113], radius: 22 }],
  arcs: drawSymbol("bobin", 166, 48).arcs,
  labels: [
    { at: [88, 19], text: "R" }, { at: [166, 19], text: "L" },
    { at: [246, 64], text: "X" },
  ],
};

const circuitHint: SourceQuestionFigureSpec = {
  kind: "math", title: "Dengeyi hangi eleman sağlayabilir?",
  alt: "Bobinin reaktansı, direncin ohmik etkisinden farklıdır. Karşı etkiyi oluşturabilen elemanı düşün.",
  expression: { kind: "text", text: "Direnç ile zıt işaretli iki reaktans" },
};

const circuitSteps: SourceQuestionFigureSpec[] = [
  { kind: "table", title: "Devrede kesin verilenler", alt: "R ve L seri. X’in türü bilinmiyor.",
    headers: ["Öğe", "Bilgi"], rows: [["Kaynak", "Alternatif gerilim"], ["R", "Direnç"], ["L", "Bobin"], ["X", "Bilinmeyen"]] },
  { kind: "math", title: "En büyük akımın koşulu", alt: "Bobin ve sığacın reaktans büyüklükleri eşitlenir.",
    expression: { kind: "row", items: [
      { kind: "subscript", base: { kind: "text", text: "X" }, subscript: { kind: "text", text: "L" } },
      { kind: "text", text: "=" },
      { kind: "subscript", base: { kind: "text", text: "X" }, subscript: { kind: "text", text: "C" } },
    ] } },
  { kind: "table", title: "Sembolleri devrenin davranışıyla karşılaştır",
    alt: "Direnç, bobin, anahtar ve diyot gerekli kapasitif tepkiyi vermez. Sığaç bobinle rezonansa girebilir.",
    headers: ["Şık", "Davranış"], rows: [["A", "Ek ohmik direnç"], ["B", "Ek bobin"], ["C", "Devre açık"], ["D", "Kapasitif tepki"], ["E", "Tek yönlü iletim"]] },
];

export const seriesCircuitChoiceQuestion = {
  id: "alternatif-akim-seri-devre-gorselli-siklar",
  prompt: txt("Şekildeki ideal seri devrede R direnç, L bobin, X ise bilinmeyen eleman. Kaynağın etkin gerilimi sabit. Sıfırdan farklı bir frekansta devre saf direnç gibi davranıyor ve etkin akım en büyük değerine ulaşıyor. X yerine hangi devre elemanı bağlanmış olabilir?"),
  options: seriesCircuitChoiceSymbols.map((symbol) => txt(symbol[0].toLocaleUpperCase("tr-TR") + symbol.slice(1))),
  answer: 3,
  hint: txt("Bobinin etkisi sıfırdan farklı frekansta kaybolmaz. X, ona zıt türde bir reaktans sağlayabilmeli."),
  explanation: txt("İdeal seri devrede sığacın kapasitif reaktansı bobinin endüktif reaktansını uygun frekansta dengeler. Devre rezonanstadır. Yalnız ohmik direnç kalır ve akım en büyüktür. Doğru seçenek D, sığaç."),
  skill: "Seri rezonansın koşulunu devre sembolünden bulma",
  guidance: {
    knowledge: ["İdeal seri devrede bobin ve sığaç alternatif akıma birbirine zıt reaktanslarla karşı koyar. Direnç bu iki etkinin yerine geçmez."],
    strategy: "Devreyi düz bir çevrim boyunca izle. Bilinmeyen elemanın, bobinin reaktansını dengelemesi gerektiğini belirle.",
    steps: [
      "Verilen direnç ve bobin aynı akımı taşıyor. X de onlara seri bağlanmış. Frekans sıfırdan büyük olduğundan bobinin reaktansı vardır.",
      "Saf direnç gibi davranması için toplam reaktans sıfırlanmalı. Bobin ile sığaç reaktansları büyüklükçe eşit olunca bu sağlanır.",
      "D’deki iki paralel çizgi sığacın levhalarıdır. Öbür semboller gerekli kapasitif etkiyi oluşturmaz. Doğru D.",
    ],
    optionReasons: [
      "Direncin ohmik etkisi artar. Bobinin reaktansı dengelenmez.",
      "İkinci ideal bobin endüktif etkiyi büyütür.",
      "Anahtar açıksa akım sıfırdır.",
      "Sığaç uygun frekansta bobinin reaktansına eşit, zıt katkı sağlayabilir.",
      "Diyot tek yönlü iletim elemanıdır. İdeal seri LC rezonansını sağlayan sığaç değildir.",
    ],
    commonError: "Saf direnç gibi davranan devreye bir direnç daha eklemenin rezonans oluşturacağını düşünmek.",
    check: "Bobin ve sığaç etkileri birbirini götürür. Kaynak gerilimi ile akım aynı fazdadır ve akımı ohmik direnç sınırlar.",
  },
} satisfies Question;

export const seriesCircuitChoiceFigures = {
  figure: seriesCircuitDiagram,
  optionFigures: seriesCircuitOptionFigures,
  hintFigure: circuitHint,
  stepFigures: circuitSteps,
};
