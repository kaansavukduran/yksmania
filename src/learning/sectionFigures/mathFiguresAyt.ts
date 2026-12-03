import { integralZeroCountTitle } from "../integralZeroCount";
import { integralZeroCountFigure } from "./integralZeroCountFigure";
import { ang, ball, circle, poly, pt, right as rightAngle, seg, txt, v, vec, type El, type FigureDef, type Tone, type V } from "./figureKit";
import { continuityJointsTitle, jointLimits, limitNeighborhood, quotientLimitTitle } from "../limitConditions";
import { formatPolygonArea, limitHistoryTitle, unitInscribedPolygon } from "../limitHistory";
import { derivativeZeroPivot, derivativeZeroTitle, shiftedDerivative, shiftedFunction } from "../derivativeZeroGraph";
import { continuousRevenueBest, discreteRevenueTitle, maxPriceSteps, revenueNumber, subscriptionRevenue } from "../discreteRevenue";
import { rolleCases, rolleConditionsTitle, rolleEndpoints, rolleLeft, rolleRight } from "../rolleConditions";
import { quotientTangent, quotientTangentTitle } from "../quotientTangent";
import { integralBounds, integralBoundsTitle, integralRegions, integralRegionsTitle } from "../integralRegions";
import { areaRatioModel, areaRatioTitle, ratioHeight, ratioWidth, triangleRadius, trigProjectionModel, trigProjectionTitle } from "../areaRatioTrigonometry";
import { logRulerAlignment, logarithmicRulersTitle, rulerPairs } from "../logarithmicRulers";

/*
 * AYT Matematik: limit, türev, belirli integral, logaritma. Every curve is
 * sampled from its formula; sliders move the actual x, h or n so the numbers in
 * the readout are the values of the drawn function. Axes use unit scale S.
 */

const fmt = (x: number, d = 3) => x.toLocaleString("tr-TR", { maximumFractionDigits: d });
const S = 1;
function axes(x0: number, x1: number, y0: number, y1: number, ticksX: number[] = [], ticksY: number[] = [], lx = "x", ly = "y"): El[] {
  const els: El[] = [vec(v(x0, 0), v(x1, 0), { tone: "ink" }), vec(v(0, y0), v(0, y1), { tone: "ink" })];
  for (const t of ticksX) els.push(seg(v(t, -0.08), v(t, 0.08), { tone: "ink" }), txt(v(t, -0.18), fmt(t), "s", { tone: "ink", small: true, soft: true }));
  for (const t of ticksY) els.push(seg(v(-0.08, t), v(0.08, t), { tone: "ink" }), txt(v(-0.15, t), fmt(t), "w", { tone: "ink", small: true, soft: true }));
  els.push(txt(v(x1 + 0.05, 0), lx, "e", { tone: "ink", small: true }), txt(v(0, y1 + 0.05), ly, "n", { tone: "ink", small: true }));
  return els;
}
function curve(f: (x: number) => number, a: number, b: number, n = 120): V[] {
  const ps: V[] = [];
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    ps.push(v(x * S, f(x) * S));
  }
  return ps;
}
const plot = (f: (x: number) => number, a: number, b: number, tone: Tone = "b", bold = true): El => poly(curve(f, a, b), { tone, open: true, bold, thin: !bold, smooth: true });
const dot = (p: V, tone: Tone, hollow = false): El => (hollow ? circle(p, 0.1, { tone, bold: true }) : ball(p, 0.12, tone));

/* ---------- Limit 1: soldan ve sağdan ---------- */
// f(x) = x − 1 for x < 2, x + 1 for x ≥ 2 (jump at 2).
const left = (x: number) => x - 1;
const right = (x: number) => x + 1;
const sides: FigureDef = {
  caption:
    "Sürgüyle x'i 2'ye yaklaştır: negatif değerler soldan (x < 2), pozitif değerler sağdan (x > 2) yaklaşmadır. Sol dalda f(x) 1'e, sağ dalda 3'e yaklaşır. İki yan limit farklı olduğundan x = 2'de limit yoktur; f(2) = 3 dolu noktadan okunur.",
  alt: "İki doğru parçası: x < 2 için y = x − 1 ve 2'de içi boş nokta (2, 1); x ≥ 2 için y = x + 1 ve 2'de dolu nokta (2, 3). Sürgüyle hareket eden bir nokta ve x eksenine inen kesik çizgi.",
  param: { label: "x − 2 farkı", min: -1, max: 1, step: 0.05, init: -0.5 },
  draw: (d) => {
    const x = 2 + d;
    const els: El[] = [...axes(-0.3, 4.4, -0.4, 5, [1, 2, 3, 4], [1, 2, 3, 4])];
    els.push(plot(left, 0, 2), plot(right, 2, 4));
    els.push(dot(v(2, 1), "b", true), dot(v(2, 3), "b"));
    if (Math.abs(d) > 1e-9) {
      const y = d < 0 ? left(x) : right(x);
      els.push(seg(v(x, 0), v(x, y), { tone: "warn", dash: true, thin: true }), seg(v(0, y), v(x, y), { tone: "warn", dash: true, thin: true }), dot(v(x, y), "warn"));
    }
    els.push(seg(v(2, 0), v(2, 4.8), { tone: "muted", dash: true, thin: true }));
    els.push(txt(v(-0.8, 5.4), " ", "c"), txt(v(4.8, -0.7), " ", "c"));
    const y = d < 0 ? left(x) : d > 0 ? right(x) : 3;
    return {
      els,
      readout: [
        d === 0 ? "x = 2: f(2) = 3 (dolu nokta). Limit sorusu bu değere bakmaz." : `x = ${fmt(x, 2)} (${d < 0 ? "soldan" : "sağdan"}): f(x) = ${fmt(y, 2)}`,
        "lim (x→2⁻) f(x) = 1 · lim (x→2⁺) f(x) = 3 · yan limitler farklı → x = 2'de limit yok.",
      ],
    };
  },
};

/* ---------- Limit 2: delik ---------- */
const hole: FigureDef = {
  caption:
    "Sürgüyle x'i 2'ye yaklaştır. f(x) = (x² − 4)/(x − 2) ifadesi x ≠ 2 için x + 2'ye sadeleşir; grafik y = x + 2 doğrusudur ama x = 2'de tanımsızdır (delik). Limit 4'tür, f(2) yoktur: sadeleştirirken x ≠ 2 koşulunu sakla.",
  alt: "y = x + 2 doğrusu, (2, 4) noktasında içi boş bir delik; sürgüyle doğru üzerinde hareket eden nokta ve değer tablosu.",
  param: { label: "x", min: 1, max: 3, step: 0.05, init: 1.5 },
  draw: (x) => {
    const els: El[] = [...axes(-0.3, 4.4, -0.4, 6.2, [1, 2, 3, 4], [2, 4, 6])];
    els.push(plot((t) => t + 2, 0, 4), dot(v(2, 4), "b", true));
    const isHole = Math.abs(x - 2) < 1e-9;
    if (!isHole) els.push(seg(v(x, 0), v(x, x + 2), { tone: "warn", dash: true, thin: true }), dot(v(x, x + 2), "warn"));
    els.push(txt(v(2.15, 3.85), "delik (2, 4)", "e", { tone: "b", small: true, bold: true }));
    els.push(txt(v(-0.8, 6.6), " ", "c"), txt(v(4.8, -0.7), " ", "c"));
    return {
      els,
      readout: [
        isHole ? "x = 2: payda 0, ifade 0/0 biçiminde tanımsız. Ama lim (x→2) f(x) = 2 + 2 = 4." : `x = ${fmt(x, 2)}: f(x) = (${fmt(x * x, 3)} − 4)/(${fmt(x - 2, 2)}) = ${fmt(x + 2, 2)}`,
        "Çarpanlara ayır: (x − 2)(x + 2)/(x − 2) = x + 2, yalnız x ≠ 2 için. Limit değeri ile fonksiyon değeri ayrı sorulardır.",
      ],
    };
  },
};

/* ---------- Türev: kesenden teğete ---------- */
const fx = (x: number) => 0.5 * x * x;
const secant: FigureDef = {
  caption:
    "Sürgüyle h'yi küçült. f(x) = x²/2 eğrisinde x = 1 ile 1 + h arasındaki kesenin eğimi (ortalama değişim) h → 0 iken teğetin eğimine, f′(1) = 1'e yaklaşır. Türev, çok küçük aralıktaki değişim hızıdır.",
  alt: "Parabol y = x²/2, üzerinde A(1, 1/2) ve B(1 + h, f(1 + h)) noktaları; ikisinden geçen kesen doğrusu; h küçüldükçe kesen kesik çizgili teğete yaklaşıyor.",
  param: { label: "h", min: 0.05, max: 2, step: 0.05, init: 1.5 },
  draw: (h) => {
    const els: El[] = [...axes(-0.6, 3.6, -0.4, 4.4, [1, 2, 3], [1, 2, 3, 4])];
    els.push(plot(fx, -0.5, 2.9));
    const A = v(1, fx(1));
    const B = v(1 + h, fx(1 + h));
    const m = (B[1] - A[1]) / h;
    const line = (slope: number, tone: Tone, dash: boolean) => seg(v(-0.4, A[1] + slope * (-0.4 - 1)), v(3.4, A[1] + slope * (3.4 - 1)), { tone, dash, thin: dash, bold: !dash });
    els.push(line(1, "c", true), line(m, "warn", false));
    els.push(seg(A, v(B[0], A[1]), { tone: "muted", thin: true }), seg(v(B[0], A[1]), B, { tone: "muted", thin: true }));
    els.push(txt(v((A[0] + B[0]) / 2, A[1] - 0.15), "h", "s", { tone: "muted", small: true }), txt(v(B[0] + 0.1, (A[1] + B[1]) / 2), "Δy", "e", { tone: "muted", small: true }));
    els.push(dot(A, "ink"), dot(B, "warn"), txt(v(A[0] - 0.1, A[1] + 0.15), "A", "nw", { tone: "ink", small: true, bold: true }), txt(v(B[0] + 0.1, B[1] + 0.1), "B", "ne", { tone: "warn", small: true, bold: true }));
    els.push(txt(v(-1, 4.8), " ", "c"), txt(v(4, -0.7), " ", "c"));
    return {
      els,
      readout: [`h = ${fmt(h, 2)}: kesen eğimi = [f(1 + h) − f(1)] / h = ${fmt(m, 3)} = 1 + h/2`, "h → 0 iken kesen eğimi 1'e yaklaşır: f′(1) = 1 (kesik çizgi teğet). f′(x) = x, türev de bir fonksiyondur."],
    };
  },
};

/* ---------- Belirli integral: Riemann ---------- */
const g = (x: number) => x * x - 1;
const riemann: FigureDef = {
  caption:
    "Sürgüyle dikdörtgen sayısını artır. f(x) = x² − 1 için [0, 2] aralığında eksenin üstündeki alan (+, yeşil) ve altındaki alan (−, kırmızı) toplanır: net birikim ∫₀² (x² − 1) dx = 8/3 − 2 = 2/3. Dikdörtgen sayısı arttıkça toplam bu değere yaklaşır.",
  alt: "Parabol y = x² − 1, [0, 1] arasında eksenin altında, [1, 2] arasında üstünde. Orta noktalı dikdörtgenler; eksenin altındakiler kırmızı, üstündekiler yeşil.",
  param: { label: "Dikdörtgen sayısı n", min: 2, max: 40, step: 2, init: 4 },
  draw: (n) => {
    const els: El[] = [...axes(-0.3, 2.6, -1.3, 3.4, [1, 2], [-1, 1, 2, 3])];
    const w = 2 / n;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const x0 = i * w;
      const xm = x0 + w / 2;
      const y = g(xm);
      sum += y * w;
      const tone: Tone = y >= 0 ? "c" : "warn";
      els.push(poly([v(x0, 0), v(x0 + w, 0), v(x0 + w, y), v(x0, y)], { tone, fill: tone, thin: true }));
    }
    els.push(plot(g, -0.1, 2.15));
    els.push(txt(v(-0.7, 3.8), " ", "c"), txt(v(3, -1.6), " ", "c"));
    return {
      els,
      readout: [`n = ${n}: orta nokta toplamı ≈ ${fmt(sum, 4)} · gerçek değer 2/3 ≈ 0,6667`, "Eksenin altındaki parça integrale negatif katkı verir. “Alan” sorulursa |f| alınır: 2/3 + 2·(2/3) = 2."],
    };
  },
};

/* ---------- Hız: yer değiştirme ve yol ---------- */
const vt = (t: number) => 3 - t;
const motion: FigureDef = {
  caption:
    "Sürgüyle süreyi uzat. v(t) = 3 − t hızıyla hareket: t = 3'e kadar hız pozitif (ileri), sonra negatif (geri). Yer değiştirme = ∫ v dt (işaretli alan), alınan yol = ∫ |v| dt (iki alanın büyüklükleri toplamı). 5 saniyede yer değiştirme 2,5, yol 6,5 birimdir.",
  alt: "Hız–zaman grafiği: 3'ten başlayıp t = 3'te sıfırı kesen ve 5'te −2'ye inen doğru; eksen üstündeki üçgen yeşil, altındaki üçgen kırmızı; sürgüyle sağ sınır kayıyor.",
  param: { label: "Süre T", min: 0.5, max: 5, step: 0.5, init: 5, unit: "s" },
  draw: (T) => {
    const els: El[] = [...axes(-0.3, 5.6, -2.6, 3.6, [1, 2, 3, 4, 5], [-2, -1, 1, 2, 3], "t (s)", "v")];
    const up = Math.min(T, 3);
    els.push(poly([v(0, 0), v(0, 3), v(up, vt(up)), v(up, 0)], { tone: "c", fill: "c", thin: true }));
    if (T > 3) els.push(poly([v(3, 0), v(T, vt(T)), v(T, 0)], { tone: "warn", fill: "warn", thin: true }));
    els.push(plot(vt, 0, 5.2), seg(v(T, -2.4), v(T, 3.2), { tone: "ink", dash: true, thin: true }));
    els.push(txt(v(-0.7, 4), " ", "c"), txt(v(6.3, -2.9), " ", "c"));
    const pos = 3 * up - (up * up) / 2;
    const neg = T > 3 ? ((T - 3) * (T - 3)) / 2 : 0;
    return {
      els,
      readout: [
        `0–${fmt(T, 1)} s: yer değiştirme = ${fmt(pos - neg, 2)} · alınan yol = ${fmt(pos + neg, 2)}`,
        T > 3 ? "Hız işaret değiştirdi: yol için t = 3'te böl ve iki parçanın büyüklüklerini topla." : "Hız hep pozitif: yer değiştirme ile yol eşit.",
      ],
    };
  },
};

/* ---------- Logaritma: y = x aynası ---------- */
const mirror: FigureDef = {
  caption:
    "Sürgüyle üstel eğri üzerindeki noktayı kaydır. y = 2ˣ ile y = log₂x birbirinin tersidir: (a, 2ᵃ) noktasının aynası (2ᵃ, a)'dır; iki grafik y = x doğrusuna göre simetriktir. log₂x yalnız x > 0'da tanımlı, (1, 0)'dan geçer.",
  alt: "Kesik y = x doğrusu, mavi y = 2ˣ ve yeşil y = log₂x eğrileri; sürgüye göre üstel eğri üzerinde bir nokta ve onun y = x'e göre yansıması, aralarında y = x'e dik kesik bir doğru.",
  param: { label: "a", min: -2, max: 2, step: 0.25, init: 1 },
  draw: (a) => {
    const els: El[] = [...axes(-2.4, 4.6, -2.4, 4.6, [1, 2, 4], [1, 2, 4])];
    els.push(seg(v(-2.2, -2.2), v(4.4, 4.4), { tone: "muted", dash: true, thin: true }), txt(v(4.4, 4.5), "y = x", "n", { tone: "muted", small: true }));
    els.push(plot((x) => Math.pow(2, x), -2.3, 2.15, "b"), plot((x) => Math.log2(x), 0.2, 4.4, "c"));
    const P = v(a, Math.pow(2, a));
    const Q = v(Math.pow(2, a), a);
    els.push(seg(P, Q, { tone: "warn", dash: true, thin: true }), dot(P, "b"), dot(Q, "c"));
    els.push(txt(v(-1.4, 1.7), "y = 2ˣ", "c", { tone: "b", small: true, bold: true }), txt(v(3.0, 1.3), "y = log₂x", "e", { tone: "c", small: true, bold: true }));
    els.push(txt(v(-2.8, 5), " ", "c"), txt(v(5.2, -2.8), " ", "c"));
    return {
      els,
      readout: [`(${fmt(a, 2)}, ${fmt(Math.pow(2, a), 3)}) ↔ (${fmt(Math.pow(2, a), 3)}, ${fmt(a, 2)}): log₂(${fmt(Math.pow(2, a), 3)}) = ${fmt(a, 2)}`, "Tersini almak x ile y'yi yer değiştirmektir. 2ˣ her zaman pozitif olduğu için log₂x'in tanım kümesi x > 0'dır."],
    };
  },
};

const quotientLimit: FigureDef = {
  caption: "Ortak limiti değiştir. Kesişen doğru parçalarının açık noktası yaklaşımı gösterir. Dolu noktalar x = 1’deki iki ayrı değerdir.",
  alt: "İki eğik doğru, x = 1’de aynı açık uçta buluşur. Biri daha dik. İki dolu nokta ortak uçtan bir birim yukarıda ve aşağıda.",
  param: { label: "Ortak limit", min: 0, max: 2, step: 2, init: 0 },
  draw: (common) => {
    const { pivot, fNear, gNear, fAtPoint, gAtPoint, ratioLimit } = limitNeighborhood;
    const els = axes(-0.22, 2.2, -1.52, 3.65, [1], [-1, 1, 2, 3]);
    els.push(
      seg(v(pivot, -1.28), v(pivot, 3.35), { tone: "muted", dash: true, thin: true }),
      seg(v(0.43, fNear(0.43, common)), v(pivot, common), { tone: "b", bold: true }),
      seg(v(pivot, common), v(1.65, fNear(1.65, common)), { tone: "b", bold: true }),
      seg(v(0.43, gNear(0.43, common)), v(pivot, common), { tone: "c", bold: true }),
      seg(v(pivot, common), v(1.86, gNear(1.86, common)), { tone: "c", bold: true }),
      pt(v(pivot, common), undefined, "ne", "ink", true),
      pt(v(pivot, fAtPoint(common)), undefined, "ne", "b"),
      pt(v(pivot, gAtPoint(common)), undefined, "ne", "c"),
    );
    return {
      els,
      readout: [
        `Dolu noktalar: f(1) = ${fmt(fAtPoint(common))}, g(1) = ${fmt(gAtPoint(common))}. İki limit de ${common}.`,
        `Farkın limiti ${common} − ${common} = 0. Bölümün limiti ${ratioLimit(common)}.`,
        common === 0 ? "0/0’da bölüm kuralı sonuç vermez. Çevrede ortak çarpanı ayır: 2(x − 1)/(x − 1) = 2."
          : "Paydanın limiti sıfırdan farklı. Bölümün limiti 2/2 = 1.",
      ],
    };
  },
};

const continuityJoints: FigureDef = {
  caption: "Orta parçanın eğimini değiştir. Model sol uçta 6’yı korur. Sağ uçta, dolu noktanın dış daldaki açık uca ulaşıp ulaşmadığını denetle.",
  alt: "İki dış parabol ve aralarında düz bir orta parça. Dolu uçlar, kapalı orta aralığa ait. Dış dallar sınır noktalarında açık uçla biter.",
  steps: ["Sol uç x = −1", "Sağ uç x = 2"],
  param: { label: "Orta parçanın eğimi a", min: -2, max: 0, step: 1, init: 0 },
  draw: (slope, step) => {
    const { first, second, left, right, middle } = jointLimits;
    const leftY = left(first);
    const outsideRightY = right(second);
    const middleRightY = middle(second, slope);
    const focus = step === 0 ? first : second;
    const els = axes(-3.05, 4.2, -0.4, 7.2, [-1, 2], [3, 6]);
    els.push(
      seg(v(focus, 0), v(focus, 6.6), { tone: "muted", dash: true, thin: true }),
      plot(left, -2.75, first, "b"),
      seg(v(first, leftY), v(second, middleRightY), { tone: "ink", bold: true }),
      plot(right, second, 3.7, "c"),
      pt(v(first, leftY), undefined, "ne", "ink"),
      pt(v(second, middleRightY), undefined, "ne", "ink"),
    );
    if (outsideRightY !== middleRightY) {
      els.push(pt(v(second, outsideRightY), undefined, "ne", "c", true));
    }
    return {
      els,
      readout: [
        `a = ${fmt(slope)}, b = ${fmt(6 + slope)}. Sol uçta iki dalın değeri ${leftY}.`,
        `Sağ uçta orta parça ${middleRightY}, dış dalın limiti ${outsideRightY}.`,
        outsideRightY === middleRightY ? "İki birleşim de sürekli." : "Sol birleşim sürekli. Sağ birleşimde değerler farklı.",
      ],
    };
  },
};

const limitHistory: FigureDef = {
  caption: "Kenar sayısını artır. Birim daire sabit kalır. İç çokgenin köşeleri çember üzerinde çoğalırken kaplanmayan alanı karşılaştır.",
  alt: "Sabit bir çemberin içindeki çokgenin tüm köşeleri çemberde. Merkezden iki komşu köşeye çizilen doğrular bir üçgeni gösterir.",
  param: { label: "Kenar sayısı", min: 4, max: 24, step: 2, init: 12 },
  draw: (sides) => {
    const { area, gap, vertices } = unitInscribedPolygon(sides);
    return {
      els: [
        circle(v(0, 0), 1, { tone: "ink", bold: true }),
        poly(vertices, { tone: "c", fill: "c", thin: true }),
        poly([v(0, 0), vertices[0], vertices[1]], { tone: "b", fill: "b", bold: true }),
        pt(v(0, 0), undefined, "ne", "ink"),
        txt(v(-1.22, 1.15), " ", "c"),
        txt(v(1.22, -1.15), " ", "c"),
      ],
      readout: [
        `${sides} kenar, ${sides} eş üçgen. Çokgenin alanı ${formatPolygonArea(area)} birim².`,
        `Daire alanı π birim². Eksik alan yaklaşık ${formatPolygonArea(gap)} birim².`,
      ],
    };
  },
};

const derivativeZero: FigureDef = {
  caption: "Önce türevin eksene göre yerini oku. Sonra aynı girdilerde f grafiğine geç. Sürgü, türev grafiğini düşeyde kaydırır.",
  alt: "Türev grafiği x = 2’de birleşen, biri inen ve biri yükselen iki doğru parçası. İkinci adım, aynı türevi taşıyan f fonksiyonunu gösterir.",
  steps: ["Türev grafiği f′", "Fonksiyon grafiği f"],
  param: { label: "Türevin düşey kayması", min: -2, max: 1, step: 1, init: 0 },
  draw: (shift, step) => {
    const x0 = 0;
    const x1 = derivativeZeroPivot;
    const x2 = 4;
    const isDerivative = step === 0;
    const sample = isDerivative ? shiftedDerivative : shiftedFunction;
    const [first, middle, last] = [x0, x1, x2].map((x) => sample(x, shift));
    const els = isDerivative
      ? axes(-0.35, 4.45, -2.4, 4.45, [2, 4], [-2, -1, 1, 2, 3, 4], "x", "f′")
      : axes(-0.35, 4.45, -3.5, 9.65, [2, 4], [-3, 3, 6, 9], "x", "f");
    if (isDerivative) {
      els.push(
        seg(v(x0, first), v(x1, middle), { tone: "b", bold: true }),
        seg(v(x1, middle), v(x2, last), { tone: "b", bold: true }),
      );
    } else {
      els.push(plot((x) => shiftedFunction(x, shift), x0, x2, "c"));
    }
    els.push(pt(v(x0, first), undefined, "ne", "ink"), pt(v(x1, middle), undefined, "ne", "ink"), pt(v(x2, last), undefined, "ne", "ink"));
    const notation = isDerivative ? "f′" : "f";
    return {
      els,
      readout: [
        `${notation}(0) = ${fmt(first)}, ${notation}(2) = ${fmt(middle)}, ${notation}(4) = ${fmt(last)}.`,
        shift === 0 ? "Türev yalnız x = 2’de sıfır. f, iki aralıkta da artar."
          : shift > 0 ? "Türev her yerde pozitif. f, iki aralıkta da artar."
            : "Türev eksenin altına iniyor. f o bölümde azalır.",
      ],
    };
  },
};

const discreteRevenue: FigureDef = {
  caption: "Fiyatı dört liralık adımlarla artır. Grafikte k, artış sayısıdır. Kesikli çizgi sürekli tepeyi, nokta seçtiğin tam sayılı kararı gösterir.",
  alt: "Yatay eksen fiyat artışı adedi. Düşey eksen bin TL cinsinden gelir. Aşağı açılan eğrinin tepesindeki kesikli kılavuzla seçilen tam sayı noktası karşılaştırılır.",
  param: { label: "Fiyat artışı adedi k", min: 0, max: maxPriceSteps, step: 1, init: 3 },
  draw: (steps) => {
    const x = (k: number) => k / 2;
    const y = (tl: number) => tl / 4000;
    const { price, customers, revenue } = subscriptionRevenue(steps);
    const bestRevenue = subscriptionRevenue(continuousRevenueBest).revenue;
    const els = axes(-0.34, x(maxPriceSteps) + 0.5, -0.42, y(22_500), [], [], "k", "bin TL");
    for (const k of [0, 4, 8, 12, 15]) {
      els.push(seg(v(x(k), -0.08), v(x(k), 0.08), { tone: "ink" }), txt(v(x(k), -0.18), String(k), "s", { small: true }));
    }
    for (const thousands of [5, 10, 15, 20]) {
      const height = y(thousands * 1000);
      els.push(seg(v(-0.08, height), v(0.08, height), { tone: "ink" }), txt(v(-0.16, height), String(thousands), "w", { small: true }));
    }
    els.push(
      plot((u) => y(subscriptionRevenue(2 * u).revenue), 0, x(maxPriceSteps), "b"),
      seg(v(x(continuousRevenueBest), 0), v(x(continuousRevenueBest), y(bestRevenue)), { tone: "muted", dash: true, thin: true }),
      pt(v(x(steps), y(revenue)), undefined, "ne", "c"),
    );
    return {
      els,
      readout: [
        `${steps} artış: ${revenueNumber(price)} TL, ${revenueNumber(customers)} abone, toplam ${revenueNumber(revenue)} TL.`,
        `Sürekli tepe k = ${revenueNumber(continuousRevenueBest)}, gelir ${revenueNumber(bestRevenue)} TL. Uygulanabilir artış sayısı tam sayı olmalı.`,
      ],
    };
  },
};

const rolleConditions: FigureDef = {
  caption: "Dört grafiği sırayla karşılaştır. Çizginin uçlarını ve içerideki biçimini, tablodaki üç koşulla birlikte oku.",
  alt: "Dört ayrı grafik aynı kapalı aralıkta gösterilir. İlkinde yatay teğet, diğerlerinde köşe, farklı uç değerleri veya açık uç bulunur.",
  steps: rolleCases.map(({ title }) => title),
  draw: (_, step) => {
    const model = rolleCases[step] ?? rolleCases[0];
    const [left, right] = rolleEndpoints(model);
    const curveEndpoint = model.f(rolleRight);
    const els = axes(-0.32, 4.5, -0.38, 4.8, [2, 4], [2, 4]);
    els.push(plot(model.f, rolleLeft, rolleRight, "b"));
    if (model.endpoint !== undefined && model.endpoint !== curveEndpoint) {
      els.push(pt(v(rolleRight, curveEndpoint), undefined, "ne", "b", true));
    }
    els.push(pt(v(rolleLeft, left), undefined, "ne", "ink"), pt(v(rolleRight, right), undefined, "ne", "ink"));
    if (model.horizontalAt !== undefined) {
      const x = model.horizontalAt;
      const y = model.f(x);
      els.push(seg(v(x - 0.75, y), v(x + 0.75, y), { tone: "c", dash: true, bold: true }), pt(v(x, y), undefined, "ne", "c"));
    }
    const continuity = model.continuous ? "Kapalı aralıkta sürekli." : "Sağ uçta süreklilik bozulur.";
    const derivative = model.differentiable ? "İç aralıkta türevli." : "İç aralığın köşesinde türev yok.";
    return {
      els,
      readout: [
        `f(x) = ${model.formula}. Uç değerleri ${left} ve ${right}.`,
        `${continuity} ${derivative}`,
        model.horizontalAt === undefined ? "Bu grafikte yatay teğet yok." : `Yatay teğet x = ${model.horizontalAt}’de.`,
      ],
    };
  },
};

const quotientTangentFigure: FigureDef = {
  caption: "m’yi değiştir. Eğri ile kesikli teğetin temasına ve y eksenini kestiği iki farklı yüksekliğe bak. Grafikte yalnız x ≥ 0 bölümü gösterilir.",
  alt: "Azalan rasyonel eğri ve kesikli teğet. Temas noktası ve teğetin y eksenini kestiği nokta işaretli.",
  param: { label: "Parametre m", min: 1, max: 4, step: 1, init: 3 },
  draw: (m) => {
    const { f, height, slope, intercept, tangent } = quotientTangent(m);
    const x = (value: number) => value * 0.6;
    const y = (value: number) => value * 1.8;
    const end = Math.min(8, 3 * m);
    const els = axes(-0.28, 5.25, -0.35, 4.25);
    for (const tick of [2, 4, 6, 8]) {
      els.push(seg(v(x(tick), -0.1), v(x(tick), 0.1), { tone: "ink" }), txt(v(x(tick), -0.18), String(tick), "s", { small: true }));
    }
    for (const tick of [1, 1.5, 2]) {
      els.push(seg(v(-0.09, y(tick)), v(0.09, y(tick)), { tone: "ink" }), txt(v(-0.2, y(tick)), fmt(tick), "w", { small: true }));
    }
    els.push(
      plot((u) => y(f(u / 0.6)), 0, x(8), "b"),
      seg(v(0, y(intercept)), v(x(end), y(tangent(end))), { tone: "c", dash: true, bold: true }),
      seg(v(x(m), 0), v(x(m), y(height)), { tone: "muted", dash: true, thin: true }),
      pt(v(x(m), y(height)), undefined, "ne", "b"),
      pt(v(0, y(intercept)), undefined, "ne", "c"),
    );
    return {
      els,
      readout: [
        `m = ${m}. Temas noktası (${m}; ${height}). Eğim ${fmt(slope, 3)} (−1/${2 * m}).`,
        `Teğetin y kesişimi ${fmt(intercept)}. Eğrinin y kesişimi ${f(0)}.`,
      ],
    };
  },
};

const integralBoundsFigure: FigureDef = {
  caption: "Ara noktaları kaydır. Sol ve sağ sütunların alanı sabit kalırken çizginin altındaki alan değişir.",
  alt: "Aynı üç sabit noktadan geçen artan bir çizgi ve iki dikdörtgen. Seçilen adım sol uç, sağ uç veya gerçek alanı gösterir.",
  param: { label: "Ara yüksekliğin payı", min: 0.25, max: 0.75, step: 0.25, init: 0.5 },
  steps: ["Alt toplam", "Üst toplam", "Çizginin alanı"],
  draw: (fraction, step) => {
    const { points, area, lower, upper } = integralBounds(fraction);
    const sx = (x: number) => 2 * x;
    const sy = (y: number) => 0.75 * y;
    const scaled = points.map(([x, y]) => v(sx(x), sy(y)));
    const els = axes(-0.3, 4.7, -0.32, 4.4);
    for (const tick of [1, 2]) {
      els.push(seg(v(sx(tick), -0.09), v(sx(tick), 0.09), { tone: "ink" }), txt(v(sx(tick), -0.18), String(tick), "s", { small: true }));
    }
    for (const tick of [1, 3, 5]) {
      els.push(seg(v(-0.09, sy(tick)), v(0.09, sy(tick)), { tone: "ink" }), txt(v(-0.2, sy(tick)), String(tick), "w", { small: true }));
    }
    if (step === 2) {
      els.push(poly([v(0, 0), ...scaled, v(4, 0)], { tone: "c", fill: "c", thin: true }));
    } else {
      const heights = step === 0 ? [1, 3] : [3, 5];
      heights.forEach((height, index) => {
        const left = sx(index);
        const right = sx(index + 1);
        const top = sy(height);
        els.push(poly([v(left, 0), v(right, 0), v(right, top), v(left, top)], { tone: "c", fill: "c", thin: true }));
      });
    }
    els.push(poly(scaled, { tone: "b", open: true, bold: true }), ...[0, 2, 4].map((index) => pt(scaled[index], undefined, "ne", "b")));
    return { els, readout: [
      `Alt toplam ${lower}, üst toplam ${upper} birim². Çizginin alanı ${fmt(area)} birim².`,
      "İki dikdörtgenin birer birim genişliğini ve sol ya da sağ uçtaki yükseklikleri birlikte kullan.",
    ] };
  },
};

const integralRegionsFigure: FigureDef = {
  caption: "f’nin yüksekliğini değiştir. A₂ aynı fiziksel bölge olarak iki işaretli integralde de yer alır.",
  alt: "Yatay h tabanı üzerinde g ve f, iki kesişen üçgen çatısı çizer. Solda A₁, ortak kısımda A₂ ve sağda A₃ gösterilir.",
  param: { label: "f üçgeninin yüksekliği", min: 2, max: 5, step: 1, init: 4 },
  steps: ["h − g", "f − h", "İşaretli toplam"],
  draw: (height, step) => {
    const model = integralRegions(height);
    const scaled = ([x, y]: [number, number]) => v(x, 0.8 * y);
    const els = axes(-0.38, 6.6, -0.37, 5.3, [2, 4, 6]);
    const tones: Tone[] = step === 0 ? ["a", "a", "muted"] : step === 1 ? ["muted", "b", "b"] : ["a", "muted", "b"];
    model.regions.forEach((region, index) => els.push(poly(region.map(scaled), { tone: tones[index], fill: tones[index], thin: true })));
    els.push(
      seg(scaled([0, 1]), scaled([6.3, 1]), { tone: "ink", thin: true }),
      poly(model.g.map(scaled), { tone: "a", open: true, bold: true }),
      poly(model.f.map(scaled), { tone: "b", open: true, bold: true }),
      txt(scaled([1.4, 1.74]), "A₁", "c", { small: true }),
      txt(scaled([3, 1.25]), "A₂", "c", { small: true }),
      txt(scaled([4.4, 1.65]), "A₃", "c", { small: true }),
      txt(scaled([2, 3.18]), "g", "n", { small: true }),
      txt(scaled([4, 1.18 + height]), "f", "n", { small: true }),
      txt(scaled([6.3, 1]), "h", "e", { small: true }),
    );
    return { els, readout: [
      `A₁ ≈ ${fmt(model.areas[0])}, A₂ ≈ ${fmt(model.areas[1])}, A₃ ≈ ${fmt(model.areas[2])} birim².`,
      `İlk integral ${model.firstIntegral}, ikinci integral ${model.secondIntegral}. İşaretli toplam ${model.sum} birim².`,
    ] };
  },
};

const areaRatioFigure: FigureDef = {
  caption: "Parabolün a katsayısını değiştir. Doğru ve alttaki üçgen aynı kalırken üst bölge genişler.",
  alt: "Yukarı açılan parabol, azalan doğru ve yatay eksen. Doğru, 0 ile 3 arasındaki alanı alt üçgene ve üst bölgeye ayırır.",
  param: { label: "Parabol katsayısı a", min: 0.5, max: 2, step: 0.5, init: 1 },
  draw: (a) => {
    const data = areaRatioModel(a);
    const { curve: f, line } = data;
    const x = (actual: number) => 1.6 * actual;
    const y = (actual: number) => actual / 5;
    const corner = v(x(ratioWidth), 0);
    const origin = v(0, 0);
    const intercept = v(0, y(ratioHeight));
    const curvePoints = curve((u) => y(f(u / 1.6)), 0, x(ratioWidth));
    const els = axes(-0.32, 5.42, -0.36, 5.08);
    els.push(
      poly([origin, intercept, corner], { tone: "c", fill: "c", thin: true }),
      poly([...curvePoints, corner], { tone: "b", fill: "b", thin: true }),
      seg(intercept, corner, { tone: "c", bold: true }),
      seg(corner, v(corner[0], y(f(ratioWidth))), { tone: "muted", dash: true }),
      poly(curvePoints, { tone: "b", bold: true, open: true }),
      txt(v(corner[0], -0.14), "3", "s", { small: true }),
      txt(v(-0.17, intercept[1]), "4", "w", { small: true }),
      txt(v(x(0.92), y(line(0.92) / 2)), "Alt", "c", { small: true }),
      txt(v(x(2.37), y((f(2.37) + line(2.37)) / 2)), "Üst", "c", { small: true }),
    );
    return { els, readout: [
      `a = ${fmt(a)}. Alt alan ${fmt(data.lowerArea)}, üst alan ${fmt(data.upperArea)} birim². Üst / alt = ${fmt(data.ratio)}.`,
    ] };
  },
};

const trigProjectionFigure: FigureDef = {
  caption: "Açıyı değiştir. A’daki dikme ile C’nin dik izdüşümü, iki benzer üçgen kurar.",
  alt: "Yarım çemberde O merkez, A yatay yarıçapın ucu. O’dan çıkan eğik ışın çemberde C, A’nın dikmesinde B ile buluşur. C’nin dik izdüşümü D.",
  param: { label: "Açı θ (derece)", min: 40, max: 60, step: 5, init: 45 },
  draw: (degrees) => {
    const model = trigProjectionModel(degrees);
    const o = v(0, 0);
    const a = v(triangleRadius, 0);
    const d = v(model.x, 0);
    const c = v(model.x, model.y);
    const b = v(triangleRadius, model.tangentHeight);
    const arc = Array.from({ length: 81 }, (_, index) => {
      const radians = Math.PI * index / 80;
      return v(triangleRadius * Math.cos(radians), triangleRadius * Math.sin(radians));
    });
    const els = [
      poly(arc, { tone: "muted", open: true, thin: true }),
      seg(v(-triangleRadius, 0), a, { tone: "ink" }),
      seg(o, c, { tone: "ink", bold: true }),
      seg(c, b, { tone: "a", bold: true }),
      seg(a, b, { tone: "a", bold: true }),
      seg(d, c, { tone: "b", bold: true }),
      seg(d, a, { tone: "b", bold: true }),
      rightAngle(d, o, c, "b"),
      rightAngle(a, o, b, "a"),
      ang(o, a, c, "θ", { tone: "c", r: 0.58 }),
      pt(o, "O", "sw", "ink"),
      pt(a, "A", "se", "ink"),
      pt(d, "D", "sw", "ink"),
      pt(c, "C", "nw", "b"),
      pt(b, "B", "ne", "a"),
    ];
    return { els, readout: [
      `θ = ${degrees}°. AB ≈ ${fmt(model.tangentHeight)}, BC ≈ ${fmt(model.rayDifference)}.`,
      `CD ≈ ${fmt(model.y)}, DA ≈ ${fmt(model.horizontalDifference)}. Toplamların oranı ≈ ${fmt(model.ratio)}.`,
    ] };
  },
};

const logarithmicRulersFigure: FigureDef = {
  caption: "Alt cetveli kaydır. A ve B kılavuzlarında üstteki sayının alttakine oranını karşılaştır.",
  alt: "Özdeş iki logaritmik cetvel, alt cetvel sağa kaydırılmış. A ve B dik kılavuzları iki üst işareti alttaki karşılıklarına bağlar.",
  param: { label: "Üst / alt oranı", min: 1, max: 2, step: 0.25, init: 1.5 },
  draw: (ratio) => {
    const { shift, matches } = logRulerAlignment(ratio);
    const scale = 5.5;
    const x = (value: number) => scale * Math.log10(value);
    const els: El[] = [];
    for (const [offset, level] of [[0, 1], [scale * shift, -1]]) {
      els.push(poly([v(offset, level - 0.17), v(offset + x(40), level - 0.17), v(offset + x(40), level + 0.17), v(offset, level + 0.17)], { tone: "muted", fill: "muted", thin: true }));
      for (const mark of [1, 2, 5, 10, 20, 40]) {
        const at = offset + x(mark);
        els.push(
          seg(v(at, level - 0.19), v(at, level + 0.19), { tone: "ink" }),
          txt(v(at, level + Math.sign(level) * 0.37), String(mark), level > 0 ? "n" : "s", { small: true }),
        );
      }
    }
    for (const [index, top] of rulerPairs.entries()) {
      const tone = index === 0 ? "a" : "b";
      const at = x(top);
      els.push(
        seg(v(at, -1), v(at, 1), { tone, dash: true }),
        pt(v(at, 1), undefined, "ne", tone),
        pt(v(at, -1), undefined, "ne", tone),
        txt(v(at, 0), index === 0 ? "A" : "B", "c", { tone, small: true }),
      );
    }
    return { els, readout: [
      `A (${rulerPairs[0]} ↔ ${fmt(matches[0], 2)}) · B (${rulerPairs[1]} ↔ ${fmt(matches[1], 2)})`,
      `İki hizalanmada da üst / alt = ${fmt(ratio, 2)}. Kayma ≈ ${fmt(shift)} birim.`,
    ] };
  },
};

export const mathFiguresAyt: Record<string, Record<string, FigureDef>> = {
  "ayt-limit-sureklilik": {
    "Soldan ve sağdan yaklaşımı sırala": sides,
    "Ortak çarpanı silerken deliği koru": hole,
    [quotientLimitTitle]: quotientLimit,
    [continuityJointsTitle]: continuityJoints,
    [limitHistoryTitle]: limitHistory,
  },
  "ayt-turev-alma-kurallari": {
    "Türev küçük aralıktaki değişimi ölçer": secant,
    [rolleConditionsTitle]: rolleConditions,
  },
  "turev-teget": {
    [derivativeZeroTitle]: derivativeZero,
    [discreteRevenueTitle]: discreteRevenue,
    [quotientTangentTitle]: quotientTangentFigure,
  },
  "ayt-belirli-integral": {
    "Belirli integral bir aralıktaki net birikimdir": riemann,
    "Hızdan yer değiştirme ile yolu ayır": motion,
    [integralBoundsTitle]: integralBoundsFigure,
    [integralZeroCountTitle]: integralZeroCountFigure,
  },
  "ayt-alan-riemann": {
    [integralRegionsTitle]: integralRegionsFigure,
    [areaRatioTitle]: areaRatioFigure,
  },
  "ayt-trigonometri": {
    [trigProjectionTitle]: trigProjectionFigure,
  },
  "ayt-logaritma": {
    "Grafik tersliğin koordinat değişimidir": mirror,
    [logarithmicRulersTitle]: logarithmicRulersFigure,
  },
};
