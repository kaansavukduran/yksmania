import { lightColorMixTitle, paintColorMixSolutionTitle, paintColorMixTitle } from "../mebiColorMix";
import { rightPrismReadings, rightPrismSolutionTitle, rightPrismTitle } from "../mebiRightPrism";
import { prismPeriscopeSolutionTitle, prismPeriscopeTitle } from "../mebiPrismPeriscope";
import { prismCameraSolutionTitle, prismCameraTitle } from "../mebiPrismCamera";
import { porroPrismSolutionTitle, porroPrismTitle } from "../mebiPorroPrisms";
import { ang, ball, circle, fmt, poly, right, seg, txt, v, vec, type El, type FigureDef, type Tone, type V } from "./figureKit";
import { additiveColorMix, subtractiveColorMix } from "./physicsFiguresColorMix";
import { surfaceFigures } from "./physicsFiguresColorSurface";
import { spectralFilterFigures } from "./physicsFiguresSpectralFilter";
import { materialColorFigures } from "./mebiMaterialColorFigures";
import { cornerReflectorFigures } from "./mebiCornerReflectorFigures";
import { microscopeHeadFigures } from "./mebiBinocularMicroscopeFigures";

/*
 * Prizmalar ve renkler. Rays are traced with Snell's law at each face (normals
 * drawn), so deviations, total internal reflection and exits are computed, not
 * sketched. Dispersion uses red n = 1,50 and violet n = 1,56 for a 60° prism:
 * the real difference in glass is smaller; the spread is widened to be seen and
 * the caption says so. Colour mixing uses the ideal red–green–blue model.
 */

type Ray = { p: V; d: V };
const norm = (a: V): V => {
  const l = Math.hypot(a[0], a[1]) || 1;
  return v(a[0] / l, a[1] / l);
};
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1];
/** Intersection of ray with segment ab (t > eps), or null. */
function hit(r: Ray, a: V, b: V): { t: number; q: V } | null {
  const ex = b[0] - a[0];
  const ey = b[1] - a[1];
  const den = r.d[0] * ey - r.d[1] * ex;
  if (Math.abs(den) < 1e-9) return null;
  const t = ((a[0] - r.p[0]) * ey - (a[1] - r.p[1]) * ex) / den;
  const s = ((a[0] - r.p[0]) * r.d[1] - (a[1] - r.p[1]) * r.d[0]) / den;
  if (t < 1e-6 || s < 0 || s > 1) return null;
  return { t, q: v(r.p[0] + r.d[0] * t, r.p[1] + r.d[1] * t) };
}
/** Refract d at a surface with unit normal nrm (any side) from n1 to n2; null on total reflection. */
function refract(d: V, nrm: V, n1: number, n2: number): V | null {
  let n = nrm;
  let cos = -dot(n, d);
  if (cos < 0) {
    n = v(-n[0], -n[1]);
    cos = -cos;
  }
  const eta = n1 / n2;
  const k = 1 - eta * eta * (1 - cos * cos);
  if (k < 0) return null;
  return norm(v(eta * d[0] + (eta * cos - Math.sqrt(k)) * n[0], eta * d[1] + (eta * cos - Math.sqrt(k)) * n[1]));
}
const reflect = (d: V, n: V): V => {
  const k = 2 * dot(d, n);
  return v(d[0] - k * n[0], d[1] - k * n[1]);
};
const faceNormal = (a: V, b: V): V => norm(v(-(b[1] - a[1]), b[0] - a[0]));
// The cross product keeps normal incidence stable for dot products near 1.
const incidenceDegrees = (direction: V, normal: V) =>
  Math.atan2(Math.abs(direction[0] * normal[1] - direction[1] * normal[0]), Math.abs(dot(direction, normal))) * 180 / Math.PI;

/** Trace a ray through a closed glass polygon; returns path points and events. */
function traceGlass(start: Ray, poly0: V[], n: number, outLen = 4, reflectiveFaces: readonly number[] = []) {
  const pts: V[] = [start.p];
  let r = start;
  let inside = false;
  const events: { at: V; normal: V; kind: "giriş" | "çıkış" | "tam yansıma" | "kaplı yüzeyden yansıma"; angle: number }[] = [];
  for (let step = 0; step < 6; step++) {
    let best: { t: number; q: V; i: number } | null = null;
    for (let i = 0; i < poly0.length; i++) {
      const h = hit(r, poly0[i], poly0[(i + 1) % poly0.length]);
      if (h && (!best || h.t < best.t)) best = { ...h, i };
    }
    if (!best) break;
    pts.push(best.q);
    const a = poly0[best.i];
    const b = poly0[(best.i + 1) % poly0.length];
    const nrm = faceNormal(a, b);
    const inc = incidenceDegrees(r.d, nrm);
    if (!inside) {
      const d2 = refract(r.d, nrm, 1, n);
      if (!d2) break;
      events.push({ at: best.q, normal: nrm, kind: "giriş", angle: inc });
      r = { p: best.q, d: d2 };
      inside = true;
    } else {
      const coated = reflectiveFaces.includes(best.i);
      const d2 = coated ? null : refract(r.d, nrm, n, 1);
      if (!d2) {
        events.push({ at: best.q, normal: nrm, kind: coated ? "kaplı yüzeyden yansıma" : "tam yansıma", angle: inc });
        r = { p: best.q, d: norm(reflect(r.d, nrm)) };
      } else {
        events.push({ at: best.q, normal: nrm, kind: "çıkış", angle: inc });
        r = { p: best.q, d: d2 };
        inside = false;
        pts.push(v(best.q[0] + d2[0] * outLen, best.q[1] + d2[1] * outLen));
        return { pts, events, out: d2 };
      }
    }
  }
  return { pts, events, out: r.d };
}

const normalLine = (at: V, n: V, len = 0.9): El => seg(v(at[0] - n[0] * len, at[1] - n[1] * len), v(at[0] + n[0] * len, at[1] + n[1] * len), { tone: "muted", dash: true, thin: true });

/* ---------- 1. Prizma: iki yüz, iki normal; renk ayrışması ---------- */
const H = 3 * Math.sqrt(3);
const TRI: V[] = [v(-3, 0), v(3, 0), v(0, H)];
const BAND: { name: string; n: number; tone: Tone }[] = [
  { name: "kırmızı", n: 1.5, tone: "warn" },
  { name: "yeşil", n: 1.53, tone: "c" },
  { name: "mor", n: 1.56, tone: "b" },
];
const prismFig: FigureDef = {
  caption:
    "İleri ile önce tek kırmızı ışını, sonra beyaz ışığı izle. Her yüzde ayrı normal (kesik) çizilir: girişte ışın normale yaklaşır, çıkışta uzaklaşır; iki kırılma da tabana doğru saptırır. Beyazda mor daha çok, kırmızı daha az sapar. Renk farkı görünsün diye abartıldı (camda gerçek fark daha küçüktür).",
  alt: "Eşkenar üçgen cam prizma. Soldan gelen ışın sol yüzde normale yaklaşarak kırılıyor, sağ yüzde normalden uzaklaşarak çıkıyor. Beyaz ışık adımında çıkışta kırmızı, yeşil ve mor ışınlar yelpaze gibi ayrılıyor; mor tabana daha yakın.",
  steps: ["Tek renk: kırmızı", "Beyaz ışık", "Sapma açısı"],
  draw: (_v, step) => {
    const els: El[] = [poly(TRI, { tone: "b", fill: "b" })];
    const start: Ray = { p: v(-6.2, 1.2), d: norm(v(1, 0.32)) };
    const bands = step === 0 ? [BAND[0]] : BAND;
    let first: ReturnType<typeof traceGlass> | null = null;
    bands.forEach((b, i) => {
      const tr = traceGlass(start, TRI, b.n, 4.2);
      if (!first) first = tr;
      els.push(poly(tr.pts.slice(1), { tone: b.tone, open: true, bold: true }));
      // Labels fanned out so they never overlap at the ends of close rays.
      const end = tr.pts[tr.pts.length - 1];
      const dy = bands.length > 1 ? (1 - i) * 0.55 : 0;
      els.push(txt(v(end[0] + 0.15, end[1] + dy), b.name, "e", { tone: b.tone, small: true, bold: true }));
    });
    els.push(vec(start.p, first!.pts[1], { tone: step === 0 ? "warn" : "ink", bold: true }), txt(v(start.p[0], start.p[1] + 0.25), step === 0 ? "kırmızı ışık" : "beyaz ışık", "n", { tone: step === 0 ? "warn" : "ink", small: true }));
    for (const e of first!.events) els.push(normalLine(e.at, e.normal));
    if (step === 2) {
      const ext = v(start.p[0] + start.d[0] * 13, start.p[1] + start.d[1] * 13);
      els.push(seg(first!.pts[1], ext, { tone: "muted", dash: true, thin: true }), txt(ext, "ilk doğrultu", "e", { tone: "muted", small: true }));
    }
    els.push(txt(v(-6.6, 5.8), " ", "c"), txt(v(8.4, -3.4), " ", "c"));
    const dev = (n: number) => {
      const tr = traceGlass(start, TRI, n);
      return (Math.acos(dot(start.d, tr.out)) * 180) / Math.PI;
    };
    const [inA, outA] = first!.events.map((e) => Math.round(e.angle));
    const rows: [string, string][] = [
      [`Giriş yüzünde geliş ${inA}°: havadan cama, normale yaklaşır. Çıkış yüzünde camdan havaya ${outA}° ile gelir: normalden uzaklaşır.`, "Paralel levhadaki “çıkan ışın girene paraleldir” kuralı prizmada geçmez: iki yüz birbirine eğiktir."],
      ["Beyaz ışık bileşenlerine ayrılır: mor en çok, kırmızı en az kırılır (normal dağılımlı camda n_mor > n_kırmızı).", "Yalnız kırmızı gönderilseydi tek bir sapmış kırmızı demet çıkardı; yeni renk oluşmaz."],
      [`Toplam sapma ilk doğrultuya göre ölçülür: kırmızı ≈ ${Math.round(dev(1.5))}°, mor ≈ ${Math.round(dev(1.56))}° (bu çizimin abartılı indisleriyle).`, "Sapma her iki yüzde aynı yöne (tabana doğru) birikir."],
    ];
    return { els, readout: rows[step] };
  },
};

/* ---------- 2. Dik ikizkenar prizmada tam yansıma ---------- */
const RT: V[] = [v(0, 0), v(4, 0), v(0, 4)];
const tirFig: FigureDef = {
  caption:
    "Sürgüyle camın sınır açısını değiştir. Işın kısa yüze dik girer (kırılmaz) ve hipotenüse 45° ile ulaşır. Sınır açısı 45°'den küçükse tam yansıma olur ve ışın 90° dönüp öbür kısa yüzden çıkar; büyükse ışın hipotenüsten dışarı kırılır.",
  alt: "Dik ikizkenar cam prizma; soldan yatay gelen ışın dik kenara dik giriyor, hipotenüse çarpıyor. Sınır açısına göre ya aşağı yansıyıp alt yüzden çıkıyor ya da hipotenüsten dışarı kırılıyor.",
  param: { label: "Sınır açısı", min: 38, max: 50, step: 1, init: 42, unit: "°" },
  draw: (crit) => {
    const n = 1 / Math.sin((crit * Math.PI) / 180);
    const els: El[] = [poly(RT, { tone: "b", fill: "b" })];
    const start: Ray = { p: v(-3, 2.6), d: v(1, 0) };
    const tr = traceGlass(start, RT, n, 3.2);
    els.push(poly(tr.pts, { tone: "warn", open: true, bold: true }));
    const hyp = tr.events.find((e) => e.kind !== "giriş");
    if (hyp) {
      els.push(normalLine(hyp.at, hyp.normal, 1.2));
      const back = v(hyp.at[0] - 1, hyp.at[1]);
      const nIn = v(hyp.at[0] - hyp.normal[0], hyp.at[1] - hyp.normal[1]);
      els.push(ang(hyp.at, back, nIn, "45°", { tone: "warn", r: 30 }));
    }
    const tir = tr.events.some((e) => e.kind === "tam yansıma");
    els.push(txt(v(-3.4, 5.4), " ", "c"), txt(v(6.6, -3.4), " ", "c"));
    return {
      els,
      readout: [
        `Sınır açısı ${crit}° (n ≈ ${n.toLocaleString("tr-TR", { maximumFractionDigits: 2 })}): hipotenüste geliş 45° ${tir ? ">" : crit === 45 ? "=" : "<"} ${crit}° → ${tir ? "tam yansıma; ışın aşağı döner, alt yüze dik çarpıp yön değiştirmeden çıkar" : crit === 45 ? "sınır durumu: kırılan ışın yüzeyi yalayarak gider" : "ışın hipotenüsten havaya kırılarak çıkar"}.`,
        "Tam yansıma için iki koşul: ışık yoğundan az yoğuna (camdan havaya) gidiyor ve geliş açısı sınır açısından büyük.",
      ],
    };
  },
};

/* ---------- 3. Filtre ve yüzey: ortak bileşen ---------- */
type Set3 = [boolean, boolean, boolean];
const TONES: Tone[] = ["warn", "c", "b"];
const NAMES = ["K", "Y", "M"];
const chainFig: FigureDef = {
  caption:
    "İleri ile her aşamada kalan ışık bileşenlerini izle (K kırmızı, Y yeşil, M mavi). Filtre yalnız geçirir, yüzey yalnız yansıtır: ikisi de olmayan bir bileşeni üretemez. Sonuç her zaman gelen ile izin verilenin ortak kısmıdır.",
  alt: "Soldan sağa üç kutu: gelen ışık, filtre veya yüzeyin izin verdikleri ve göze ulaşan; her kutuda kırmızı, yeşil, mavi top yerleri, var olanlar renkli, olmayanlar boş halka.",
  steps: ["Beyaz → camgöbeği filtre → sarı kart", "Sarı ışık → beyaz kart", "Sarı ışık → camgöbeği kart", "Sarı ışık → mavi kart (2019 TYT Fen 7)"],
  draw: (_v, step) => {
    const cases: { a: Set3; b: Set3; c?: Set3; la: string; lb: string; lc?: string }[] = [
      { a: [true, true, true], b: [false, true, true], c: [true, true, false], la: "beyaz ışık", lb: "camgöbeği filtre", lc: "sarı kart" },
      { a: [true, true, false], b: [true, true, true], la: "sarı ışık", lb: "beyaz kart" },
      { a: [true, true, false], b: [false, true, true], la: "sarı ışık", lb: "camgöbeği kart" },
      { a: [true, true, false], b: [false, false, true], la: "sarı ışık", lb: "mavi kart" },
    ];
    const cs = cases[step];
    const stages: [Set3, string][] = [
      [cs.a, cs.la],
      [cs.b, cs.lb],
    ];
    if (cs.c) stages.push([cs.c, cs.lc!]);
    let cur: Set3 = cs.a;
    const outs: Set3[] = [cs.a];
    for (const [s] of stages.slice(1)) {
      cur = [cur[0] && s[0], cur[1] && s[1], cur[2] && s[2]];
      outs.push(cur);
    }
    const els: El[] = [];
    const col = (x: number, s: Set3, label: string, isResult = false) => {
      s.forEach((on, i) => {
        const p = v(x, 1 - i * 0.8);
        els.push(on ? ball(p, 0.3, TONES[i], NAMES[i]) : circle(p, 0.3, { tone: "muted", dash: true, thin: true }));
      });
      els.push(txt(v(x, -1.0), label, "s", { tone: isResult ? "ink" : "muted", small: true, bold: isResult }));
    };
    const xs = stages.length === 3 ? [0, 3.6, 7.2, 10.8] : [0, 3.6, 7.2];
    stages.forEach(([s, label], i) => col(xs[i], s, label));
    const final = outs[outs.length - 1];
    col(xs[xs.length - 1], final, "göze ulaşan", true);
    for (let i = 0; i < xs.length - 1; i++) els.push(vec(v(xs[i] + 0.55, 0.2), v(xs[i + 1] - 0.55, 0.2), { tone: "muted", thin: true }));
    els.push(txt(v(-1.4, 1.8), " ", "c"), txt(v(xs[xs.length - 1] + 1.6, -1.8), " ", "c"));
    const name = (s: Set3) => (s[0] && s[1] && s[2] ? "beyaz" : s[0] && s[1] ? "sarı" : s[1] && s[2] ? "camgöbeği" : s[0] && s[2] ? "macenta" : s[0] ? "kırmızı" : s[1] ? "yeşil" : s[2] ? "mavi" : "koyu (siyah)");
    const notes = [
      "Camgöbeği filtre Y + M geçirir; sarı kart K + Y yansıtır. Ortak bileşen yalnız yeşil.",
      "Beyaz kart gelen her bileşeni geri verir: sarı ışık altında sarı görünür, “beyaz” değil.",
      "Camgöbeği kart Y + M yansıtabilir; gelen K + Y'den yalnız Y kalır.",
      "Mavi kart yalnız M yansıtır, sarı ışıkta M yok: tabela koyu fon üstünde en zor seçilir (resmî cevap: mavi).",
    ];
    return { els, readout: [`Göze ulaşan: ${name(final)}.`, notes[step]] };
  },
};

const rightPrismScenes: { points: V[]; corner: number; starts: Ray[] }[] = [
  {
    points: [v(0, 0), v(0, 4), v(4, 0)],
    corner: 0,
    starts: [{ p: v(1.5, -2), d: v(0, 1) }, { p: v(2.4, -2), d: v(0, 1) }],
  },
  {
    points: [v(-4, 0), v(4, 0), v(0, 4)],
    corner: 2,
    starts: [{ p: v(-2.4, -2), d: v(0, 1) }, { p: v(-1.5, -2), d: v(0, 1) }],
  },
  {
    points: [v(-4, 0), v(4, 0), v(0, 4)],
    corner: 2,
    starts: [{ p: v(-6, 1.35), d: v(1, 0) }, { p: v(-6, 0.75), d: v(1, 0) }],
  },
];

export function traceRightPrism(step: number) {
  const scene = rightPrismScenes[step];
  return { ...scene, rays: scene.starts.map(start => traceGlass(start, scene.points, 1.5, 2.2)) };
}

const drawRightPrism: FigureDef["draw"] = (_value, step) => {
  const { points, corner, rays } = traceRightPrism(step);
  const [first, second] = points.filter((_, index) => index !== corner);
  const colors: Tone[] = ["warn", "b"];
  const angles = rays[0].events.filter(event => event.kind === "tam yansıma").map(event => fmt(event.angle));
  const els: El[] = [
    poly(points, { fill: "b", tone: "muted" }),
    right(points[corner], first, second, "muted"),
    ...rays.flatMap(({ pts }, index) => pts.slice(1).map((end, i) => vec(pts[i], end, { tone: colors[index], bold: true }))),
    ...rays.map(({ pts }, index) => txt(pts[0], String(index + 1), step === 2 ? "w" : "s", { tone: "ink", bold: true })),
    ...rays.map(({ pts }, index) => txt(pts[pts.length - 1], String(index + 1), step === 0 ? "w" : step === 1 ? "s" : "e", { tone: "ink", bold: true })),
  ];
  return {
    els,
    readout: [
      rightPrismReadings[step].observation,
      `Her ışında ${angles.length} tam yansıma. Geliş açıları normalden ölçülür: ${angles.join("° ve ")}°.`,
    ],
  };
};

const rightPrismFigure: FigureDef = {
  caption: "Numaralanan iki ışını üç düzende izle. Oklar ilerleme yönünü, dıştaki numaralar demetin sırasını gösterir. Camın kırılma indisi 1,50.",
  alt: "Numaralı iki paralel ışın, dik ikizkenar cam prizmadan geçer. İlk düzende dik döner, ikincide geri çıkar, üçüncüde aynı yönde çıkar ve demetin sırası değişir.",
  steps: rightPrismReadings.map(entry => entry.label),
  draw: drawRightPrism,
};

const rightPrismSolution: FigureDef = {
  caption: "Camın içindeki her 45° temas ışını çevirir. İki temas sonunda çıkış okları giriş oklarına ters yönlüdür.",
  alt: "Alttan giren iki ışın, dik ikizkenar prizmanın iki iç yüzeyinde tam yansıyıp alttan geri çıkar.",
  draw: value => drawRightPrism(value, 1),
};

const periscopeUpper = [v(0, 8), v(4, 8), v(0, 12)];
const periscopeLower = [v(0, 4), v(4, 4), v(4, 0)];

export function tracePrismPeriscope(entryHeight: number) {
  const start = { p: v(-4, 8 + entryHeight), d: v(1, 0) };
  const upper = traceGlass(start, periscopeUpper, 1.5);
  const upperExit = upper.pts[upper.events.length];
  const lower = traceGlass({ p: upperExit, d: upper.out }, periscopeLower, 1.5, 3.4);
  const points = [...upper.pts.slice(0, -1), ...lower.pts.slice(1)];
  return { points, upper, lower };
}

function periscopeDiagram(entryHeight: number, step: number) {
  const { points, upper, lower } = tracePrismPeriscope(entryHeight);
  const visible = step === 0 ? points.slice(0, upper.events.length + 1) : points;
  const end = points[points.length - 1];
  const els: El[] = [
    poly([v(-1.35, 7.2), v(-3.35, 7.2), v(-3.35, .7), v(-1.35, .7)], { tone: "muted", fill: "muted", thin: true }),
    poly(periscopeUpper, { tone: "b", fill: "b" }),
    poly(periscopeLower, { tone: "b", fill: "b" }),
    seg(v(.05, 4), v(.05, 8), { tone: "muted", thin: true }),
    seg(v(3.95, 4), v(3.95, 8), { tone: "muted", thin: true }),
    txt(v(-2.35, 4), "Duvar", "c", { small: true, bold: true }),
    txt(v(2, 13.25), "Üst prizma", "c", { small: true, bold: true, tone: "b" }),
    txt(v(2, -1.4), "Alt prizma", "c", { small: true, bold: true, tone: "b" }),
    txt(v(end[0], 4.8), "Göz merceği", "c", { small: true, bold: true }),
    seg(v(end[0], .86), v(end[0], 3.14), { tone: "b", bold: true }),
    ...visible.slice(1).map((point, index) => vec(visible[index], point, { tone: "warn", bold: true })),
    txt(v(-4.4, 13.85), " ", "c"),
    txt(v(9.1, -1.9), " ", "c"),
  ];
  const upperAngle = upper.events.find(event => event.kind === "tam yansıma")?.angle;
  const lowerAngle = lower.events.find(event => event.kind === "tam yansıma")?.angle;
  const readout = step === 0
    ? [`Üst prizmadaki geliş açısı: ${fmt(upperAngle ?? 0)}°.`, "İlk yansımadan sonra ışık tüpte aşağı gider."]
    : [`Üst ve alt yüzlerde geliş açıları: ${fmt(upperAngle ?? 0)}° ve ${fmt(lowerAngle ?? 0)}°.`, "İki tam yansıma. Işık göze doğru sağa çıkar."];
  return { els, readout };
}

const prismPeriscopeFigure: FigureDef = {
  caption: "Üst açıklıkta ışının giriş yerini kaydır. Oklar üst prizmadan tüpe, alt prizmadan göze ilerler.",
  alt: "Sol tarafta görüşü kapatan duvar. Üst açıklıktan sağa gelen ışık üst prizmada aşağı, alt prizmada tekrar sağa döner. Göz alttadır.",
  steps: ["Üst prizmaya kadar", "Göze kadar"],
  param: { label: "Üst açıklıkta giriş yüksekliği", min: 1, max: 3, step: 0.25, init: 2, unit: " birim" },
  draw: periscopeDiagram,
};

const prismPeriscopeSolution: FigureDef = {
  caption: "Okları soldan göze kadar izle. Giriş ve çıkış farklı yükseklikte, aynı yöndedir.",
  alt: "Üst ve alt prizmada birer 45 derecelik yansıma. İlk yatay ışın ve göze giren ışın sağa doğru.",
  draw: () => periscopeDiagram(2, 1),
};

const cameraMount = [v(-.85, -.85), v(.85, .85)] as const;
const cameraShutter = 3.1;
const cameraSensor = 3.8;
const cameraPrismSlope = Math.tan(Math.PI / 8);
const cameraPrismSteep = Math.tan(3 * Math.PI / 8);
const cameraPrismRightTurn = 1.6;
const cameraPrismTop = 6;
const cameraPrismSecondHeight = cameraPrismTop - cameraPrismRightTurn;
const cameraPrismBase = 2.55;
const cameraPrismIntercept = cameraPrismSecondHeight - cameraPrismSteep * cameraPrismRightTurn;
const cameraPrismCorner = (cameraPrismTop - cameraPrismIntercept) / (cameraPrismSlope - cameraPrismSteep);
const cameraPrism: V[] = [
  v((cameraPrismIntercept - cameraPrismBase) / cameraPrismSteep, cameraPrismBase),
  v(2.55, cameraPrismBase),
  v(3.1, 3.1),
  v(3.1, cameraPrismTop - 3.1 * cameraPrismSlope),
  v(cameraPrismCorner, cameraPrismTop - cameraPrismCorner * cameraPrismSlope),
];

export function traceCameraFinder() {
  const incoming: Ray = { p: v(-6, 0), d: v(1, 0) };
  const normal = faceNormal(...cameraMount);
  const contact = hit(incoming, ...cameraMount);
  if (!contact) throw new Error("Kamera merkez ışını aynaya değmeli.");
  const turned = reflect(incoming.d, normal);
  const prism = traceGlass({ p: contact.q, d: turned }, cameraPrism, 1.5, 1.35, [3, 4]);
  return { prism, incoming, contact };
}

function cameraPrismDiagram(capture: boolean) {
  const { prism, incoming, contact } = traceCameraFinder();
  const cameraOutline = [v(4.1, 3.65), v(4.1, -1.85), v(-3.8, -1.85), v(-3.8, -.9), v(-3.8, .9), v(-3.8, 2), v(-3.65, 2), v(-2.95, 7.75), v(3.25, 5.15), v(4.1, 5.15)];
  const els: El[] = [
    poly(cameraOutline, { tone: "muted", thin: true, open: true }),
    poly(cameraPrism, { tone: "b", fill: "b" }),
    seg(cameraPrism[3], cameraPrism[4], { tone: "ink", bold: true }),
    seg(cameraPrism[4], cameraPrism[0], { tone: "ink", bold: true }),
    seg(v(-3.25, -.94), v(-3.25, .94), { tone: "b", bold: true }),
    seg(v(-1.05, 1.3), v(1.05, 1.3), { tone: "a", thin: true }),
    seg(v(4.45, 3.8), v(4.45, 5.05), { tone: "b", bold: true }),
    seg(v(cameraSensor, -.95), v(cameraSensor, .95), { tone: "b", bold: true }),
    seg(v(cameraShutter, 1.15), v(cameraShutter, capture ? .64 : -1.15), { tone: "ink", bold: true }),
    ...(capture ? [
      seg(v(cameraShutter, -1.15), v(cameraShutter, -.64), { tone: "ink", bold: true }),
      seg(v(-.85, .85), v(.85, .85), { tone: "ink", bold: true }),
      vec(incoming.p, v(cameraSensor, 0), { tone: "warn", bold: true }),
    ] : [
      seg(...cameraMount, { tone: "ink", bold: true }),
      vec(incoming.p, contact.q, { tone: "warn", bold: true }),
      ...prism.pts.slice(1).map((point, i) => vec(prism.pts[i], point, { tone: "warn", bold: true })),
    ]),
    txt(v(-3.45, -2.8), "Objektif", "c", { small: true, bold: true }),
    txt(v(0, -2.8), capture ? "Ayna kalktı" : "Eğik ayna", "c", { small: true, bold: true }),
    txt(v(3.8, -2.8), "Algılayıcı", "c", { small: true, bold: true }),
    txt(v(2.65, 2), capture ? "Perde açık" : "Perde kapalı", "c", { small: true }),
    txt(v(-.6, 8.45), "Beşgen prizma", "c", { small: true, bold: true, tone: "b" }),
    txt(v(4.8, 5.9), "Optik vizör", "c", { small: true, bold: true }),
    txt(v(-6.5, 9), " ", "c"),
    txt(v(6.4, -3.4), " ", "c"),
  ];
  return {
    els,
    readout: capture
      ? ["Ayna kalktı, perde açıldı. Işık algılayıcıya gidiyor.", "Optik vizörün ışık yolu kesildi."]
      : ["Işık eğik aynadan yukarı, prizmadaki iki kaplı yüzeyden optik vizöre döner.", "Perde kapalı. Gösterilen ışın algılayıcıya ulaşmaz."],
  };
}

const prismCameraFigure: FigureDef = {
  caption: "İki adımda aynı kamerayı karşılaştır. Vizörde ayna ışığı yukarı çevirir. Çekimde ayna kalkar ve perde açılır.",
  alt: "Solda objektif, ortada hareketli ayna. Üstte beşgen prizma ve sağındaki vizör. Sağ altta perde ile algılayıcı. Vizör ve çekim aşamaları ışığın iki ayrı yolunu gösterir.",
  steps: ["Vizörden bak", "Çekim yap"],
  draw: (_value, step) => cameraPrismDiagram(step === 1),
};

const prismCameraSolution: FigureDef = {
  caption: "Kalkan ayna ve açılan perde ile aynı merkez ışın sağdaki algılayıcıya ulaşır.",
  alt: "Ayna yukarı çekilmiş, perde açık. Merkez ışın soldaki objektiften sağdaki algılayıcıya düz ilerliyor.",
  draw: () => cameraPrismDiagram(true),
};

type R3 = readonly [number, number, number];

const porroTriangle = [v(-4, 0), v(4, 0), v(0, 4)];
const toFirstPorro = (point: V, lateral: number): R3 => [point[0], lateral, point[1] + 2];
const toSecondPorro = (point: V, lateral: number): R3 => [lateral, point[0], -point[1]];

export function tracePorroPair(x: number, y: number) {
  const first = traceGlass({ p: v(x, -2), d: v(0, 1) }, porroTriangle, 1.5, 2);
  const firstExit = first.pts[first.events.length];
  const second = traceGlass({ p: v(y, -2 - firstExit[1]), d: v(0, -first.out[1]) }, porroTriangle, 1.5, 2.4);
  return {
    first,
    second,
    points: [
      ...first.pts.slice(0, -1).map(point => toFirstPorro(point, y)),
      ...second.pts.slice(1).map(point => toSecondPorro(point, firstExit[0])),
    ],
  };
}

const porroProjection = ([x, y, z]: R3) => v(x * .82 + y * .59, z + x * .16 - y * .31);

function porroOutline(near: number, far: number, to3: (point: V, lateral: number) => R3, tone: Tone) {
  const face = porroTriangle.map(point => porroProjection(to3(point, near)));
  const back = porroTriangle.map(point => porroProjection(to3(point, far)));
  return [
    poly(face, { tone, fill: tone, thin: true }),
    poly(back, { tone, thin: true }),
    ...face.map((point, index) => seg(point, back[index], { tone, thin: true })),
  ];
}

function porroDiagram(offset: number, step: number) {
  const y = -1.1;
  const x = -offset;
  const { points, first, second } = tracePorroPair(x, y);
  const visible = step === 0 ? points.slice(0, first.events.length + 1) : points;
  const route = visible.map(porroProjection);
  const reflections = (events: typeof first.events) => events.filter(event => event.kind === "tam yansıma").length;
  const exit = points[points.length - 1];
  const els: El[] = [
    ...porroOutline(-.45, -1.75, toFirstPorro, "b"),
    ...porroOutline(1.35, 2.65, toSecondPorro, "a"),
    ...route.slice(1).map((point, i) => vec(route[i], point, { tone: "warn", bold: true })),
    txt(v(-1.6, 7.5), "Birinci prizma", "c", { tone: "b", small: true, bold: true }),
    txt(v(2.2, -5.5), "İkinci prizma", "c", { tone: "a", small: true, bold: true }),
    txt(v(-5.35, 7.95), " ", "c"),
    txt(v(5.4, -6.05), " ", "c"),
  ];
  const readout = [
    "Prizmalar birbirine dik yerleştirilir.",
    `İlk prizma: ${reflections(first.events)} tam yansıma. Işık geri döner.`,
    ...(step === 0 ? [] : [
      `İkinci prizma: ${reflections(second.events)} tam yansıma. Işık yeniden ilk yönünde ilerler.`,
      `Giriş (x; y): (${fmt(x)}; ${fmt(y)}). Çıkış (x; y): (${fmt(exit[0])}; ${fmt(exit[1])}).`,
    ]),
  ];
  return { els, readout };
}

const porroPrismFigure: FigureDef = {
  caption: "İki prizmayı yan yana ve farklı düzlemlerde gör. Önce ilk dönüşü aç, sonra ışığı öbür prizmanın çıkışına kadar izle.",
  alt: "Biri yukarıda, diğeri aşağıda ve dik döndürülmüş iki üçgen prizma. Birinci prizma ışığı giriş yönüne geri çevirir. İkinci prizma ışığı yeniden ilk yöne, kaymış bir hat üzerinden yollar.",
  param: { label: "İlk prizma ekseninden giriş uzaklığı", min: 1.5, max: 2.5, step: 0.25, init: 2, unit: " birim" },
  steps: ["İlk yön değişimi", "İki prizmanın çıkışı"],
  draw: porroDiagram,
};

const porroPrismSolution: FigureDef = {
  caption: "İki farklı düzlemde ikişer yansıma. İlk ve son ok aynı yönde ilerler.",
  alt: "Birinci prizmada iki, ikinci prizmada iki yansıma. Çıkış ışını girişe paralel ve yana kaymış.",
  draw: () => porroDiagram(2, 1),
};

export const physicsFiguresPrism: Record<string, Record<string, FigureDef>> = {
  "prizmalar-renkler": {
    "Prizma iki arayüzdür": prismFig,
    "Dik prizmada yansımayı açı belirler": tirFig,
    [rightPrismTitle]: rightPrismFigure,
    [rightPrismSolutionTitle]: rightPrismSolution,
    [prismPeriscopeTitle]: prismPeriscopeFigure,
    [prismPeriscopeSolutionTitle]: prismPeriscopeSolution,
    [prismCameraTitle]: prismCameraFigure,
    [prismCameraSolutionTitle]: prismCameraSolution,
    [porroPrismTitle]: porroPrismFigure,
    [porroPrismSolutionTitle]: porroPrismSolution,
    ...cornerReflectorFigures,
    ...microscopeHeadFigures,
    [lightColorMixTitle]: additiveColorMix,
    [paintColorMixTitle]: subtractiveColorMix,
    [paintColorMixSolutionTitle]: { ...subtractiveColorMix, steps: undefined, draw: value => subtractiveColorMix.draw(value, 0) },
    ...surfaceFigures,
    ...materialColorFigures,
    ...spectralFilterFigures,
    "Filtre bir bileşen yokken onu üretemez": chainFig,
  },
};
