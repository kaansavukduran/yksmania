import { poly, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";
import { pad } from "./physicsFigures058Kit";
import {
  MEDIEVAL_PERIODS236,
  RENAISSANCE_PERIODS236,
  ancientRows236,
  ancientSection236,
  enlightenmentAreas236,
  enlightenmentRows236,
  enlightenmentSection236,
  medievalRows236,
  medievalSection236,
  medievalTraditions236,
  renaissanceRows236,
  renaissanceSection236,
} from "../depth236";

/*
 * 0.236 TYT Felsefe tablo bölümlerinin çizimleri (İlk Çağ, Orta Çağ, Rönesans
 * ve Aydınlanma). Kutular, başlıklar, sınır etiketleri ve okumalar tabloyu
 * üreten aynı depth236 verilerinden gelir. Çizimler kavram şemasıdır, ölçekli
 * değildir; adım değiştirmek öğrenme kaydı üretmez.
 */

const check236 = (ok: boolean, claim: string) => {
  if (!ok) throw new Error(`depthFigures236: ${claim}`);
};

const box = (x: number, y: number, w: number, h: number, s: { tone: Tone; on?: boolean; dash?: boolean }): El =>
  poly(
    [v(x, y), v(x + w, y), v(x + w, y + h), v(x, y + h)],
    s.on ? { tone: s.tone, fill: s.tone, bold: true } : { tone: s.tone, thin: true, dash: s.dash },
  );

const WIDTH = 10.6;

/* ---------- 1 · İlk Çağ felsefesi: sekiz çizgi ve iki eksen ---------- */

const A_LW = 4.15;
const A_PX = 4.55;
const A_PW = WIDTH - A_PX;
const A_ROWH = 0.68;
const A_ROWGAP = 0.16;

const ancientFigure: FigureDef = {
  caption:
    "Sol sütun İlk Çağ felsefesindeki sekiz çizgiyi listeler; seçili satır doludur. Sağ panel o çizginin sorun alanını, doğa veya insan eksenini, temel açıklama yapısını ve derste anılan düşünürleri gösterir.",
  alt: `Sekiz adımlı şema. ${ancientRows236.map((r) => `${r.domain}, ${r.short} (${r.center} ekseni): ${r.thinkers.join(", ")}`).join("; ")}.`,
  steps: ancientRows236.map((r) => r.short),
  draw: (_value, step) => {
    const cur = ancientRows236[step];
    const els: El[] = [];
    ancientRows236.forEach((r, i) => {
      const top = -i * (A_ROWH + A_ROWGAP);
      const sel = i === step;
      els.push(
        box(0, top - A_ROWH, A_LW, A_ROWH, { tone: sel ? "a" : "muted", on: sel }),
        txt(v(A_LW / 2, top - A_ROWH / 2), r.short, "c", { small: true, bold: sel, tone: sel ? "ink" : "muted" }),
      );
    });
    const cx = A_PX + A_PW / 2;
    const axisLabel = cur.center === "doğa" ? "Odak: Doğa ekseni" : "Odak: İnsan ekseni";
    els.push(
      txt(v(cx, -0.34), `Alan: ${cur.domain}`, "c", { small: true, bold: true, tone: "a" }),
      box(A_PX, -1.6, A_PW, 0.8, { tone: cur.center === "doğa" ? "b" : "c", on: true }),
      txt(v(cx, -1.2), axisLabel, "c", { small: true, bold: true, tone: "ink" }),
      box(A_PX, -2.65, A_PW, 0.8, { tone: "a" }),
      txt(v(cx, -2.25), cur.mechShort, "c", { small: true, bold: true, tone: "ink" }),
      txt(v(cx, -3.18), "Derste anılan", "c", { small: true, tone: "muted" }),
    );
    cur.thinkers.forEach((name, j) => {
      const top = -3.55 - j * 1.0;
      els.push(
        box(A_PX, top - 0.78, A_PW, 0.78, { tone: "c", on: true }),
        txt(v(cx, top - 0.39), name, "c", { small: true, bold: true, tone: "ink" }),
      );
    });
    const bottom = -ancientRows236.length * (A_ROWH + A_ROWGAP) + A_ROWGAP;
    return {
      els: [...els, ...pad(-0.35, 0.35, WIDTH + 0.35, bottom - 0.35)],
      readout: [
        `${cur.domain} · ${cur.label} (${cur.center} ekseni) · ${cur.thinkers.join(", ")}.`,
        cur.core,
        `Dikkat: ${cur.caution}`,
      ],
    };
  },
};
check236(ancientRows236.every((r) => r.short.length <= 15 && r.mechShort.length <= 18), "İlk Çağ etiketleri kutulara sığmalı");

/* ---------- 2 · Orta Çağ felsefesi: iki gelenek ve sekiz başlık ---------- */

const M_TGAP = 0.24;
const M_TW = (WIDTH - 2 * M_TGAP) / 3;
const M_LW = 4.15;
const M_PX = 4.55;
const M_PW = WIDTH - M_PX;
const M_ROWH = 0.66;
const M_ROWGAP = 0.14;
const M_TOP = -1.08;

const medievalFigure: FigureDef = {
  caption: `Üstteki üç kutu Orta Çağ (${MEDIEVAL_PERIODS236.genel}) içindeki geleneği gösterir: Patristik (${MEDIEVAL_PERIODS236.patristik}), Skolastik (${MEDIEVAL_PERIODS236.skolastik}) ve İslam düşüncesi. Sol sütunda seçili başlık doludur; sağ panel problemi, yöntemi, derste anılanları ve kesik kutuda karışabilecek sınırı verir.`,
  alt: `Sekiz adımlı şema. ${medievalRows236.map((r) => `${r.tradition}, ${r.short} (${r.problem}): ${r.thinkers.join(", ")}`).join("; ")}.`,
  steps: medievalRows236.map((r) => r.short),
  draw: (_value, step) => {
    const cur = medievalRows236[step];
    const els: El[] = [];
    medievalTraditions236.forEach((tr, i) => {
      const x = i * (M_TW + M_TGAP);
      const on = tr === cur.tradition;
      els.push(
        box(x, -0.78, M_TW, 0.78, { tone: on ? "a" : "muted", on }),
        txt(v(x + M_TW / 2, -0.39), tr, "c", { small: true, bold: on, tone: on ? "ink" : "muted" }),
      );
    });
    medievalRows236.forEach((r, i) => {
      const top = M_TOP - i * (M_ROWH + M_ROWGAP);
      const sel = i === step;
      els.push(
        box(0, top - M_ROWH, M_LW, M_ROWH, { tone: sel ? "a" : "muted", on: sel }),
        txt(v(M_LW / 2, top - M_ROWH / 2), r.short, "c", { small: true, bold: sel, tone: sel ? "ink" : "muted" }),
      );
    });
    const cx = M_PX + M_PW / 2;
    els.push(
      box(M_PX, -1.9, M_PW, 0.82, { tone: "b", on: true }),
      txt(v(cx, -1.49), cur.problemShort, "c", { small: true, bold: true, tone: "ink" }),
      box(M_PX, -2.95, M_PW, 0.82, { tone: "a" }),
      txt(v(cx, -2.54), cur.methodShort, "c", { small: true, bold: true, tone: "ink" }),
      txt(v(cx, -3.45), "Derste anılan", "c", { small: true, tone: "muted" }),
    );
    cur.thinkerLines.forEach((line, j) => {
      const top = -3.82 - j * 0.96;
      els.push(
        box(M_PX, top - 0.76, M_PW, 0.76, { tone: "c", on: true }),
        txt(v(cx, top - 0.38), line, "c", { small: true, bold: true, tone: "ink" }),
      );
    });
    els.push(
      box(M_PX, -7.2, M_PW, 0.86, { tone: "warn", dash: true }),
      txt(v(cx, -6.77), cur.limitShort, "c", { small: true, bold: true, tone: "ink" }),
    );
    const bottom = M_TOP - medievalRows236.length * (M_ROWH + M_ROWGAP) + M_ROWGAP;
    return {
      els: [...els, ...pad(-0.35, 0.3, WIDTH + 0.35, bottom - 0.3)],
      readout: [
        `${cur.tradition} · ${cur.problem} · ${cur.thinkers.join(", ")}.`,
        cur.core,
        `Dikkat: ${cur.caution}`,
      ],
    };
  },
};
check236(
  medievalRows236.every((r) => r.short.length <= 15 && r.methodShort.length <= 23 && r.limitShort.length <= 23),
  "Orta Çağ etiketleri kutulara sığmalı",
);

/* ---------- 3 · Rönesans felsefesi: kanıt, imkân ve sıçrama ---------- */

const R_LW = 4.05;
const R_PX = 4.5;
const R_PW = WIDTH - R_PX;
const R_ROWH = 0.68;
const R_ROWGAP = 0.16;

const renaissanceFigure: FigureDef = {
  caption: `Sol sütun Rönesans (${RENAISSANCE_PERIODS236.ronesans}) bağlamındaki sekiz dönüşüm eksenidir; seçili satır doludur. Sağ panelde üst kutu eldeki kanıtı, okla ulaşılan dolu kutu gerçekten desteklenen imkânı, alttaki kesik kutu ise bu veriden çıkarılmayacak aşırı sıçramayı gösterir.`,
  alt: `Sekiz adımlı şema. ${renaissanceRows236.map((r) => `${r.short}: ${r.supportsShort}; desteklemediği sıçrama: ${r.overclaimShort}`).join("; ")}.`,
  steps: renaissanceRows236.map((r) => r.short),
  draw: (_value, step) => {
    const cur = renaissanceRows236[step];
    const els: El[] = [];
    renaissanceRows236.forEach((r, i) => {
      const top = -i * (R_ROWH + R_ROWGAP);
      const sel = i === step;
      els.push(
        box(0, top - R_ROWH, R_LW, R_ROWH, { tone: sel ? "a" : "muted", on: sel }),
        txt(v(R_LW / 2, top - R_ROWH / 2), r.short, "c", { small: true, bold: sel, tone: sel ? "ink" : "muted" }),
      );
    });
    const cx = R_PX + R_PW / 2;
    els.push(
      txt(v(cx, -0.34), `Alan: ${cur.area}`, "c", { small: true, bold: true, tone: "a" }),
      box(R_PX, -1.65, R_PW, 0.85, { tone: "a" }),
      txt(v(cx, -1.225), cur.evidenceShort, "c", { small: true, bold: true, tone: "ink" }),
      vec(v(cx, -1.68), v(cx, -2.42), { tone: "b", bold: true }),
      box(R_PX, -3.3, R_PW, 0.85, { tone: "b", on: true }),
      txt(v(cx, -2.875), cur.supportsShort, "c", { small: true, bold: true, tone: "ink" }),
      txt(v(cx, -3.88), "Desteklemediği sıçrama", "c", { small: true, tone: "warn" }),
      box(R_PX, -5.2, R_PW, 0.85, { tone: "warn", dash: true }),
      txt(v(cx, -4.775), cur.overclaimShort, "c", { small: true, bold: true, tone: "ink" }),
      txt(v(cx, -6.05), cur.namesShort, "c", { small: true, bold: cur.names.length > 0, tone: cur.names.length > 0 ? "c" : "muted" }),
    );
    const bottom = -renaissanceRows236.length * (R_ROWH + R_ROWGAP) + R_ROWGAP;
    return {
      els: [...els, ...pad(-0.35, 0.35, WIDTH + 0.35, bottom - 0.35)],
      readout: [
        `${cur.area} · ${cur.label} · ${cur.names.length ? cur.names.join(", ") : "Bölümde ad verilmez"}.`,
        `Desteklediği imkân: ${cur.supports}`,
        `Desteklemediği sıçrama: ${cur.overclaim}`,
      ],
    };
  },
};
check236(
  renaissanceRows236.every(
    (r) => r.short.length <= 14 && r.evidenceShort.length <= 24 && r.supportsShort.length <= 24 && r.overclaimShort.length <= 24,
  ),
  "Rönesans etiketleri kutulara sığmalı",
);

/* ---------- 4 · Aydınlanma felsefesi: özerklik ve kamusal denetim ---------- */

const E_AGAP = 0.16;
const E_AW = (WIDTH - 3 * E_AGAP) / 4;
const E_LW = 4.05;
const E_PX = 4.5;
const E_PW = WIDTH - E_PX;
const E_ROWH = 0.66;
const E_ROWGAP = 0.14;
const E_TOP = -1.08;

const enlightenmentFigure: FigureDef = {
  caption:
    "Üstteki dört kutu Aydınlanma dersinin dört alanını gösterir; seçili alan doludur. Sol sütundaki sekiz ayrımdan biri seçilince sağ panelde üstte ayırt edici ölçüt, altında kesik kutuda karışabilecek sınır ve altta iki denetim koşulu görünür.",
  alt: `Sekiz adımlı şema. ${enlightenmentRows236.map((r) => `${r.area}, ${r.short}: ${r.measureShort}; sınır: ${r.trapShort}`).join("; ")}.`,
  steps: enlightenmentRows236.map((r) => r.short),
  draw: (_value, step) => {
    const cur = enlightenmentRows236[step];
    const els: El[] = [];
    enlightenmentAreas236.forEach((area, i) => {
      const x = i * (E_AW + E_AGAP);
      const on = area === cur.area;
      els.push(
        box(x, -0.78, E_AW, 0.78, { tone: on ? "a" : "muted", on }),
        txt(v(x + E_AW / 2, -0.39), area, "c", { small: true, bold: on, tone: on ? "ink" : "muted" }),
      );
    });
    enlightenmentRows236.forEach((r, i) => {
      const top = E_TOP - i * (E_ROWH + E_ROWGAP);
      const sel = i === step;
      els.push(
        box(0, top - E_ROWH, E_LW, E_ROWH, { tone: sel ? "a" : "muted", on: sel }),
        txt(v(E_LW / 2, top - E_ROWH / 2), r.short, "c", { small: true, bold: sel, tone: sel ? "ink" : "muted" }),
      );
    });
    const cx = E_PX + E_PW / 2;
    els.push(
      box(E_PX, -1.9, E_PW, 0.82, { tone: "b", on: true }),
      txt(v(cx, -1.49), cur.measureShort, "c", { small: true, bold: true, tone: "ink" }),
      box(E_PX, -3.0, E_PW, 0.82, { tone: "warn", dash: true }),
      txt(v(cx, -2.59), cur.trapShort, "c", { small: true, bold: true, tone: "ink" }),
      txt(v(cx, -3.52), "Denetim koşulu", "c", { small: true, tone: "muted" }),
      box(E_PX, -4.7, E_PW, 0.82, { tone: "a", on: true }),
      txt(v(cx, -4.29), cur.checkA, "c", { small: true, bold: true, tone: "ink" }),
      box(E_PX, -5.78, E_PW, 0.82, { tone: "c", on: true }),
      txt(v(cx, -5.37), cur.checkB, "c", { small: true, bold: true, tone: "ink" }),
      txt(v(cx, -6.72), cur.namesShort, "c", { small: true, bold: cur.names.length > 0, tone: cur.names.length > 0 ? "c" : "muted" }),
    );
    const bottom = E_TOP - enlightenmentRows236.length * (E_ROWH + E_ROWGAP) + E_ROWGAP;
    return {
      els: [...els, ...pad(-0.35, 0.3, WIDTH + 0.35, bottom - 0.3)],
      readout: [
        `${cur.area} · ${cur.label} · ${cur.names.length ? cur.names.join(", ") : "Bölümde ad verilmez"}.`,
        `Ölçüt: ${cur.criterion}`,
        `Sınır: ${cur.boundary}`,
      ],
    };
  },
};
check236(
  enlightenmentRows236.every(
    (r) => r.short.length <= 14 && r.measureShort.length <= 24 && r.trapShort.length <= 24 && r.checkA.length <= 22 && r.checkB.length <= 22,
  ),
  "Aydınlanma etiketleri kutulara sığmalı",
);

export const depthFigures236: Record<string, Record<string, FigureDef>> = {
  "ilk-cag-felsefesi": { [ancientSection236.title]: ancientFigure },
  "orta-cag-felsefesi": { [medievalSection236.title]: medievalFigure },
  "ronesans-felsefesi": { [renaissanceSection236.title]: renaissanceFigure },
  "aydinlanma-felsefesi": { [enlightenmentSection236.title]: enlightenmentFigure },
};
