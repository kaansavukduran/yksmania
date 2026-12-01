import { cyprusMapTitle, cyprusMapFigure } from "../cyprusMap346";
import { cyprusTimelineTitle, cyprusTimelineFigure } from "../cyprusTimeline345";
import { iranIraqMapTitle, iranIraqMapFigure } from "../iranIraqMap344";
import { regionalMapTitle, regionalMapFigure } from "../regionalMap343";
import {
  arabIsraeliTimelineTitle, arabIsraeliTimelineFigure, iranIraqTimelineTitle, iranIraqTimelineFigure,
} from "../regionalConflicts342";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";
import { pad } from "./physicsFigures058Kit";
import { electionProceduresFigure, electionProceduresTitle } from "../electionProcedures338";
import {
  postwarAlignmentFigure, postwarAlignmentTitle, postwarEconomyFigure, postwarEconomyTitle,
} from "../postwarPolicy339";
import {
  DEBT_TRANSITIONS235,
  FOREIGN_LANES235,
  FRONT_KINDS235,
  GLOBAL_END_DATE235,
  HISTORY_DATES235,
  INTERWAR_LANES235,
  MILLI_CONST_DATE235,
  MILLI_KINDS235,
  MILLI_TBMM_DATE235,
  PRINCIPLES235,
  SOCIO_AREAS235,
  TR_DECLARATION_DATE235,
  WW2_LANES235,
  crisisRelation235,
  debtStateAt235,
  foreignPhaseOf235,
  foreignRows235,
  foreignSection235,
  frontKindOf235,
  fronts235,
  frontsSection235,
  inkilapRows235,
  inkilapSection235,
  interwarEvents235,
  interwarSection235,
  milliAssemblyAt235,
  milliEvents235,
  milliSection235,
  socioEvents235,
  socioSection235,
  turkeyStatusAt235,
  ww2Events235,
  ww2Section235,
  ymdFrac235,
  type MilliKind235,
} from "../depth235";

/*
 * 0.235 TYT Tarih (son yedi ders) bölüm çizimleri. Kutulardaki adlar,
 * yıllar, türler ve okumalar tabloları üreten aynı depth235 verilerinden
 * gelir. Zaman şeritleri yıllarla (ve gün–ay–yıl kesriyle) orantılıdır;
 * cephe sınıflaması ve Atatürk ilkeleri matrisi şematiktir. Adım değiştirmek
 * öğrenme kaydı üretmez.
 */

const check235 = (ok: boolean, claim: string) => {
  if (!ok) throw new Error(`depthFigures235: ${claim}`);
};
const D = HISTORY_DATES235;
const box = (x: number, y: number, w: number, h: number, on: boolean, tone: "a" | "b" = "a"): El =>
  poly([v(x, y), v(x + w, y), v(x + w, y + h), v(x, y + h)], on ? { tone, fill: tone, bold: true } : { tone: "muted", thin: true });

/* ---------- 1 · Değişen sosyoekonomik hayat: alanlar ve dış borç bandı ---------- */

const SY0 = 1825;
const SY1 = 1920;
const SXS = 0.105;
const SLANE = 1.15;
const sx = (year: number) => (year - SY0) * SXS;
const sLane = (i: number) => -i * SLANE;
const SBAND_Y = sLane(SOCIO_AREAS235.length - 1) - 1.3;
const S_AXIS = SBAND_Y - 1.25;
const socioBandSegments = [
  { from: SY0, to: D[DEBT_TRANSITIONS235[0].key], state: debtStateAt235(SY0) },
  ...DEBT_TRANSITIONS235.map((e, i) => ({
    from: D[e.key],
    to: i + 1 < DEBT_TRANSITIONS235.length ? D[DEBT_TRANSITIONS235[i + 1].key] : SY1,
    state: e.state,
  })),
];
const SOCIO_TICKS = [D.sayim1831, D.disBorc, D.duyunUmumiye, D.tesvikSanayi] as const;
check235(socioEvents235.every((e) => D[e.key] > SY0 && D[e.key] < SY1), "bütün sosyoekonomik yıllar şerit içinde kalmalı");
check235(socioBandSegments.every((s) => s.to > s.from), "dış borç bandının her parçası pozitif uzunlukta olmalı");

const socioFigure: FigureDef = {
  caption: "Yatay eksen yıllarla orantılıdır. Üstteki dört şerit dönüşüm alanını, alttaki bant o yıllardaki dış borç durumunu gösterir: ince çizgi borç öncesi, dolu birinci bant borç başlangıcı, kesik çizgi ödeme krizi, kalın ikinci bant alacaklı gelir denetimidir.",
  alt: `${socioEvents235.length} adım, ${D.sayim1831}–${D.tesvikSanayi}. ${socioEvents235.map((e) => `${D[e.key]} ${e.name}: ${e.area}; ${debtStateAt235(D[e.key])}`).join(". ")}.`,
  steps: socioEvents235.map((e) => `${D[e.key]} ${e.short}`),
  draw: (_value, step) => {
    const e = socioEvents235[step];
    const year = D[e.key];
    const els: El[] = [];
    SOCIO_AREAS235.forEach((a, i) => {
      const on = a === e.area;
      els.push(
        seg(v(0, sLane(i)), v(sx(SY1), sLane(i)), { tone: on ? "ink" : "muted", thin: !on, dash: !on }),
        txt(v(-0.25, sLane(i)), a, "w", { small: true, bold: on, tone: on ? "ink" : "muted" }),
      );
    });
    for (const x of socioEvents235) {
      if (x === e) continue;
      els.push(circle(v(sx(D[x.key]), sLane(SOCIO_AREAS235.indexOf(x.area))), 0.08, { tone: "muted", fill: "muted" }));
    }
    const px = sx(year);
    const py = sLane(SOCIO_AREAS235.indexOf(e.area));
    const labelAt = px > sx(SY1) - 2.4 ? "nw" : px < 1.8 ? "ne" : "n";
    els.push(
      circle(v(px, py), 0.16, { tone: "a", fill: "a", bold: true }),
      seg(v(px, py + 0.22), v(px, sLane(0) + 0.72), { tone: "a", thin: true, dash: true }),
      txt(v(px, sLane(0) + 0.86), `${year} ${e.short}`, labelAt, { small: true, bold: true, tone: "ink" }),
      txt(v(-0.25, SBAND_Y), "Dış borç", "w", { small: true, bold: true, tone: "ink" }),
    );
    for (const s of socioBandSegments) {
      const isDebt = s.state === "Dış borç ve faiz yükü";
      const isCrisis = s.state === "Ödeme güçlüğü";
      const isControl = s.state === "Alacaklı gelir denetimi";
      els.push(
        seg(v(sx(s.from), SBAND_Y), v(sx(s.to), SBAND_Y), {
          tone: isControl ? "b" : isCrisis ? "warn" : isDebt ? "a" : "muted",
          bold: isDebt || isCrisis || isControl,
          thin: !isDebt && !isCrisis && !isControl,
          dash: isCrisis,
        }),
      );
    }
    els.push(
      seg(v(px, py - 0.22), v(px, SBAND_Y + 0.16), { tone: "a", thin: true, dash: true }),
      circle(v(px, SBAND_Y), 0.12, { tone: "a", fill: "a" }),
      seg(v(0, S_AXIS), v(sx(SY1), S_AXIS), { tone: "ink", thin: true }),
    );
    for (const y of SOCIO_TICKS) {
      els.push(
        seg(v(sx(y), S_AXIS - 0.1), v(sx(y), S_AXIS + 0.1), { tone: "ink", thin: true }),
        txt(v(sx(y), S_AXIS - 0.5), String(y), "c", { small: true, soft: true, tone: "muted" }),
      );
    }
    return {
      els: [...els, ...pad(-0.5, 1.9, sx(SY1) + 0.6, S_AXIS - 0.9)],
      readout: [
        `${year} · ${e.name} · ${e.area}.`,
        `Mekanizma (ders): ${e.mechanism}.`,
        `O yıl dış borç durumu: ${debtStateAt235(year)}.`,
      ],
    };
  },
};

/* ---------- 2 · I. Dünya Savaşı cepheleri: yedi cephe → üç tür ---------- */

const FW = 5.1;
const FH = 0.74;
const FG = 0.24;
const KX = FW + 1.8;
const KW = 4.3;
const KH = 1.05;
const KG = 0.85;
const fRowY = (i: number) => -i * (FH + FG);
const F_STACK_H = (fronts235.length - 1) * (FH + FG) + FH;
const K_STACK_H = (FRONT_KINDS235.length - 1) * (KH + KG) + KH;
const K_TOP_SHIFT = -(F_STACK_H - K_STACK_H) / 2;
const kRowY = (i: number) => K_TOP_SHIFT - i * (KH + KG);
check235(fronts235.every((f) => FRONT_KINDS235.includes(frontKindOf235(f))), "her cephe üç türden birine gitmeli");

const frontsFigure: FigureDef = {
  caption: "Soldaki kutular I. Dünya Savaşı cepheleridir; sağdaki üç kutu sınır ve harekât yönünden çıkan cephe türleridir. Seçilen cepheden ok kendi türüne gider.",
  alt: `${fronts235.length} adım. ${fronts235.map((f) => `${f.name}: ${frontKindOf235(f)}; ${f.opponent}`).join(". ")}.`,
  steps: fronts235.map((f) => f.short),
  draw: (_value, step) => {
    const f = fronts235[step];
    const kind = frontKindOf235(f);
    const kindIdx = FRONT_KINDS235.indexOf(kind);
    const els: El[] = [];
    fronts235.forEach((x, i) => {
      const on = x === f;
      els.push(
        box(0, fRowY(i), FW, FH, on, "a"),
        txt(v(FW / 2, fRowY(i) + FH / 2), x.short, "c", { small: true, bold: on, tone: on ? "ink" : "muted" }),
      );
    });
    FRONT_KINDS235.forEach((k, i) => {
      const on = i === kindIdx;
      els.push(
        box(KX, kRowY(i), KW, KH, on, "b"),
        txt(v(KX + KW / 2, kRowY(i) + KH / 2), k, "c", { small: true, bold: on, tone: on ? "ink" : "muted" }),
      );
    });
    els.push(vec(v(FW, fRowY(step) + FH / 2), v(KX, kRowY(kindIdx) + KH / 2), { tone: "b", bold: true }));
    return {
      els: [...els, ...pad(-0.4, FH + 0.4, KX + KW + 0.4, fRowY(fronts235.length - 1) - 0.4)],
      readout: [
        `${f.name} · tür: ${kind} · karşı taraf: ${f.opponent}.`,
        `Hedef veya odak (ders): ${f.goal}.`,
        `Öne çıkan evre veya sonuç: ${f.phase}.`,
      ],
    };
  },
};

/* ---------- 3 · Millî Mücadele: gün–ay–yıl şeridi ve meclis bandı ---------- */

const MILLI_LANE_SHORT: Record<MilliKind235, string> = {
  Örgütlenme: "Örgütlenme",
  "Egemenlik kurumu": "Egemenlik",
  "Askerî muharebe": "Muharebe",
  "Diplomatik belge": "Diplomasi",
};
const MY0 = 1919.0;
const MY1 = 1924.0;
const MXS = 2.0;
const MLANE = 1.15;
const mx = (t: number) => (t - MY0) * MXS;
const mLane = (i: number) => -i * MLANE;
const MBAND_Y = mLane(MILLI_KINDS235.length - 1) - 1.3;
const M_AXIS = MBAND_Y - 1.25;
const TBMM_T = ymdFrac235(MILLI_TBMM_DATE235);
const CONST_T = ymdFrac235(MILLI_CONST_DATE235);
const MILLI_TICKS = [D.milliBaslangic, D.tbmmAcilis, D.teskilatEsasiye, D.buyukTaarruz, D.lozanBaris] as const;
check235(milliEvents235.every((e) => ymdFrac235(e.date) > MY0 && ymdFrac235(e.date) < MY1), "Millî Mücadele olayları şerit içinde kalmalı");

const milliFigure: FigureDef = {
  caption: "Yatay eksen gün–ay–yıl sırasıyla orantılıdır. Üstteki dört şerit olay türünü, alttaki bant meclis evresini gösterir: ince çizgi TBMM öncesi, orta bant TBMM açık (anayasa öncesi), kalın son bant 1921 Anayasası sonrasıdır.",
  alt: `${milliEvents235.length} adım, ${D.milliBaslangic}–${D.lozanBaris}. ${milliEvents235.map((e) => `${e.dateLabel} ${e.name}: ${e.kind}; ${milliAssemblyAt235(e.date)}`).join(". ")}.`,
  steps: milliEvents235.map((e) => `${e.date.year} ${e.short}`),
  draw: (_value, step) => {
    const e = milliEvents235[step];
    const t = ymdFrac235(e.date);
    const els: El[] = [];
    MILLI_KINDS235.forEach((k, i) => {
      const on = k === e.kind;
      els.push(
        seg(v(0, mLane(i)), v(mx(MY1), mLane(i)), { tone: on ? "ink" : "muted", thin: !on, dash: !on }),
        txt(v(-0.25, mLane(i)), MILLI_LANE_SHORT[k], "w", { small: true, bold: on, tone: on ? "ink" : "muted" }),
      );
    });
    for (const x of milliEvents235) {
      if (x === e) continue;
      els.push(circle(v(mx(ymdFrac235(x.date)), mLane(MILLI_KINDS235.indexOf(x.kind))), 0.08, { tone: "muted", fill: "muted" }));
    }
    const px = mx(t);
    const py = mLane(MILLI_KINDS235.indexOf(e.kind));
    const labelAt = px > mx(MY1) - 2.4 ? "nw" : px < 1.8 ? "ne" : "n";
    els.push(
      circle(v(px, py), 0.16, { tone: "a", fill: "a", bold: true }),
      seg(v(px, py + 0.22), v(px, mLane(0) + 0.72), { tone: "a", thin: true, dash: true }),
      txt(v(px, mLane(0) + 0.86), `${e.date.year} ${e.short}`, labelAt, { small: true, bold: true, tone: "ink" }),
      txt(v(-0.25, MBAND_Y), "Meclis", "w", { small: true, bold: true, tone: "ink" }),
      seg(v(mx(MY0), MBAND_Y), v(mx(TBMM_T), MBAND_Y), { tone: "muted", thin: true }),
      seg(v(mx(TBMM_T), MBAND_Y), v(mx(CONST_T), MBAND_Y), { tone: "a", bold: true }),
      seg(v(mx(CONST_T), MBAND_Y), v(mx(MY1), MBAND_Y), { tone: "b", bold: true }),
      seg(v(px, py - 0.22), v(px, MBAND_Y + 0.16), { tone: "a", thin: true, dash: true }),
      circle(v(px, MBAND_Y), 0.12, { tone: "a", fill: "a" }),
      seg(v(0, M_AXIS), v(mx(MY1), M_AXIS), { tone: "ink", thin: true }),
    );
    for (const y of MILLI_TICKS) {
      els.push(
        seg(v(mx(y), M_AXIS - 0.1), v(mx(y), M_AXIS + 0.1), { tone: "ink", thin: true }),
        txt(v(mx(y), M_AXIS - 0.5), String(y), "c", { small: true, soft: true, tone: "muted" }),
      );
    }
    return {
      els: [...els, ...pad(-0.5, 1.9, mx(MY1) + 0.6, M_AXIS - 0.9)],
      readout: [
        `${e.dateLabel} · ${e.name} · ${e.kind}.`,
        `Ayırt edici nitelik (ders): ${e.feature}.`,
        `Meclis ve anayasa durumu: ${milliAssemblyAt235(e.date)}.`,
      ],
    };
  },
};

/* ---------- 4 · Atatürkçülük ve Türk inkılabı: sekiz adım → altı ilke ---------- */

const IW_L = 4.9;
const IH_L = 0.72;
const IG_L = 0.22;
const IX_R = IW_L + 1.9;
const IW_R = 4.2;
const IH_R = 0.82;
const IG_R = 0.42;
const iLeftY = (i: number) => -i * (IH_L + IG_L);
const I_LEFT_H = (inkilapRows235.length - 1) * (IH_L + IG_L) + IH_L;
const I_RIGHT_H = (PRINCIPLES235.length - 1) * (IH_R + IG_R) + IH_R;
const I_RIGHT_SHIFT = -(I_LEFT_H - I_RIGHT_H) / 2;
const iRightY = (i: number) => I_RIGHT_SHIFT - i * (IH_R + IG_R);
check235(inkilapRows235.every((r) => r.principles.every((p) => PRINCIPLES235.includes(p))), "her inkılap ilkesi altı ilke içinde olmalı");

const inkilapFigure: FigureDef = {
  caption: "Sol sütunda tarih sırasıyla sekiz düzenleme, sağ sütunda altı Atatürk ilkesi yer alır. Seçilen düzenlemeden ilişkili bütün ilkelere ok gider; bir düzenleme birden çok ilkeyle bağlanabilir.",
  alt: `${inkilapRows235.length} adım, ${D.saltanatKaldirildi}–${D.ilkelerAnayasa}. ${inkilapRows235.map((r) => `${D[r.key]} ${r.short}: ${r.principles.join(", ")}`).join(". ")}.`,
  steps: inkilapRows235.map((r) => `${D[r.key]} ${r.short}`),
  maxHeight: 540,
  draw: (_value, step) => {
    const r = inkilapRows235[step];
    const els: El[] = [];
    inkilapRows235.forEach((x, i) => {
      const on = x === r;
      els.push(
        box(0, iLeftY(i), IW_L, IH_L, on, "a"),
        txt(v(IW_L / 2, iLeftY(i) + IH_L / 2), `${D[x.key]} ${x.short}`, "c", { small: true, bold: on, tone: on ? "ink" : "muted" }),
      );
    });
    PRINCIPLES235.forEach((p, i) => {
      const on = r.principles.includes(p);
      els.push(
        box(IX_R, iRightY(i), IW_R, IH_R, on, "b"),
        txt(v(IX_R + IW_R / 2, iRightY(i) + IH_R / 2), p, "c", { small: true, bold: on, tone: on ? "ink" : "muted" }),
      );
      if (on) els.push(vec(v(IW_L, iLeftY(step) + IH_L / 2), v(IX_R, iRightY(i) + IH_R / 2), { tone: "b", bold: true }));
    });
    return {
      els: [...els, ...pad(-0.4, IH_L + 0.4, IX_R + IW_R + 0.4, iLeftY(inkilapRows235.length - 1) - 0.4)],
      readout: [
        `${D[r.key]} · ${r.name} · ${r.area}.`,
        `İlişkili ilkeler: ${r.principles.join(", ")}.`,
        `Kapsam sınırı (ders): ${r.limit}.`,
      ],
    };
  },
};

/* ---------- 5 · İki savaş arası dış politika: üç şerit ve 1930/1938 bandı ---------- */

const FY0 = 1924;
const FY1 = 1941;
const FXS = 0.6;
const FLANE = 1.2;
const fx = (year: number) => (year - FY0) * FXS;
const fLane = (i: number) => -i * FLANE;
const FBAND_Y = fLane(FOREIGN_LANES235.length - 1) - 1.35;
const F_AXIS = FBAND_Y - 1.25;
const FOREIGN_TICKS = [D.ankara1926, D.mubadele1930, D.balkanAntanti, D.hatayDevleti] as const;
check235(foreignRows235.every((r) => D[r.key] > FY0 && D[r.key] < FY1), "dış politika yılları şerit içinde kalmalı");

const foreignFigure: FigureDef = {
  caption: "Yatay eksen yıllarla orantılıdır. Üç şerit konuyu, alttaki bant dönem eksenini gösterir: ince çizgi 1930’a kadar Lozan’dan kalan sorunlar, orta bant 1930–1938 güvenlik ve iş birliği, kalın son bant 1938 sonrası tamamlanmadır.",
  alt: `${foreignRows235.length} adım, ${D.ankara1926}–${D.hatayKatilim}. ${foreignRows235.map((r) => `${D[r.key]} ${r.name}: ${r.parties}; ${foreignPhaseOf235(D[r.key])}`).join(". ")}.`,
  steps: foreignRows235.map((r) => `${D[r.key]} ${r.short}`),
  draw: (_value, step) => {
    const r = foreignRows235[step];
    const year = D[r.key];
    const els: El[] = [];
    FOREIGN_LANES235.forEach((l, i) => {
      const on = l === r.lane;
      els.push(
        seg(v(0, fLane(i)), v(fx(FY1), fLane(i)), { tone: on ? "ink" : "muted", thin: !on, dash: !on }),
        txt(v(-0.25, fLane(i)), l, "w", { small: true, bold: on, tone: on ? "ink" : "muted" }),
      );
    });
    for (const x of foreignRows235) {
      if (x === r) continue;
      els.push(circle(v(fx(D[x.key]), fLane(FOREIGN_LANES235.indexOf(x.lane))), 0.08, { tone: "muted", fill: "muted" }));
    }
    const px = fx(year);
    const py = fLane(FOREIGN_LANES235.indexOf(r.lane));
    const labelAt = px > fx(FY1) - 2.4 ? "nw" : px < 1.8 ? "ne" : "n";
    els.push(
      circle(v(px, py), 0.16, { tone: "a", fill: "a", bold: true }),
      seg(v(px, py + 0.22), v(px, fLane(0) + 0.72), { tone: "a", thin: true, dash: true }),
      txt(v(px, fLane(0) + 0.86), `${year} ${r.short}`, labelAt, { small: true, bold: true, tone: "ink" }),
      txt(v(-0.25, FBAND_Y), "Dönem", "w", { small: true, bold: true, tone: "ink" }),
      seg(v(fx(FY0), FBAND_Y), v(fx(D.mubadele1930), FBAND_Y), { tone: "muted", thin: true }),
      seg(v(fx(D.mubadele1930), FBAND_Y), v(fx(D.hatayDevleti), FBAND_Y), { tone: "a", bold: true }),
      seg(v(fx(D.hatayDevleti), FBAND_Y), v(fx(FY1), FBAND_Y), { tone: "b", bold: true }),
      seg(v(fx(D.hatayDevleti), FBAND_Y - 0.16), v(fx(D.hatayDevleti), FBAND_Y + 0.16), { tone: "ink", thin: true }),
      seg(v(px, py - 0.22), v(px, FBAND_Y + 0.16), { tone: "a", thin: true, dash: true }),
      circle(v(px, FBAND_Y), 0.12, { tone: "a", fill: "a" }),
      seg(v(0, F_AXIS), v(fx(FY1), F_AXIS), { tone: "ink", thin: true }),
    );
    for (const y of FOREIGN_TICKS) {
      els.push(
        seg(v(fx(y), F_AXIS - 0.1), v(fx(y), F_AXIS + 0.1), { tone: "ink", thin: true }),
        txt(v(fx(y), F_AXIS - 0.5), String(y), "c", { small: true, soft: true, tone: "muted" }),
      );
    }
    return {
      els: [...els, ...pad(-0.5, 1.9, fx(FY1) + 0.6, F_AXIS - 0.9)],
      readout: [
        `${year} · ${r.name} · ${r.parties}.`,
        `Sonuç ve sınır (ders): ${r.outcome}.`,
        `Dönem ekseni: ${foreignPhaseOf235(year)}.`,
      ],
    };
  },
};

/* ---------- 6 · Küresel savaşlar arası dünya: üç alan ve 1929 eşiği ---------- */

const GY0 = 1916;
const GY1 = 1936;
const GXS = 0.52;
const GLANE = 1.2;
const gx = (year: number) => (year - GY0) * GXS;
const gLane = (i: number) => -i * GLANE;
const GBAND_Y = gLane(INTERWAR_LANES235.length - 1) - 1.35;
const G_AXIS = GBAND_Y - 1.25;
const INTERWAR_TICKS = [D.milletlerCemiyeti, D.locarno, D.bunalim1929, D.hitler] as const;
check235(interwarEvents235.every((e) => D[e.key] > GY0 && D[e.key] < GY1), "küresel kırılma yılları şerit içinde kalmalı");

const interwarFigure: FigureDef = {
  caption: "Yatay eksen yıllarla orantılıdır. Üç şerit alanı, alttaki bant 1929 bunalımı eşiğini gösterir: ince çizgi bunalım öncesi, kesik uyarı çizgisi 1929 sonrasıdır. Mussolini (1922) ve üç diplomasi adımı eşiğin solundadır.",
  alt: `${interwarEvents235.length} adım, ${D.rusya1917}–${D.hitler}. ${interwarEvents235.map((e) => `${D[e.key]} ${e.name}: ${e.lane}; ${crisisRelation235(D[e.key])}`).join(". ")}.`,
  steps: interwarEvents235.map((e) => `${D[e.key]} ${e.short}`),
  draw: (_value, step) => {
    const e = interwarEvents235[step];
    const year = D[e.key];
    const els: El[] = [];
    INTERWAR_LANES235.forEach((l, i) => {
      const on = l === e.lane;
      els.push(
        seg(v(0, gLane(i)), v(gx(GY1), gLane(i)), { tone: on ? "ink" : "muted", thin: !on, dash: !on }),
        txt(v(-0.25, gLane(i)), l, "w", { small: true, bold: on, tone: on ? "ink" : "muted" }),
      );
    });
    for (const x of interwarEvents235) {
      if (x === e) continue;
      els.push(circle(v(gx(D[x.key]), gLane(INTERWAR_LANES235.indexOf(x.lane))), 0.08, { tone: "muted", fill: "muted" }));
    }
    const px = gx(year);
    const py = gLane(INTERWAR_LANES235.indexOf(e.lane));
    const labelAt = px > gx(GY1) - 2.4 ? "nw" : px < 1.8 ? "ne" : "n";
    els.push(
      circle(v(px, py), 0.16, { tone: "a", fill: "a", bold: true }),
      seg(v(px, py + 0.22), v(px, gLane(0) + 0.72), { tone: "a", thin: true, dash: true }),
      txt(v(px, gLane(0) + 0.86), `${year} ${e.short}`, labelAt, { small: true, bold: true, tone: "ink" }),
      txt(v(-0.25, GBAND_Y), `${D.bunalim1929} eşiği`, "w", { small: true, bold: true, tone: "ink" }),
      seg(v(gx(GY0), GBAND_Y), v(gx(D.bunalim1929), GBAND_Y), { tone: "muted", thin: true }),
      seg(v(gx(D.bunalim1929), GBAND_Y), v(gx(GY1), GBAND_Y), { tone: "warn", bold: true, dash: true }),
      seg(v(gx(D.bunalim1929), GBAND_Y - 0.16), v(gx(D.bunalim1929), GBAND_Y + 0.16), { tone: "warn", bold: true }),
      seg(v(px, py - 0.22), v(px, GBAND_Y + 0.16), { tone: "a", thin: true, dash: true }),
      circle(v(px, GBAND_Y), 0.12, { tone: "a", fill: "a" }),
      seg(v(0, G_AXIS), v(gx(GY1), G_AXIS), { tone: "ink", thin: true }),
    );
    for (const y of INTERWAR_TICKS) {
      els.push(
        seg(v(gx(y), G_AXIS - 0.1), v(gx(y), G_AXIS + 0.1), { tone: "ink", thin: true }),
        txt(v(gx(y), G_AXIS - 0.5), String(y), "c", { small: true, soft: true, tone: "muted" }),
      );
    }
    return {
      els: [...els, ...pad(-0.5, 1.9, gx(GY1) + 0.6, G_AXIS - 0.9)],
      readout: [
        `${year} · ${e.name} · ${e.lane}.`,
        `Ayırt edici kanıt (ders): ${e.feature}.`,
        `Konum: ${crisisRelation235(year)} · sınır: ${e.limit}.`,
      ],
    };
  },
};

/* ---------- 7 · II. Dünya Savaşı ve sonrası: dört ölçek ve Türkiye bandı ---------- */

const WY0 = 1939.0;
const WY1 = 1946.5;
const WXS = 1.38;
const WLANE = 1.15;
const wx = (t: number) => (t - WY0) * WXS;
const wLane = (i: number) => -i * WLANE;
const WBAND_Y = wLane(WW2_LANES235.length - 1) - 1.3;
const W_AXIS = WBAND_Y - 1.25;
const DECL_T = ymdFrac235(TR_DECLARATION_DATE235);
const END_T = ymdFrac235(GLOBAL_END_DATE235);
const WW2_TICKS = [D.polonya1939, D.pearlHarbor, D.adanaKahire, D.bm1945] as const;
check235(ww2Events235.every((e) => ymdFrac235(e.date) > WY0 && ymdFrac235(e.date) < WY1), "II. Dünya Savaşı olayları şerit içinde kalmalı");

const ww2Figure: FigureDef = {
  caption: "Yatay eksen gün–ay–yıl sırasıyla orantılıdır. Üstteki dört şerit ölçeği, alttaki bant Türkiye’nin konumunu gösterir: ince çizgi çatışma ve ilan öncesi, orta bant 23 Şubat 1945 hukuki ilanı (fiilî muharebe yok), kalın son bant savaş sonrası geçiştir.",
  alt: `${ww2Events235.length} adım, ${D.polonya1939}–${D.bm1945}. ${ww2Events235.map((e) => `${e.dateLabel} ${e.name}: ${e.lane}; ${turkeyStatusAt235(e.date)}`).join(". ")}.`,
  steps: ww2Events235.map((e) => `${e.date.year} ${e.short}`),
  draw: (_value, step) => {
    const e = ww2Events235[step];
    const t = ymdFrac235(e.date);
    const els: El[] = [];
    WW2_LANES235.forEach((l, i) => {
      const on = l === e.lane;
      els.push(
        seg(v(0, wLane(i)), v(wx(WY1), wLane(i)), { tone: on ? "ink" : "muted", thin: !on, dash: !on }),
        txt(v(-0.25, wLane(i)), l, "w", { small: true, bold: on, tone: on ? "ink" : "muted" }),
      );
    });
    for (const x of ww2Events235) {
      if (x === e) continue;
      els.push(circle(v(wx(ymdFrac235(x.date)), wLane(WW2_LANES235.indexOf(x.lane))), 0.08, { tone: "muted", fill: "muted" }));
    }
    const px = wx(t);
    const py = wLane(WW2_LANES235.indexOf(e.lane));
    const labelAt = px > wx(WY1) - 2.4 ? "nw" : px < 1.8 ? "ne" : "n";
    els.push(
      circle(v(px, py), 0.16, { tone: "a", fill: "a", bold: true }),
      seg(v(px, py + 0.22), v(px, wLane(0) + 0.72), { tone: "a", thin: true, dash: true }),
      txt(v(px, wLane(0) + 0.86), `${e.date.year} ${e.short}`, labelAt, { small: true, bold: true, tone: "ink" }),
      txt(v(-0.25, WBAND_Y), "Türkiye", "w", { small: true, bold: true, tone: "ink" }),
      seg(v(wx(WY0), WBAND_Y), v(wx(DECL_T), WBAND_Y), { tone: "muted", thin: true }),
      seg(v(wx(DECL_T), WBAND_Y), v(wx(END_T), WBAND_Y), { tone: "a", bold: true }),
      seg(v(wx(END_T), WBAND_Y), v(wx(WY1), WBAND_Y), { tone: "b", bold: true }),
      seg(v(px, py - 0.22), v(px, WBAND_Y + 0.16), { tone: "a", thin: true, dash: true }),
      circle(v(px, WBAND_Y), 0.12, { tone: "a", fill: "a" }),
      seg(v(0, W_AXIS), v(wx(WY1), W_AXIS), { tone: "ink", thin: true }),
    );
    for (const y of WW2_TICKS) {
      els.push(
        seg(v(wx(y), W_AXIS - 0.1), v(wx(y), W_AXIS + 0.1), { tone: "ink", thin: true }),
        txt(v(wx(y), W_AXIS - 0.5), String(y), "c", { small: true, soft: true, tone: "muted" }),
      );
    }
    return {
      els: [...els, ...pad(-0.5, 1.9, wx(WY1) + 0.6, W_AXIS - 0.9)],
      readout: [
        `${e.dateLabel} · ${e.name} · ${e.lane}.`,
        `Ayırt edici kapsam (ders): ${e.detail}.`,
        `Türkiye’nin konumu: ${turkeyStatusAt235(e.date)}.`,
      ],
    };
  },
};

/* ---------- Dışa aktarım ---------- */

export const depthFigures235: Record<string, Record<string, FigureDef>> = {
  "degisen-sosyoekonomik-hayat": { [socioSection235.title]: socioFigure },
  "yirminci-yuzyil-baslarinda-osmanli": { [frontsSection235.title]: frontsFigure },
  "milli-mucadele": { [milliSection235.title]: milliFigure },
  "ataturkculuk-inkilap": { [inkilapSection235.title]: inkilapFigure },
  "iki-savas-arasi-turkiye-dunya": { [foreignSection235.title]: foreignFigure },
  "kuresel-savaslar-arasinda-turkiye-dunya": { [interwarSection235.title]: interwarFigure },
  "ikinci-dunya-savasi-sonrasi": {
    [ww2Section235.title]: ww2Figure,
    [electionProceduresTitle]: electionProceduresFigure,
    [postwarAlignmentTitle]: postwarAlignmentFigure,
    [postwarEconomyTitle]: postwarEconomyFigure,
    [arabIsraeliTimelineTitle]: arabIsraeliTimelineFigure,
    [iranIraqTimelineTitle]: iranIraqTimelineFigure,
    [regionalMapTitle]: regionalMapFigure,
    [iranIraqMapTitle]: iranIraqMapFigure,
    [cyprusTimelineTitle]: cyprusTimelineFigure,
    [cyprusMapTitle]: cyprusMapFigure,
  },
};
