import { riderSpacing, walkwayPositions, walkwaySolutionTitle, walkwaySpeed, walkwayTitle } from "../mebiWalkway";
import { ball, fmt, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

function passenger(x: number, label: string): El[] {
  return [
    ball(v(x, 1.15), .17, "a"),
    seg(v(x, .95), v(x, .47), { tone: "a", bold: true }),
    seg(v(x - .21, .84), v(x + .21, .84), { tone: "a" }),
    seg(v(x, .47), v(x - .14, .16), { tone: "a" }),
    seg(v(x, .47), v(x + .14, .16), { tone: "a" }),
    txt(v(x, 1.62), label, "c", { bold: true }),
  ];
}

function draw(seconds: number, step: number) {
  const onBelt = step === 1;
  const { floor, firstRider, secondRider } = walkwayPositions(seconds, onBelt);
  const formattedFloor = floor < 0 ? `−${fmt(-floor)}` : fmt(floor);
  return {
    els: [
      seg(v(-4.55, -.74), v(6.7, -.74), { tone: "muted", thin: true }),
      seg(v(-4.55, .12), v(6.7, .12), { tone: "ink", bold: true }),
      vec(v(2.3, -.27), v(4.55, -.27), { tone: "b", thin: true }),
      txt(v(4.66, -.27), "Doğu", "e", { small: true }),
      seg(v(floor, -.79), v(floor, -.49), { tone: "c", bold: true }),
      txt(v(floor, -1.03), "Yer işareti", "c", { tone: "c", small: true }),
      ...passenger(firstRider, "A"),
      ...passenger(secondRider, "B"),
    ],
    readout: [
      `Gözlemci ${onBelt ? "A" : "yerde"}. ${fmt(seconds)} s sonra A ${fmt(firstRider)} m, B ${fmt(secondRider)} m. Yer işareti ${formattedFloor} m.`,
      `A ile B arasındaki uzaklık ${riderSpacing} m. B’nin yer değiştirmesi ${onBelt ? "0 m" : `${fmt(seconds * walkwaySpeed)} m doğu`}.`,
    ],
  };
}

export const walkwayFigures = {
  [walkwayTitle]: {
    caption: "Gözlemciyi seç ve zamanı değiştir. Yolcuları ve yerdeki işareti ayrı ayrı izle.",
    alt: "Hareketli platformda A ve B yolcuları ile platformun dışında bir yer işareti.",
    steps: ["Yerden bak", "A’dan bak"],
    param: { label: "Zaman", min: 0, max: 5, step: .5, init: 0, unit: " s" },
    draw,
  },
  [walkwaySolutionTitle]: {
    caption: "5 s’de B, yere göre 4 m doğuya gider. A ve B birlikte ilerlediği için aralarındaki 2 m değişmez.",
    alt: "Beş saniye sonra B’nin A’ya göre konumu başlangıçtaki gibi 2 m doğudadır.",
    draw: () => draw(5, 1),
  },
} satisfies Record<string, FigureDef>;
