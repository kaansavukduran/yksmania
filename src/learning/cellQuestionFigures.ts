import type { SourceQuestionFigureSpec } from "./SourceQuestionFigure";

type Diagram = Extract<SourceQuestionFigureSpec, { kind: "geometry" }>;
type Point = readonly [number, number];
const label = (x: number, y: number, text: string) => ({
  at: [x, y] as Point,
  text,
  size: 16,
});
const line = (
  x: number,
  y: number,
  u: number,
  v: number,
  emphasis = false,
) => ({ from: [x, y] as Point, to: [u, v] as Point, emphasis });
const dot = (x: number, y: number, r = 5) => ({
  center: [x, y] as Point,
  radius: r,
});
const arrow = (x: number, y: number) => [
  line(x, y, x + 26, y, true),
  line(x + 19, y - 6, x + 26, y, true),
  line(x + 19, y + 6, x + 26, y, true),
];

function synthesis(stage: number, caption: string): Diagram {
  const name = stage >= 3 ? "Ribozom" : "?";
  return {
    kind: "geometry",
    title: "Zincir nasıl oluşur?",
    caption,
    alt:
      "Ayrı amino asitler, bir yapıda birbirine bağlı bir zincire dönüşüyor. " +
      caption,
    viewBox: [0, 0, 320, 156],
    circles: [
      dot(28, 53),
      dot(51, 54),
      dot(39, 75),
      dot(64, 75),
      ...Array.from({ length: 5 }, (_, i) => dot(232 + 12 * i, 62)),
      ...(stage >= 2 ? [dot(148, 53, 21), dot(148, 83, 9)] : []),
    ],
    segments: [
      ...arrow(84, 63),
      ...arrow(184, 63),
      ...(stage >= 2 ? [line(113, 74, 181, 74, true)] : []),
      ...Array.from({ length: 4 }, (_, i) =>
        line(237 + 12 * i, 62, 239 + 12 * i, 62),
      ),
    ],
    labels: [
      label(50, 119, "Amino"),
      label(50, 139, "asitler"),
      label(148, stage >= 2 ? 119 : 68, name),
      label(257, 119, "Zincir"),
    ],
  };
}

function route(stage: number, caption: string): Diagram {
  const labels = ["Granüllü ER", "Golgi", "Kesecik"];
  const paths = [
    line(12, 38, 88, 38),
    line(12, 50, 88, 50),
    line(12, 62, 88, 62),
    line(12, 74, 88, 74),
  ];
  for (let y = 31; y <= 67; y += 12)
    paths.push(
      line(133, y, 146, y + 8),
      line(146, y + 8, 174, y + 8),
      line(174, y + 8, 187, y),
    );
  const names = labels.map((s, i) => (stage > i + 1 ? s : "?"));
  return {
    kind: "geometry",
    title: "Salgı yolunun üç durağı",
    caption,
    alt:
      "Üç çizim soldan sağa. Tanecikli kanallar, üst üste yassı keseler ve yük taşıyan küre. " +
      caption,
    viewBox: [0, 0, 320, 128],
    labels: names.map((text, i) => label([50, 160, 267][i], 111, text)),
    circles: [
      dot(267, 53, 28),
      dot(258, 46),
      dot(276, 47),
      dot(268, 63),
      ...[19, 38, 57, 76].map((x) => dot(x, 31, 3)),
    ],
    segments: [
      ...paths,
      ...(stage >= 1 ? arrow(97, 53) : []),
      ...(stage >= 3 ? arrow(198, 53) : []),
    ],
  };
}
function sequence(
  draw: (i: number, caption: string) => Diagram,
  captions: string[],
) {
  const [figure, hintFigure, ...stepFigures] = captions.map((caption, i) =>
    draw(i, caption),
  );
  return { figure, hintFigure, stepFigures };
}
export const cellCards = {
  "cell-1": sequence(synthesis, [
    "Ayrı amino asitler bağlanıyor. Ortada hangi yapı görev yapar?",
    "Zincir yeni kuruluyor. Bu işi yapacak yapı zarla çevrili olabilir mi?",
    "İki alt birim arasındaki çizgi, bilginin okunduğu haberci RNA’yı gösterir.",
    "Ribozom haberci RNA’daki sırayı okuyarak amino asitleri birbirine bağlar.",
    "Ribozomun çevresinde zar yoktur. Golgi ve kloroplast zarla çevrilidir.",
  ]),
  "cell-2": sequence(route, [
    "Tanecikli kanallar, yassı keseler ve yük taşıyan küre. Bu yapılar hangi sırayla görev alır?",
    "İlk iki yapı arasında taşıma gerçekleşir. Hangisi proteini üreten tanecikleri taşır?",
    "Granüllü ER’nin yüzeyinde ribozomlar var. Ürün ER’den taşıma keseciğiyle çıkar.",
    "Golgi, gelen proteini işler ve gideceği yere göre ayırır.",
    "Salgı keseciği yükü hücre zarına taşır. Oklar aktarımı gösterir.",
  ]),
};
