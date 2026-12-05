import { magnetOuterDistance, magnetTipDistance, opposedMagnetCases, opposedMagnetExampleTitle, opposedMagnetTitle, opposedPoleField } from "../opposedMagnetFields";
import { circle, poly, pt, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

const barHeight = .48;

function magnet(left: number, right: number, near: number | null, innerOnRight: boolean): El[] {
  const middle = (left + right) / 2;
  const nearX = innerOnRight ? right - .44 : left + .44;
  const farX = innerOnRight ? left + .45 : right - .45;
  const nearTone: Tone = near === null ? "muted" : near > 0 ? "warn" : "b";
  const farTone: Tone = near === null ? "muted" : near > 0 ? "b" : "warn";
  const part = (x1: number, x2: number, tone: Tone) => poly([
    v(x1, -barHeight), v(x2, -barHeight), v(x2, barHeight), v(x1, barHeight),
  ], { tone, fill: tone });
  return [
    part(left, middle, innerOnRight ? farTone : nearTone),
    part(middle, right, innerOnRight ? nearTone : farTone),
    txt(v(nearX, 0), near === null ? innerOnRight ? "K" : "L" : near > 0 ? "N" : "S", "c", { bold: true, tone: nearTone }),
    ...(near === null ? [] : [txt(v(farX, 0), near > 0 ? "S" : "N", "c", { bold: true, tone: farTone })]),
  ];
}

function paths(joined: boolean): El[] {
  if (joined) {
    return [-.27, 0, .27].map(y => seg(v(-magnetTipDistance, y), v(magnetTipDistance, y), { tone: "muted", dash: true }));
  }
  return [-1, 1].flatMap(side => [-1, 1].map(sign => poly([
    v(side * magnetTipDistance, sign * .19),
    v(side * .65, sign * .47),
    v(side * .55, sign * .91),
    v(side * .75, sign * 1.51),
  ], { tone: "muted", open: true, smooth: true, dash: true })));
}

function draw(index: number, position: number, force = false) {
  const { left, right } = opposedMagnetCases[index];
  const known = left !== null && right !== null;
  const p = v(0, position);
  const field = known ? opposedPoleField(left, right, position) : null;
  const magnitude = field === null ? null : Math.hypot(...field);
  const elements: El[] = [
    ...paths(left !== right),
    ...magnet(-magnetOuterDistance, -magnetTipDistance, left, true),
    ...magnet(magnetTipDistance, magnetOuterDistance, right, false),
  ];
  if (field !== null && magnitude !== null) {
    if (magnitude < 1e-9) elements.push(circle(p, .12, { tone: "c" }));
    else {
      const s = .6 / (1 + magnitude);
      elements.push(vec(p, v(p[0] + field[0] * s, p[1] + field[1] * s), { tone: "c", bold: true }));
    }
  }
  elements.push(pt(p, "P", "nw", "ink"));
  if (known && left === right) {
    for (const side of [-1, 1]) {
      for (const sign of [-1, 1]) {
        const pole = v(side * .86, sign * .19);
        const outside = v(side * .64, sign * .49);
        elements.push(vec(left > 0 ? pole : outside, left > 0 ? outside : pole, { tone: "c" }));
      }
    }
  }
  if (known && left !== right) {
    elements.push(vec(v(-.29, .27), v(.29, .27), { tone: "c" }));
  }
  if (force) {
    elements.push(
      vec(v(-1.58, -1.25), v(-3.13, -1.25), { tone: "warn", bold: true }),
      vec(v(1.58, -1.25), v(3.13, -1.25), { tone: "warn", bold: true }),
      txt(v(0, -1.54), "Eşit, zıt kuvvetler", "c", { small: true, bold: true }),
    );
  }
  const readout = [
    "K ve L aynı cins. Yön oku olmadığı için iki N ile iki S ayırt edilemez.",
    "K ve L N. Dış çizgiler bu uçlardan çıkar.",
    "K ve L S. Dış çizgiler bu uçlara girer.",
    "K, N. L, S. Dış çizgiler aralıkta soldan sağa yönelir.",
  ][index];
  return {
    els: elements,
    readout: [
      readout,
      ...(magnitude === null
        ? ["Yönsüz çizimde P için bir ok seçilmedi."]
        : magnitude < 1e-9 ? ["Tam ortadaki P’de toplam B sıfır."] : []),
      ...(force ? ["P’deki toplam alan sıfır olsa da iki mıknatıs birbirini iter."] : []),
    ],
  };
}

export const opposedMagnetFigures = {
  [opposedMagnetTitle]: {
    caption: "Aynı çizgi biçimini farklı ok yönleriyle karşılaştır. P’yi oynatınca yerel toplam alan oku değişir.",
    alt: "Karşılıklı iki mıknatısın aralığında önce yönsüz çizgiler, ardından kutup etiketleri ve yerel B oku.",
    steps: opposedMagnetCases.map(item => item.label),
    param: { label: "P’nin orta noktaya göre konumu", unit: " birim", min: -2, max: 2, step: .5, init: 1 },
    draw: (position, step) => draw(step, position),
  },
  [opposedMagnetExampleTitle]: {
    caption: "P’de alan sıfır. Alttaki oklar P’ye değil, iki farklı mıknatısa etkiyen kuvvetleri gösterir.",
    alt: "İki özdeş N ucu karşılıklı. Tam ortada toplam alan sıfır. Eşit kuvvet okları ayrı mıknatıslarda dışa yönelmiş.",
    draw: () => draw(1, 0, true),
  },
} satisfies Record<string, FigureDef>;
