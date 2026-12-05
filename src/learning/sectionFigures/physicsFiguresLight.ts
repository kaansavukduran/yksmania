import { ang, ball, circle, poly, seg, txt, v, vec, type El, type FigureDef, type V } from "./figureKit";
import {
  sphereLuminousIntensityCd, spherePatchAreaM2, spherePhotometry, spherePhotometryTitle,
} from "../mebiSpherePhotometry";
import { mebiLampPhotometryFigures } from "./mebiLampPhotometryFigures";
import { mebiLightBeamDistanceFigures } from "./mebiLightBeamDistanceFigures";
import { mebiCrookesRadiometerFigures } from "./mebiCrookesRadiometerFigures";

/*
 * Işık bilgisi: I (cd), Φ (lm), E (lx). The inverse-square figure shows the
 * same cone of light covering 1, 4 and 9 equal tiles at distances 1, 2, 3, so
 * the drop of E is seen as the same light spread over more area. Angles are
 * measured from the surface normal. Numbers follow the guide's examples.
 */

const fmt = (x: number, d = 2) => x.toLocaleString("tr-TR", { maximumFractionDigits: d });

/* ---------- 1. Ters kare ---------- */
const inverse: FigureDef = {
  caption:
    "Sürgüyle ekranı kaynaktan uzaklaştır (yandan görünüş). Aynı ışık konisinin ekranda kapladığı karenin kenarı uzaklıkla orantılı büyür: 1 m'de 1, 2 m'de 2 × 2 = 4, 3 m'de 3 × 3 = 9 kare: aynı akı daha geniş alana yayıldığı için E = I/d² azalır. Kaynağın I değeri (100 cd) hiç değişmez.",
  alt: "Solda parlayan noktasal kaynak; sağa açılan ışık konisi. Seçilen uzaklıkta ekranda kareli bir yüzey; uzaklık arttıkça koni içindeki kare sayısı 1, 4, 9 diye artıyor. Altta E–d eğrisi ve üzerinde seçilen nokta.",
  param: { label: "Uzaklık d", min: 1, max: 3, step: 1, init: 1, unit: "m" },
  draw: (d) => {
    const S = v(0, 0);
    const els: El[] = [];
    const k = 1.15; // half-width of the cone per metre (drawing units)
    const X = (m: number) => m * 2.2;
    els.push(poly([S, v(X(3.2), k * 3.2), v(X(3.2), -k * 3.2)], { tone: "a", fill: "a", bare: true }));
    for (const m of [1, 2, 3]) {
      const on = m === d;
      const x = X(m);
      els.push(seg(v(x, -k * m), v(x, k * m), { tone: on ? "warn" : "muted", bold: on, thin: !on, dash: !on }));
      if (on) for (let i = 1; i < m; i++) els.push(seg(v(x - 0.12, -k * m + (2 * k * i)), v(x + 0.12, -k * m + 2 * k * i), { tone: "warn", thin: true }));
      els.push(txt(v(x, -k * m - 0.25), `${m} m`, "s", { tone: on ? "warn" : "muted", small: true, bold: on }));
    }
    els.push(ball(S, 0.35, "a"), txt(v(0, 0.55), "I = 100 cd", "n", { tone: "a", small: true, bold: true }));
    // E–d graph below.
    const G0 = v(0.5, -7.8);
    const gx = (m: number) => G0[0] + (m - 0.8) * 2.4;
    const gy = (e: number) => G0[1] + e * 0.026;
    els.push(vec(v(G0[0], G0[1]), v(gx(3.5), G0[1]), { tone: "ink" }), vec(v(G0[0], G0[1]), v(G0[0], gy(118)), { tone: "ink" }));
    const curve: V[] = [];
    for (let i = 0; i <= 40; i++) {
      const m = 0.9 + (i / 40) * 2.4;
      curve.push(v(gx(m), gy(100 / (m * m))));
    }
    els.push(poly(curve, { tone: "c", open: true, bold: true, smooth: true }));
    for (const m of [1, 2, 3]) els.push(seg(v(gx(m), G0[1] - 0.08), v(gx(m), G0[1] + 0.08), { tone: "ink" }), txt(v(gx(m), G0[1] - 0.2), `${m}`, "s", { tone: "ink", small: true }));
    els.push(txt(v(gx(3.5) + 0.1, G0[1]), "d (m)", "e", { tone: "ink", small: true }), txt(v(G0[0], gy(122)), "E (lx)", "n", { tone: "ink", small: true }));
    els.push(circle(v(gx(d), gy(100 / (d * d))), 0.12, { tone: "warn", fill: "warn" }));
    els.push(txt(v(-1, 4.2), " ", "c"), txt(v(9.2, -8.8), " ", "c"));
    const tiles = d * d;
    return {
      els,
      readout: [
        `d = ${d} m: ışık ${tiles} kareye yayıldı → E = 100 / ${d}² = ${fmt(100 / (d * d))} lx`,
        "Uzaklık 2 kat → E 1/4; 3 kat → E 1/9. I kaynağa aittir, uzaklıkla değişmez; değişen yüzeydeki E'dir.",
      ],
    };
  },
};

/* ---------- 2. Açı normalle ölçülür ---------- */
const tilt: FigureDef = {
  caption:
    "Sürgüyle yüzeyi eğ. Açı θ, ışın ile yüzeyin normali (kesik dik çizgi) arasındadır. Alt işaret, yüzeyin demete dik izdüşümüdür. Dik gelişte aydınlanma en büyük, yüzeye paralel gelişte sıfırdır.",
  alt: "Üstten gelen paralel ışınlar, eğilebilen yüzey ve yüzeye dik kesik normal. Yüzeye değen ışınlar yüzeyde durur. Diğer ışınlar düz geçer. Alt çizgi yüzeyin izdüşümünü gösterir.",
  param: { label: "Normal ile açı θ", min: 0, max: 90, step: 5, init: 60, unit: "°" },
  draw: (deg) => {
    const theta = (deg * Math.PI) / 180;
    const cosine = deg === 90 ? 0 : Math.cos(theta);
    const sine = Math.sin(theta);
    const halfPlate = 3.55;
    const halfProjection = halfPlate * cosine;
    const origin = v(0, 0);
    const normal = v(-sine, cosine);
    const normalTip = v(normal[0] * 2.75, normal[1] * 2.75);
    const plate = (s: number): V => v(s * cosine, s * sine);
    const els: El[] = [];
    for (const x of [-3.2, -2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4, 3.2]) {
      if (deg === 90 && x === 0) continue;
      const hits = cosine > 0 && Math.abs(x) <= halfProjection;
      const end = hits ? plate(x / cosine) : v(x, -3.85);
      els.push(vec(v(x, 4.18), end, { tone: hits ? "a" : "muted", thin: true }));
    }
    els.push(seg(plate(-halfPlate), plate(halfPlate), { tone: "ink", bold: true }));
    els.push(seg(origin, normalTip, { tone: "muted", dash: true }), txt(normalTip, "normal", normal[0] < -0.3 ? "w" : "n", { tone: "muted", small: true }));
    if (deg > 0) els.push(ang(origin, normal, v(0, 1), `θ = ${deg}°`, { tone: "warn", r: 48 }));
    if (halfProjection > 0) {
      els.push(seg(v(-halfProjection, -4.2), v(halfProjection, -4.2), { tone: "b", bold: true }));
    } else {
      els.push(circle(v(0, -4.2), 0.08, { tone: "b", fill: "b" }));
    }
    els.push(txt(v(0, -4.53), "İzdüşüm", "s", { tone: "b", small: true }));
    els.push(txt(v(-4.45, 4.65), " ", "c"), txt(v(4.45, -5.23), " ", "c"));
    const illuminance = 20 * cosine;
    const effect = deg === 0 ? "Dik geliş. Demete görünen alan en büyük." :
      deg === 90 ? "Yüzeye paralel geliş. İzdüşüm çizgiye kapanır ve yüzeyin aldığı akı sıfır olur." :
        "Yüzey eğildikçe demete görünen alan küçülür ve aydınlanma azalır.";
    return {
      els,
      readout: [`θ = ${deg}° (yüzeyle ${90 - deg}°). 80 cd ve 2 m için E = 20 × cos ${deg}° = ${fmt(illuminance)} lx.`, effect],
    };
  },
};

/* ---------- 3. Küre: toplam akı sabit ---------- */
const sphere: FigureDef = {
  caption: "Yarıçapı büyüt. Kaynak aynı ışık şiddetiyle bütün yönlere yayar. Turuncu 1 m² parçanın kaynaktan görünen açıklığı küçülür.",
  alt: "Merkezde ışık kaynağı ve dışa doğru temsili ışınlar. Kesik çember küre kesiti. Turuncu yay ve iki kesik sınır, 1 metrekarelik küre parçasının kapladığı yönleri gösterir.",
  param: { label: "Küre yarıçapı r", min: 1, max: 3, step: 1, init: 1, unit: " m" },
  draw: (radiusM) => {
    const { solidAngleSr, halfAngleRad, totalLumens, patchLumens, illuminanceLux } = spherePhotometry(radiusM);
    const center = v(0, 0);
    const patchDirection = Math.PI / 4;
    const drawRadius = radiusM * 1.2;
    const point = (angle: number, radius: number): V => v(Math.cos(angle) * radius, Math.sin(angle) * radius);
    const arc = Array.from({ length: 17 }, (_, i) =>
      point(patchDirection + halfAngleRad * (i / 8 - 1), drawRadius),
    );
    const rays = Array.from({ length: 16 }, (_, i) => {
      const angle = i * Math.PI / 8;
      const crossesPatch = Math.abs(angle - patchDirection) <= halfAngleRad;
      return vec(point(angle, 0.38), point(angle, 3.9), { tone: crossesPatch ? "warn" : "muted", thin: true });
    });
    return {
      els: [
        ...rays,
        circle(center, drawRadius, { tone: "c", bold: true, dash: true }),
        seg(center, arc[0], { tone: "warn", dash: true }),
        seg(center, arc[arc.length - 1], { tone: "warn", dash: true }),
        poly(arc, { tone: "warn", open: true, bold: true, smooth: true }),
        txt(point(patchDirection, drawRadius + 0.45), `${spherePatchAreaM2} m² parça`, "ne", { tone: "warn", small: true, bold: true }),
        ball(center, 0.32, "a"),
        txt(v(-4.3, 4.4), " ", "c"),
        txt(v(6.3, -4.4), " ", "c"),
      ],
      readout: [
        `1 m² parça · ${fmt(solidAngleSr, 3)} sr · ${fmt(patchLumens)} lm.`,
        `Yüzeyde ${fmt(illuminanceLux)} lx. Bütün kürede ${fmt(totalLumens)} lm.`,
        `Kaynak ${sphereLuminousIntensityCd} cd. Çizgideki oklar ışın yönlerini temsil eder.`,
      ],
    };
  },
};

/* ---------- 4. Kaynak ve görünen cisim ---------- */
const seen: FigureDef = {
  caption:
    "İleri ile lambayı yak. Kitap ışık üretmez; lambadan gelen ışığın bir kısmı kitaptan yansıyıp göze ulaşınca kitap görülür. Göz ışık göndermez, ışık alır.",
  alt: "Solda tavandan sarkan lamba, ortada masa üstünde kitap, sağda göz. Lamba yanınca lambadan kitaba, kitaptan göze giden oklu ışınlar.",
  steps: ["Karanlık oda", "Lamba yanar", "Göze ulaşan ışık"],
  draw: (_v, step) => {
    const els: El[] = [];
    const lamp = v(-3, 3);
    const book = v(0, 0.3);
    const eye = v(3.4, 1.4);
    els.push(seg(v(-3, 4.2), lamp, { tone: "muted", thin: true }), ball(lamp, 0.4, step >= 1 ? "a" : "muted"));
    els.push(seg(v(-1.6, 0), v(1.6, 0), { tone: "ink", bold: true }), poly([v(-0.7, 0), v(0.7, 0), v(0.7, 0.45), v(-0.7, 0.45)], { tone: step >= 1 ? "c" : "muted", fill: step >= 1 ? "c" : "muted" }));
    els.push(txt(v(0, -0.25), "kitap (kaynak değil)", "s", { tone: "muted", small: true }));
    // Eye: almond outline with iris.
    els.push(poly([v(eye[0] - 0.55, eye[1]), v(eye[0], eye[1] + 0.32), v(eye[0] + 0.55, eye[1]), v(eye[0], eye[1] - 0.32)], { tone: "ink", smooth: true }), circle(eye, 0.17, { tone: "b", fill: "b" }));
    els.push(txt(v(eye[0], eye[1] - 0.5), "göz", "s", { tone: "ink", small: true }), txt(v(lamp[0] - 0.5, lamp[1]), "lamba (kaynak)", "w", { tone: step >= 1 ? "a" : "muted", small: true, bold: step >= 1 }));
    if (step >= 1) for (const dx of [-0.5, 0, 0.5]) els.push(vec(v(lamp[0] + 0.3, lamp[1] - 0.3), v(book[0] + dx, book[1] + 0.15), { tone: "a", thin: true }));
    if (step >= 2) els.push(vec(v(book[0] + 0.3, book[1] + 0.25), v(eye[0] - 0.6, eye[1] - 0.05), { tone: "c", bold: true }), txt(v(1.7, 1.3), "yansıyan ışık", "n", { tone: "c", small: true, bold: true }));
    els.push(txt(v(-5.6, 4.5), " ", "c"), txt(v(4.4, -0.8), " ", "c"));
    const rows: [string, string][] = [
      ["Lamba sönük: kitaba ışık gelmez, göze de yansıyan ışık ulaşmaz. Kitabın “beyaz” olduğunu bilmek onu görünür yapmaz.", "Işık kaynağı kendi ışığını üretir; kitap, masa, Ay gibi cisimler gelen ışığı yansıtarak görünür."],
      ["Lamba kaynaktır: ışığı her yöne yayar, bir kısmı kitaba ulaşır.", "Işın çizimi ışığın gittiği yönü gösteren bir modeldir, gerçek bir çizgi değildir."],
      ["Kitaptan yansıyan ışık göze ulaşınca kitap görülür.", "Saydam cam ışığı geçirir, buzlu cam saçarak geçirir, opak cisim geçirmez."],
    ];
    return { els, readout: rows[step] };
  },
};

export const physicsFiguresLight: Record<string, Record<string, FigureDef>> = {
  "isik-bilgisi": {
    ...mebiLampPhotometryFigures,
    ...mebiLightBeamDistanceFigures,
    ...mebiCrookesRadiometerFigures,
    "Kaynak olanla görüneni ayır": seen,
    [spherePhotometryTitle]: sphere,
    "Ters kareyi geometriden türet": inverse,
    "Açıyı yüzeyle değil normalle ölç": tilt,
  },
};
