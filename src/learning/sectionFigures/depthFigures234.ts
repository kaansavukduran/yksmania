import { poly, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";
import { kayseriClimateFigure, kayseriClimateTitle, mgmClimateFigure, mgmClimateTitle, seasonalClimateFigure, seasonalClimateTitle } from "../mgmClimateNormals334";
import { rect } from "./mathFigures060TytKit";
import { pad } from "./physicsFigures058Kit";
import {
  SPHERES234, boundaryRows234, climateRows234, climateSection234, dogaInsanSection234, geoInquiryRows234,
  internalForceRows234, internalSection234, num234, tectonicSection234, turkeyClimateSection234, turkeyProfiles234,
} from "../depth234";

/*
 * 0.234 TYT Coğrafya tablo bölümlerinin çizimleri. Bütün kutular, çubuklar,
 * eşikler ve okumalar tabloyu üreten aynı depth234 verilerinden gelir.
 * Şematik kesitler ölçekli değildir; adım değiştirmek öğrenme kaydı üretmez.
 */

const check234 = (ok: boolean, claim: string) => {
  if (!ok) throw new Error(`depthFigures234: ${claim}`);
};
const box = (x: number, y: number, w: number, h: number, s: { tone: Tone; on?: boolean; dash?: boolean }): El =>
  poly([v(x, y), v(x + w, y), v(x + w, y + h), v(x, y + h)], s.on ? { tone: s.tone, fill: s.tone, bold: true } : { tone: s.tone, thin: true, dash: s.dash });
const deg = (x: number, digits = 1) => `${num234(x, digits)} °C`;

/* ---------- 1 · Doğa ve insan: beş ortamdan bölüm ve alt dala ---------- */

const G_LW = 3.0;
const G_BH = 0.8;
const G_PITCH = 1.02;
const G_RX = 4.9;
const G_RW = 5.9;
const G_BRANCH_Y = -2.95;
const G_BRANCH_H = 1.2;
const G_BRANCH_MID = G_BRANCH_Y + G_BRANCH_H / 2;

check234(geoInquiryRows234.every((r) => r.short.length <= 16), "kısa soru adları alt kutuya sığmalı");
check234(geoInquiryRows234.every((r) => r.branch.length <= 20), "alt dal adları sağ kutuya sığmalı");

const dogaInsanFigure: FigureDef = {
  caption: "Solda dört doğal ortam ve beşerî ortam yer alır: dolu kutu birincil ortamı, vurgulu çerçeveli kutular birlikte etkileşen ortamları gösterir. Oklar bu ortamların seçilen araştırma sorusunda hangi coğrafya bölümüne ve öncelikli alt dala bağlandığını gösterir.",
  alt: `Sekiz adımlı ortam–alt dal şeması. ${geoInquiryRows234.map((r) => `${r.short}: birincil ${r.primarySphere}, etkileşen ${r.interacting.join(", ")} → ${r.division} / ${r.branch}`).join("; ")}.`,
  steps: geoInquiryRows234.map((r) => r.short),
  draw: (_value, step) => {
    const cur = geoInquiryRows234[step];
    const divTone: Tone = cur.division === "Fiziki" ? "a" : "c";
    const els: El[] = [
      txt(v(G_LW / 2, 0.42), "Ortamlar", "c", { small: true, tone: "muted" }),
      txt(v(G_RX + G_RW / 2, 0.42), "Bölüm ve alt dal", "c", { small: true, tone: "muted" }),
    ];

    SPHERES234.forEach((sp, i) => {
      const yTop = -i * G_PITCH;
      const yBot = yTop - G_BH;
      const yMid = (yTop + yBot) / 2;
      const isPrimary = cur.primarySphere === sp;
      const isInter = cur.interacting.includes(sp);
      els.push(
        box(0, yBot, G_LW, G_BH, { tone: isPrimary ? "a" : isInter ? "b" : "muted", on: isPrimary }),
        txt(v(G_LW / 2, yMid), sp, "c", { small: true, bold: isPrimary || isInter, tone: isPrimary || isInter ? "ink" : "muted" }),
      );
      if (isPrimary) {
        els.push(vec(v(G_LW, yMid), v(G_RX, G_BRANCH_MID), { tone: "a", bold: true }));
      } else if (isInter) {
        els.push(vec(v(G_LW, yMid), v(G_RX, G_BRANCH_MID), { tone: "b", dash: true, thin: true }));
      }
    });

    const halfW = (G_RW - 0.3) / 2;
    els.push(
      box(G_RX, -G_BH, halfW, G_BH, { tone: cur.division === "Fiziki" ? "a" : "muted", on: cur.division === "Fiziki" }),
      txt(v(G_RX + halfW / 2, -G_BH / 2), "Fiziki", "c", { small: true, bold: cur.division === "Fiziki", tone: cur.division === "Fiziki" ? "ink" : "muted" }),
      box(G_RX + halfW + 0.3, -G_BH, halfW, G_BH, { tone: cur.division === "Beşerî" ? "c" : "muted", on: cur.division === "Beşerî" }),
      txt(v(G_RX + halfW + 0.3 + halfW / 2, -G_BH / 2), "Beşerî", "c", { small: true, bold: cur.division === "Beşerî", tone: cur.division === "Beşerî" ? "ink" : "muted" }),
      box(G_RX, G_BRANCH_Y, G_RW, G_BRANCH_H, { tone: divTone, on: true }),
      txt(v(G_RX + G_RW / 2, G_BRANCH_MID), cur.branch, "c", { small: true, bold: true, tone: "ink" }),
      box(G_RX, -4.65, G_RW, 0.9, { tone: "muted" }),
      txt(v(G_RX + G_RW / 2, -4.2), cur.short, "c", { small: true, bold: true, tone: "ink" }),
    );

    const bottom = -(SPHERES234.length - 1) * G_PITCH - G_BH;
    return {
      els: [...els, ...pad(-0.4, 0.8, G_RX + G_RW + 0.4, bottom - 0.35)],
      legend: [
        { code: "■", label: "birincil ortam", tone: "a" },
        { code: "▭", label: "etkileşen ortam", tone: "b" },
      ],
      readout: [
        `Soru: ${cur.question}.`,
        `Birincil ortam: ${cur.primarySphere} · etkileşenler: ${cur.interacting.join(", ")}.`,
        `Bölüm: ${cur.division} coğrafya · öncelikli alt dal: ${cur.branch}. ${cur.caution}`,
      ],
    };
  },
};

/* ---------- 2 · Büyük iklim tipleri: sıcaklık aralığı ve mevsimlik yağış ---------- */

const T_MIN = -40;
const T_MAX = 40;
const T_H = 4.8;
const ty = (c: number) => ((c - T_MIN) / (T_MAX - T_MIN)) * T_H;
const R_MAX = Math.max(...climateRows234.flatMap((r) => r.rainMm));
const R_H = 4.0;
const ry = (mm: number) => (mm / R_MAX) * R_H;
const SEASON_SHORT = ["Kış", "İlk.", "Yaz", "Son."] as const;

check234(climateRows234.every((r) => r.coldestC >= T_MIN && r.warmestC <= T_MAX), "bütün sıcaklıklar eksen aralığında olmalı");

const climateFigure: FigureDef = {
  caption: "Sol panel seçili temsilî istasyonun en soğuk ve en sıcak ay ortalamasını −40 ile 40 °C ekseninde gösterir; 0 °C (kutup) ve 10 °C (tundra) eşikleri kesiklidir. Sağ panel dört mevsimin yağış toplamını (mm) ortak ölçekte çizer; değerler öğretim amaçlı temsilî dizilerdir.",
  alt: `Sekiz adımlı temsilî iklim çizimi. ${climateRows234.map((r) => `${r.code} ${r.climate}: ${deg(r.coldestC, 0)} / ${deg(r.warmestC, 0)}, fark ${deg(r.annualRangeC, 0)}, yıllık yağış ${num234(r.annualRainMm, 0)} mm`).join("; ")}.`,
  steps: climateRows234.map((r) => `${r.code} · ${r.short}`),
  draw: (_value, step) => {
    const cur = climateRows234[step];
    const barTone: Tone = cur.family === "Sıcak" ? "warn" : cur.family === "Ilıman" ? "a" : "b";
    const yLo = ty(cur.coldestC);
    const yHi = ty(cur.warmestC);
    const els: El[] = [
      box(0.2, 5.55, 4.8, 0.8, { tone: barTone, on: true }),
      txt(v(2.6, 5.95), `${num234(cur.coldestC, 0)} / ${num234(cur.warmestC, 0)} °C`, "c", { small: true, bold: true, tone: "ink" }),
      box(5.4, 5.55, 5.2, 0.8, { tone: "b", on: true }),
      txt(v(8.0, 5.95), `Toplam: ${num234(cur.annualRainMm, 0)} mm`, "c", { small: true, bold: true, tone: "ink" }),
      seg(v(0.9, 0), v(0.9, T_H), { tone: "ink", thin: true }),
      seg(v(0.9, ty(0)), v(3.3, ty(0)), { tone: "b", dash: true, thin: true }),
      seg(v(0.9, ty(10)), v(3.3, ty(10)), { tone: "warn", dash: true, thin: true }),
      txt(v(0.72, ty(-40)), "−40 °C", "w", { small: true, tone: "muted" }),
      txt(v(0.72, ty(0)), "0 °C", "w", { small: true, bold: true, tone: "b" }),
      txt(v(0.72, ty(40)), "40 °C", "w", { small: true, tone: "muted" }),
      txt(v(3.48, ty(10)), "10 °C", "e", { small: true, bold: true, tone: "warn" }),
      poly([v(1.6, yLo), v(2.6, yLo), v(2.6, Math.max(yHi, yLo + 0.14)), v(1.6, Math.max(yHi, yLo + 0.14))], { tone: barTone, fill: barTone, bold: true }),
      txt(v(2.1, -1.12), "Sıcaklık (°C)", "c", { small: true, tone: "muted" }),
      seg(v(5.3, 0), v(10.7, 0), { tone: "ink", thin: true }),
      txt(v(8.0, -1.12), "Mevsimlik yağış (mm)", "c", { small: true, tone: "muted" }),
    ];

    const bw = 0.9;
    const bg = 0.45;
    cur.rainMm.forEach((mm, i) => {
      const x = 5.55 + i * (bw + bg);
      const h = ry(mm);
      const peak = mm === cur.maxSeasonMm && cur.uniformity < 0.55;
      const tone: Tone = peak ? "a" : "b";
      els.push(
        rect(x, 0, bw, Math.max(h, 0.08), tone, true),
        txt(v(x + bw / 2, Math.max(h, 0.22) + 0.36), num234(mm, 0), "c", { small: true, bold: peak, tone: "ink" }),
        txt(v(x + bw / 2, -0.42), SEASON_SHORT[i], "c", { small: true, bold: peak, tone: peak ? "ink" : "muted" }),
      );
    });

    return {
      els: [...els, ...pad(-1.45, 6.65, 11.2, -1.55)],
      readout: [
        `${cur.code} · ${cur.climate} (${cur.family}): en soğuk ${deg(cur.coldestC, 0)}, en sıcak ${deg(cur.warmestC, 0)}, yıllık fark ${deg(cur.annualRangeC, 0)}.`,
        `Mevsimlik yağış: Kış ${num234(cur.rainMm[0], 0)}, İlkbahar ${num234(cur.rainMm[1], 0)}, Yaz ${num234(cur.rainMm[2], 0)}, Sonbahar ${num234(cur.rainMm[3], 0)} mm (toplam ${num234(cur.annualRainMm, 0)} mm).`,
        `Kural işareti: ${cur.ruleSignal}. Örtü ipucu: ${cur.biomeHint}.`,
      ],
    };
  },
};

/* ---------- 3 · Türkiye iklimi: gerçek sıcaklık + yükselti payı = indirgenmiş ---------- */

const TR_MAX = 20;
const TR_SCALE = 5.2 / TR_MAX;
const TR_ROW = 0.95;
const TR_RIGHT_X = TR_MAX * TR_SCALE + 0.35;

check234(turkeyProfiles234.every((p) => p.short.length <= 15), "profil kısa adları sol sütuna sığmalı");
check234(turkeyProfiles234.every((p) => p.reducedMeanC <= TR_MAX), "indirgenmiş sıcaklıklar ölçeğe sığmalı");

const turkeyClimateFigure: FigureDef = {
  caption: "Her satır öğretim amaçlı bir temsilî Türkiye profilidir. Sol dolu bölüm gerçek yıllık ortalama sıcaklığı, sağdaki ikinci bölüm ideal okul oranıyla (+0,5 °C / 100 m) eklenen yükselti payını gösterir. Sağ sütun gerçek ve indirgenmiş değerleri verir; 14 °C kesikli çizgisi Karadeniz kıyısı ile Kuzeydoğu yükseklerinin aynı indirgenmiş değerde buluştuğunu gösterir.",
  alt: `Altı adımlı yatay çubuk grafiği. ${turkeyProfiles234.map((p) => `${p.name}: ${num234(p.elevationM, 0)} m, gerçek ${deg(p.actualMeanC)}, indirgenmiş ${deg(p.reducedMeanC)}, yıllık fark ${deg(p.annualRangeC, 0)}`).join("; ")}.`,
  steps: turkeyProfiles234.map((p) => p.short),
  draw: (_value, step) => {
    const cur = turkeyProfiles234[step];
    const bottom = -(turkeyProfiles234.length - 1) * TR_ROW - 0.5;
    const els: El[] = [
      seg(v(0, 0.55), v(0, bottom), { tone: "ink", thin: true }),
      seg(v(14 * TR_SCALE, 0.55), v(14 * TR_SCALE, bottom), { tone: "a", dash: true, thin: true }),
      seg(v(20 * TR_SCALE, 0.55), v(20 * TR_SCALE, bottom), { tone: "muted", dash: true, thin: true }),
      txt(v(0, 0.9), "0 °C", "c", { small: true, tone: "muted" }),
      txt(v(20 * TR_SCALE, 0.9), "20 °C", "c", { small: true, tone: "muted" }),
      txt(v(14 * TR_SCALE, bottom - 0.35), "14 °C", "c", { small: true, bold: true, tone: "a" }),
    ];

    turkeyProfiles234.forEach((p, i) => {
      const y = -i * TR_ROW;
      const sel = p === cur;
      const xAct = p.actualMeanC * TR_SCALE;
      const xRed = p.reducedMeanC * TR_SCALE;
      els.push(
        txt(v(-0.25, y), p.short, "w", { small: true, bold: sel, tone: sel ? "ink" : "muted" }),
        poly([v(0, y - 0.22), v(xAct, y - 0.22), v(xAct, y + 0.22), v(0, y + 0.22)], sel ? { tone: "b", fill: "b", bold: true } : { tone: "muted", thin: true }),
      );
      if (p.elevDeltaC > 0) {
        els.push(
          poly(
            [v(xAct, y - 0.22), v(xRed, y - 0.22), v(xRed, y + 0.22), v(xAct, y + 0.22)],
            sel ? { tone: "warn", fill: "warn", bold: true } : { tone: "warn", dash: true, thin: true },
          ),
        );
      }
      const valLabel = p.elevDeltaC === 0 ? deg(p.actualMeanC) : `${num234(p.actualMeanC)} → ${num234(p.reducedMeanC)} °C`;
      els.push(txt(v(TR_RIGHT_X, y), valLabel, "e", { small: true, bold: sel, tone: sel ? "ink" : "muted" }));
    });

    return {
      els: [...els, ...pad(-4.2, 1.3, 9.2, bottom - 0.85)],
      legend: [
        { code: "■", label: "gerçek sıcaklık", tone: "b" },
        { code: "■", label: "yükselti payı (+0,5 °C/100 m)", tone: "warn" },
      ],
      readout: [
        `${cur.name} (${num234(cur.elevationM, 0)} m): gerçek ${deg(cur.actualMeanC)} + yükselti payı ${deg(cur.elevDeltaC)} = indirgenmiş ${deg(cur.reducedMeanC)}.`,
        `Yıllık sıcaklık farkı ${deg(cur.annualRangeC, 0)} · yağış tepesi: ${cur.wetPeak}.`,
        `Baskın etken: ${cur.driver}.`,
      ],
    };
  },
};

/* ---------- 4 · Dünya’nın tektonik oluşumu: altı levha sınırı kesiti ---------- */

const BOUNDARY_HEADERS = [
  "Uzaklaşan · Okyanus sırtı",
  "Uzaklaşan · Kıtasal rift",
  "Yakınlaşan · Okyanus–kıta",
  "Yakınlaşan · Okyanus–okyanus",
  "Yakınlaşan · Kıta–kıta",
  "Yanal (transform) sınır",
] as const;
const BOUNDARY_TAG = ["Sırt", "Rift", "Hendek", "Hendek", "Dağ kuşağı", "Yatay kayma"] as const;
check234(BOUNDARY_HEADERS.length === boundaryRows234.length && BOUNDARY_TAG.length === boundaryRows234.length, "her sınır adımının başlığı ve etiketi olmalı");

const tectonicFigure: FigureDef = {
  caption: "Şematik kesitler ölçekli değildir. Alttaki bant uzun zamanda yavaş şekil değiştirebilen katı astenosferdir; üstte kalın açık blok kıtasal, ince koyu blok okyanusal litosferi temsil eder. Üstteki oklar göreli hareket yönünü, ortadaki etiket beklenen yer şeklini gösterir.",
  alt: `Altı adımlı levha sınırı şeması. ${boundaryRows234.map((r) => `${r.motion} (${r.pair}): ${r.crustBudget}; ${r.landform}`).join("; ")}.`,
  steps: boundaryRows234.map((r) => r.short),
  draw: (_value, step) => {
    const cur = boundaryRows234[step];
    const els: El[] = [
      box(0.4, 4.45, 10.0, 0.8, { tone: "a", on: true }),
      txt(v(5.4, 4.85), BOUNDARY_HEADERS[step], "c", { small: true, bold: true, tone: "ink" }),
      box(0.4, 0.0, 10.0, 1.25, { tone: "muted" }),
      txt(v(2.1, 0.62), "Astenosfer", "c", { small: true, tone: "muted" }),
      txt(v(5.4, 3.72), BOUNDARY_TAG[step], "c", { small: true, bold: true, tone: cur.subduction || cur.newOceanCrust ? "warn" : "ink" }),
    ];

    if (step === 0) {
      // Uzaklaşan · Okyanus–Okyanus
      els.push(
        vec(v(2.9, 3.72), v(0.9, 3.72), { tone: "a", bold: true }),
        vec(v(7.9, 3.72), v(9.9, 3.72), { tone: "a", bold: true }),
        poly([v(0.4, 1.35), v(4.9, 1.35), v(5.2, 2.5), v(4.6, 2.2), v(0.4, 2.2)], { tone: "b", fill: "b", bold: true }),
        poly([v(5.9, 1.35), v(10.4, 1.35), v(10.4, 2.2), v(6.2, 2.2), v(5.6, 2.5)], { tone: "b", fill: "b", bold: true }),
        poly([v(5.0, 1.25), v(5.8, 1.25), v(5.4, 2.35)], { tone: "warn", fill: "warn", bold: true }),
        txt(v(2.3, 1.78), "Okyanusal", "c", { small: true, bold: true, tone: "ink" }),
        txt(v(8.5, 1.78), "Okyanusal", "c", { small: true, bold: true, tone: "ink" }),
      );
    } else if (step === 1) {
      // Uzaklaşan · Kıta–Kıta (rift)
      els.push(
        vec(v(2.9, 3.72), v(0.9, 3.72), { tone: "a", bold: true }),
        vec(v(7.9, 3.72), v(9.9, 3.72), { tone: "a", bold: true }),
        poly([v(0.4, 1.35), v(4.8, 1.35), v(4.4, 2.8), v(0.4, 2.8)], { tone: "a", fill: "a", bold: true }),
        poly([v(6.0, 1.35), v(10.4, 1.35), v(10.4, 2.8), v(6.4, 2.8)], { tone: "a", fill: "a", bold: true }),
        poly([v(4.8, 1.35), v(6.0, 1.35), v(6.2, 2.15), v(4.6, 2.15)], { tone: "warn", fill: "warn", thin: true }),
        txt(v(2.3, 2.08), "Kıtasal", "c", { small: true, bold: true, tone: "ink" }),
        txt(v(8.5, 2.08), "Kıtasal", "c", { small: true, bold: true, tone: "ink" }),
      );
    } else if (step === 2) {
      // Yakınlaşan · Okyanus–Kıta
      els.push(
        vec(v(0.9, 3.72), v(2.9, 3.72), { tone: "a", bold: true }),
        vec(v(9.9, 3.72), v(7.9, 3.72), { tone: "a", bold: true }),
        poly([v(0.4, 1.35), v(4.4, 1.35), v(6.1, 0.3), v(6.7, 0.65), v(4.8, 2.2), v(0.4, 2.2)], { tone: "b", fill: "b", bold: true }),
        poly([v(5.4, 1.35), v(10.4, 1.35), v(10.4, 2.8), v(5.8, 2.8)], { tone: "a", fill: "a", bold: true }),
        poly([v(6.7, 2.8), v(7.15, 3.25), v(7.6, 2.8)], { tone: "warn", fill: "warn", bold: true }),
        txt(v(2.2, 1.78), "Okyanusal", "c", { small: true, bold: true, tone: "ink" }),
        txt(v(8.5, 2.08), "Kıtasal", "c", { small: true, bold: true, tone: "ink" }),
      );
    } else if (step === 3) {
      // Yakınlaşan · Okyanus–Okyanus
      els.push(
        vec(v(0.9, 3.72), v(2.9, 3.72), { tone: "a", bold: true }),
        vec(v(9.9, 3.72), v(7.9, 3.72), { tone: "a", bold: true }),
        poly([v(0.4, 1.35), v(4.4, 1.35), v(6.1, 0.3), v(6.7, 0.65), v(4.8, 2.2), v(0.4, 2.2)], { tone: "b", fill: "b", bold: true }),
        poly([v(5.4, 1.35), v(10.4, 1.35), v(10.4, 2.2), v(5.7, 2.2)], { tone: "c", fill: "c", bold: true }),
        poly([v(6.6, 2.2), v(7.0, 2.8), v(7.4, 2.2)], { tone: "warn", fill: "warn", bold: true }),
        txt(v(2.2, 1.78), "Okyanusal", "c", { small: true, bold: true, tone: "ink" }),
        txt(v(8.6, 1.78), "Okyanusal", "c", { small: true, bold: true, tone: "ink" }),
      );
    } else if (step === 4) {
      // Yakınlaşan · Kıta–Kıta
      els.push(
        vec(v(0.9, 3.72), v(2.9, 3.72), { tone: "a", bold: true }),
        vec(v(9.9, 3.72), v(7.9, 3.72), { tone: "a", bold: true }),
        poly([v(0.4, 1.35), v(5.4, 1.35), v(5.4, 3.22), v(4.4, 2.8), v(0.4, 2.8)], { tone: "a", fill: "a", bold: true }),
        poly([v(5.4, 1.35), v(10.4, 1.35), v(10.4, 2.8), v(6.4, 2.8), v(5.4, 3.22)], { tone: "c", fill: "c", bold: true }),
        txt(v(2.3, 2.08), "Kıtasal", "c", { small: true, bold: true, tone: "ink" }),
        txt(v(8.5, 2.08), "Kıtasal", "c", { small: true, bold: true, tone: "ink" }),
      );
    } else {
      // Yanal (transform) · yatay kayma
      els.push(
        box(0.4, 1.4, 4.8, 1.4, { tone: "a", on: true }),
        box(5.6, 1.4, 4.8, 1.4, { tone: "b", on: true }),
        seg(v(5.4, 1.25), v(5.4, 3.15), { tone: "warn", dash: true, bold: true }),
        vec(v(4.5, 1.6), v(4.5, 2.6), { tone: "ink", bold: true }),
        vec(v(6.3, 2.6), v(6.3, 1.6), { tone: "ink", bold: true }),
        txt(v(2.2, 2.1), "Levha A", "c", { small: true, bold: true, tone: "ink" }),
        txt(v(8.6, 2.1), "Levha B", "c", { small: true, bold: true, tone: "ink" }),
      );
    }

    return {
      els: [...els, ...pad(-0.4, 5.6, 11.2, -0.45)],
      readout: [
        `${cur.motion} · ${cur.pair}.`,
        `Kabuk dengesi: ${cur.crustBudget}. Beklenen yer şekli: ${cur.landform}.`,
        `Süreç işareti: ${cur.processSign}.`,
      ],
    };
  },
};

/* ---------- 5 · İç kuvvetler: yedi mekanizma kesiti ---------- */

check234(internalForceRows234.every((r) => r.short.length <= 16), "iç kuvvet adım adları kısa olmalı");

const internalFigure: FigureDef = {
  caption: "Her adım bir iç kuvvet mekanizmasını şematik kesitle gösterir. Oklar gerilim veya yük yönünü, etiketler tipik yapıları belirtir; çizimler ölçekli değildir ve zaman hızını vermez.",
  alt: `Yedi adımlı iç kuvvet şeması. ${internalForceRows234.map((r) => `${r.mechanism}: ${r.stressOrTrigger} → ${r.structure}`).join("; ")}.`,
  steps: internalForceRows234.map((r) => r.short),
  draw: (_value, step) => {
    const cur = internalForceRows234[step];
    const headTone: Tone = cur.family === "Orojenez" ? "a" : cur.family === "Epirojenez" ? "b" : "warn";
    const els: El[] = [
      box(0.4, 4.45, 10.0, 0.8, { tone: headTone, on: true }),
      txt(v(5.4, 4.85), cur.mechanism, "c", { small: true, bold: true, tone: "ink" }),
      box(0.4, -0.35, 10.0, 0.8, { tone: "muted" }),
      txt(v(5.4, 0.05), cur.shortStructure, "c", { small: true, bold: true, tone: "ink" }),
    ];

    if (step === 0) {
      // Kıvrımlanma
      const topPts = [v(1.8, 2.2), v(3.6, 3.0), v(5.4, 2.2), v(7.2, 1.55), v(9.0, 2.2)];
      const midPts = [v(1.8, 1.65), v(3.6, 2.45), v(5.4, 1.65), v(7.2, 1.0), v(9.0, 1.65)];
      els.push(
        vec(v(0.5, 2.1), v(1.5, 2.1), { tone: "a", bold: true }),
        vec(v(10.3, 2.1), v(9.3, 2.1), { tone: "a", bold: true }),
        poly(topPts, { tone: "a", bold: true, open: true, smooth: true }),
        poly(midPts, { tone: "b", bold: true, open: true, smooth: true }),
        txt(v(3.6, 3.65), "Antiklinal", "c", { small: true, bold: true, tone: "a" }),
        txt(v(7.2, 3.65), "Senklinal", "c", { small: true, bold: true, tone: "b" }),
      );
    } else if (step === 1) {
      // Normal fay (horst–graben)
      els.push(
        vec(v(1.5, 2.1), v(0.5, 2.1), { tone: "a", bold: true }),
        vec(v(9.3, 2.1), v(10.3, 2.1), { tone: "a", bold: true }),
        poly([v(1.8, 1.6), v(5.6, 1.6), v(4.9, 3.05), v(1.8, 3.05)], { tone: "a", fill: "a", bold: true }),
        poly([v(5.8, 1.0), v(9.0, 1.0), v(9.0, 2.35), v(5.3, 2.35)], { tone: "b", fill: "b", bold: true }),
        seg(v(4.8, 3.25), v(5.85, 0.9), { tone: "warn", dash: true, bold: true }),
        txt(v(3.3, 3.68), "Horst", "c", { small: true, bold: true, tone: "ink" }),
        txt(v(7.5, 3.68), "Graben", "c", { small: true, bold: true, tone: "ink" }),
      );
    } else if (step === 2) {
      // Ters fay
      els.push(
        vec(v(0.5, 2.1), v(1.5, 2.1), { tone: "a", bold: true }),
        vec(v(10.3, 2.1), v(9.3, 2.1), { tone: "a", bold: true }),
        poly([v(1.8, 1.0), v(5.7, 1.0), v(5.2, 2.35), v(1.8, 2.35)], { tone: "b", fill: "b", bold: true }),
        poly([v(5.6, 1.6), v(9.0, 1.6), v(9.0, 3.05), v(4.95, 3.05)], { tone: "a", fill: "a", bold: true }),
        seg(v(4.8, 3.25), v(5.85, 0.9), { tone: "warn", dash: true, bold: true }),
        txt(v(3.3, 3.68), "Taban", "c", { small: true, bold: true, tone: "ink" }),
        txt(v(7.5, 3.68), "Tavan", "c", { small: true, bold: true, tone: "ink" }),
      );
    } else if (step === 3) {
      // Epirojenez · yük eklenmesi
      els.push(
        box(0.8, 1.2, 7.2, 0.95, { tone: "a", on: true }),
        box(2.6, 2.15, 3.8, 0.9, { tone: "c", on: true }),
        txt(v(4.5, 2.6), "Yük", "c", { small: true, bold: true, tone: "ink" }),
        vec(v(1.6, 3.15), v(1.6, 2.35), { tone: "warn", bold: true }),
        box(8.0, 1.4, 2.2, 0.95, { tone: "b", on: true }),
        txt(v(9.1, 1.88), "Deniz", "c", { small: true, bold: true, tone: "ink" }),
        txt(v(4.5, 3.68), "Alçalma", "c", { small: true, bold: true, tone: "warn" }),
      );
    } else if (step === 4) {
      // Epirojenez · yük azalması
      els.push(
        box(0.8, 1.6, 7.2, 0.95, { tone: "a", on: true }),
        box(2.6, 2.55, 3.8, 0.72, { tone: "muted", dash: true }),
        txt(v(4.5, 2.91), "Azalan yük", "c", { small: true, tone: "muted" }),
        vec(v(1.6, 0.85), v(1.6, 1.48), { tone: "b", bold: true }),
        box(8.2, 1.15, 2.0, 0.88, { tone: "b", on: true }),
        txt(v(9.2, 1.59), "Deniz", "c", { small: true, bold: true, tone: "ink" }),
        txt(v(2.0, 3.72), "Yükselme", "c", { small: true, bold: true, tone: "b" }),
      );
    } else if (step === 5) {
      // İç volkanizma
      els.push(
        box(1.2, 1.6, 8.4, 1.45, { tone: "muted" }),
        seg(v(1.2, 2.3), v(9.6, 2.3), { tone: "muted", thin: true }),
        box(2.8, 0.85, 5.2, 0.75, { tone: "warn", on: true }),
        txt(v(5.4, 1.22), "Batolit", "c", { small: true, bold: true, tone: "ink" }),
        rect(3.5, 1.6, 0.4, 1.25, "warn", true),
        rect(6.2, 2.15, 2.4, 0.3, "warn", true),
        seg(v(3.7, 3.35), v(3.7, 2.9), { tone: "warn", thin: true }),
        seg(v(7.4, 3.35), v(7.4, 2.5), { tone: "warn", thin: true }),
        txt(v(3.7, 3.72), "Dayk", "c", { small: true, bold: true, tone: "ink" }),
        txt(v(7.4, 3.72), "Sill", "c", { small: true, bold: true, tone: "ink" }),
      );
    } else {
      // Dış volkanizma
      els.push(
        seg(v(0.8, 1.65), v(10.0, 1.65), { tone: "ink", thin: true }),
        poly([v(2.8, 1.65), v(5.0, 3.15), v(5.4, 2.9), v(5.8, 3.15), v(8.0, 1.65)], { tone: "a", fill: "a", bold: true }),
        box(3.8, 0.85, 3.2, 0.75, { tone: "warn", on: true }),
        txt(v(5.4, 1.22), "Magma", "c", { small: true, bold: true, tone: "ink" }),
        rect(5.22, 1.6, 0.36, 1.38, "warn", true),
        poly([v(5.8, 3.1), v(7.6, 1.85), v(7.3, 1.72), v(5.7, 2.9)], { tone: "warn", fill: "warn", thin: true }),
        txt(v(5.4, 3.72), "Krater", "c", { small: true, bold: true, tone: "ink" }),
        txt(v(8.9, 2.5), "Lav", "c", { small: true, bold: true, tone: "warn" }),
      );
    }

    return {
      els: [...els, ...pad(-0.4, 5.6, 11.2, -0.65)],
      readout: [
        `${cur.mechanism}: ${cur.stressOrTrigger}.`,
        `Hareket: ${cur.movement}. Tipik yapı: ${cur.structure}.`,
        `Dikkat: ${cur.caution}.`,
      ],
    };
  },
};

export const depthFigures234: Record<string, Record<string, FigureDef>> = {
  "doga-insan-cografya": { [dogaInsanSection234.title]: dogaInsanFigure },
  "buyuk-iklim-tipleri": { [climateSection234.title]: climateFigure, [seasonalClimateTitle]: seasonalClimateFigure },
  "turkiye-iklimi": {
    [turkeyClimateSection234.title]: turkeyClimateFigure,
    [mgmClimateTitle]: mgmClimateFigure,
    [kayseriClimateTitle]: kayseriClimateFigure,
    [seasonalClimateTitle]: seasonalClimateFigure,
  },
  "dunyanin-tektonik-olusumu": { [tectonicSection234.title]: tectonicFigure },
  "ic-kuvvetler": { [internalSection234.title]: internalFigure },
};
