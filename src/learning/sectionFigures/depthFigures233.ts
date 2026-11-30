import { poly, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";
import { pad } from "./physicsFigures058Kit";
import {
  artPoleLabel233, artPoles233, artRows233, artSection233, ethicsAxes233, ethicsAxisLabel233, ethicsAxisShort233,
  ethicsRows233, ethicsSection233, politicsCategories233, politicsRows233, politicsSection233, readingSection233,
  readingVerdicts233, religionAxisLabel233, religionRows233, religionSection233, type ArtPole233,
} from "../depth233";

/*
 * 0.233 TYT Felsefe 2 tablo bölümlerinin çizimleri. Kutular, oklar ve
 * okumalar tabloyu üreten aynı depth233 verilerinden ve kurallarından gelir.
 * Çizimler kavram şemasıdır, ölçekli değildir; adım değiştirmek öğrenme
 * kaydı üretmez.
 */

const check233 = (ok: boolean, claim: string) => {
  if (!ok) throw new Error(`depthFigures233: ${claim}`);
};
const box = (x: number, y: number, w: number, h: number, s: { tone: Tone; on?: boolean; dash?: boolean }): El =>
  poly(
    [v(x, y), v(x + w, y), v(x + w, y + h), v(x, y + h)],
    s.on ? { tone: s.tone, fill: s.tone, bold: true } : { tone: s.tone, thin: true, dash: s.dash },
  );

const WIDTH = 10.6;

/* ---------- 1 · Ahlak felsefesi: odak ve ayırt edici ölçüt ---------- */

const ETH_W = 5.0;
const ETH_GAP = 0.6;
const ETH_H = 0.78;
const ethicsFigure: FigureDef = {
  caption: "Üstteki dört kutu birincil ahlak odaklarıdır; seçili yaklaşımın odağı doludur. Ortada yaklaşımın adı, alttaki iki dolu kutuda ise aynı odaktaki görüşleri birbirinden ayıran ölçüt ve değerlendirme kapsamı gösterilir. En altta derste anılan düşünürler yazılır.",
  alt: `Yedi adımlı ahlak şeması. ${ethicsRows233.map((r) => `${r.approach}: odak ${ethicsAxisLabel233[r.axis]}, ölçüt ${r.criterionShort}, kapsam ${r.scopeShort}`).join("; ")}.`,
  steps: ethicsRows233.map((r) => r.short),
  draw: (_value, step) => {
    const r = ethicsRows233[step];
    const els: El[] = [];
    ethicsAxes233.forEach((ax, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = col * (ETH_W + ETH_GAP);
      const y = -row * (ETH_H + 0.28) - ETH_H;
      const on = r.axis === ax;
      els.push(
        box(x, y, ETH_W, ETH_H, { tone: on ? "a" : "muted", on }),
        txt(v(x + ETH_W / 2, y + ETH_H / 2), ethicsAxisShort233[ax], "c", { small: true, bold: on, tone: "ink" }),
      );
    });
    els.push(
      txt(v(WIDTH / 2, -2.44), r.approach, "c", { small: true, bold: true, tone: "a" }),
      txt(v(ETH_W / 2, -3.14), "Ayırt edici ölçüt", "c", { small: true, tone: "muted" }),
      txt(v(ETH_W + ETH_GAP + ETH_W / 2, -3.14), "Kapsam", "c", { small: true, tone: "muted" }),
      box(0, -4.38, ETH_W, 0.82, { tone: "b", on: true }),
      txt(v(ETH_W / 2, -3.97), r.criterionShort, "c", { small: true, bold: true, tone: "ink" }),
      box(ETH_W + ETH_GAP, -4.38, ETH_W, 0.82, { tone: "c", on: true }),
      txt(v(ETH_W + ETH_GAP + ETH_W / 2, -3.97), r.scopeShort, "c", { small: true, bold: true, tone: "ink" }),
      txt(v(WIDTH / 2, -4.98), r.names.length ? r.names.join(", ") : "Derste ad verilmez", "c", {
        small: true,
        bold: true,
        tone: r.names.length ? "c" : "muted",
      }),
    );
    return {
      els: [...els, ...pad(-0.25, 0.25, WIDTH + 0.25, -5.45)],
      readout: [
        `${r.approach} · odak: ${ethicsAxisLabel233[r.axis]} · ${r.names.length ? r.names.join(", ") : "derste ad verilmez"}`,
        `Ölçüt: ${r.criterion}`,
        `Dikkat: ${r.caution}`,
      ],
    };
  },
};
check233(ethicsRows233.every((r) => r.short.length <= 14 && r.criterionShort.length <= 18 && r.scopeShort.length <= 18), "ahlak kutu etiketleri kısa olmalı");

/* ---------- 2 · Din felsefesi: eksen ve Tanrı–evren ilişkisi ---------- */

const REL_W = 5.0;
const REL_GAP = 0.6;
const REL_H = 0.82;
const religionFigure: FigureDef = {
  caption: "Üstteki iki kutu sorunun eksenini gösterir: varlık ve ilişki ya da bilgi imkânı. Ortadaki dört kutu seçili yaklaşımın varlık, aşkınlık, içkinlik ve vahiy tutumunu özetler; kesik çizgili kutular o yaklaşımda ayrım odağı olmayan yönleri belirtir. Alttaki dolu şerit yaklaşımı ve derste anılan adı verir.",
  alt: `Altı adımlı din felsefesi şeması. ${religionRows233.map((r) => `${r.approach}: ${religionAxisLabel233[r.profile.axis]}, ${r.attitude}`).join("; ")}.`,
  steps: religionRows233.map((r) => r.short),
  draw: (_value, step) => {
    const r = religionRows233[step];
    const p = r.profile;
    const els: El[] = [
      box(0, -0.80, REL_W, 0.80, { tone: p.axis === "varlik-iliski" ? "a" : "muted", on: p.axis === "varlik-iliski" }),
      txt(v(REL_W / 2, -0.40), "Varlık ve ilişki", "c", { small: true, bold: p.axis === "varlik-iliski", tone: "ink" }),
      box(REL_W + REL_GAP, -0.80, REL_W, 0.80, { tone: p.axis === "bilgi-imkani" ? "a" : "muted", on: p.axis === "bilgi-imkani" }),
      txt(v(REL_W + REL_GAP + REL_W / 2, -0.40), "Bilgi imkânı", "c", { small: true, bold: p.axis === "bilgi-imkani", tone: "ink" }),
    ];
    const switches: { label: string; tone: Tone; on: boolean; dash?: boolean }[] = [
      {
        label: p.godClaim === "var" ? "Varlık: kabul" : p.godClaim === "yok" ? "Varlık: ret" : "Varlık: bilinmez",
        tone: p.godClaim === "var" ? "b" : p.godClaim === "yok" ? "warn" : "c",
        on: true,
      },
      {
        label: p.transcendent === true ? "Aşkınlık: var" : p.transcendent === false ? "Aşkınlık: yok" : "Aşkın: odak dışı",
        tone: p.transcendent === true ? "b" : p.transcendent === false ? "warn" : "muted",
        on: p.transcendent !== null,
        dash: p.transcendent === null,
      },
      {
        label:
          p.immanent === null
            ? "İçkin: odak dışı"
            : !p.immanent
              ? "İçkinlik: yok"
              : p.transcendent
                ? "İçkinlik: içerir"
                : "İçkinlik: özdeş",
        tone: p.immanent === true ? "b" : "muted",
        on: p.immanent === true,
        dash: p.immanent !== true,
      },
      {
        label:
          p.revelationActive === true
            ? "Vahiy: kabul"
            : p.revelationActive === false
              ? "Vahiy: mesafeli"
              : "Vahiy: odak dışı",
        tone: p.revelationActive === true ? "b" : p.revelationActive === false ? "warn" : "muted",
        on: p.revelationActive !== null,
        dash: p.revelationActive === null,
      },
    ];
    switches.forEach((sw, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = col * (REL_W + REL_GAP);
      const y = -1.20 - row * (REL_H + 0.30) - REL_H;
      els.push(
        box(x, y, REL_W, REL_H, { tone: sw.tone, on: sw.on, dash: sw.dash }),
        txt(v(x + REL_W / 2, y + REL_H / 2), sw.label, "c", { small: true, bold: sw.on, tone: "ink" }),
      );
    });
    const footLabel = `${r.approach} · ${r.names.length ? r.names.join(", ") : "Bölümde ad verilmez"}`;
    els.push(
      box(0, -4.34, WIDTH, 0.80, { tone: "a", on: true }),
      txt(v(WIDTH / 2, -3.94), footLabel, "c", { small: true, bold: true, tone: "ink" }),
    );
    return {
      els: [...els, ...pad(-0.25, 0.25, WIDTH + 0.25, -4.65)],
      readout: [
        `${r.approach} · eksen: ${religionAxisLabel233[p.axis]} · ${r.attitude}`,
        r.relation,
        `Dikkat: ${r.caution}`,
      ],
    };
  },
};
check233(religionRows233.every((r) => r.short.length <= 12), "din kısa adları kutuya sığmalı");

/* ---------- 3 · Siyaset felsefesi: soru kümesi ve üç dayanak ---------- */

const POL_W = 3.3;
const POL_GAP = 0.35;
const polCatBoxLabel: Record<(typeof politicsCategories233)[number], string> = {
  "Kaynak sorusu": "Kaynak",
  "Toplum sözleşmesi": "Sözleşme",
  "Sınır ve adalet": "Sınır-adalet",
};
const politicsFigure: FigureDef = {
  caption: "Üstteki üç kutu siyaset felsefesinin üç soru kümesidir; seçili yaklaşımın kümesi doludur. Ortada yaklaşımın adı, alttaki üç dolu kutuda ise o yaklaşımı ötekilerden ayıran üç temel dayanak gösterilir. En altta derste anılan düşünürler yer alır.",
  alt: `Yedi adımlı siyaset şeması. ${politicsRows233.map((r) => `${r.category} · ${r.approach} (${r.names.join(", ")}): ${r.anchors.join(", ")}`).join("; ")}.`,
  steps: politicsRows233.map((r) => r.short),
  draw: (_value, step) => {
    const r = politicsRows233[step];
    const els: El[] = [];
    politicsCategories233.forEach((cat, i) => {
      const x = i * (POL_W + POL_GAP);
      const on = r.category === cat;
      els.push(
        box(x, -0.80, POL_W, 0.80, { tone: on ? "a" : "muted", on }),
        txt(v(x + POL_W / 2, -0.40), polCatBoxLabel[cat], "c", { small: true, bold: on, tone: "ink" }),
      );
    });
    els.push(txt(v(WIDTH / 2, -1.48), r.approach, "c", { small: true, bold: true, tone: "a" }));
    r.anchors.forEach((anchor, i) => {
      const x = i * (POL_W + POL_GAP);
      els.push(
        box(x, -2.86, POL_W, 0.82, { tone: "b", on: true }),
        txt(v(x + POL_W / 2, -2.45), anchor, "c", { small: true, bold: true, tone: "ink" }),
      );
    });
    els.push(txt(v(WIDTH / 2, -3.54), `Derste anılan: ${r.names.join(", ")}`, "c", { small: true, bold: true, tone: "c" }));
    return {
      els: [...els, ...pad(-0.25, 0.25, WIDTH + 0.25, -4.05)],
      readout: [
        `${r.category} · ${r.approach} · ${r.names.join(", ")}`,
        `Dayanak: ${r.basis} ${r.limitFocus}`,
        `Dikkat: ${r.caution}`,
      ],
    };
  },
};
check233(politicsRows233.every((r) => r.anchors.every((a) => a.length <= 12)), "siyaset dayanak etiketleri 3 sütuna sığmalı");

/* ---------- 4 · Sanat felsefesi: dört estetik kutup ve ilişki oku ---------- */

const ART_W = 3.2;
const ART_H = 0.82;
const POLE_POS: Record<ArtPole233, readonly [number, number]> = {
  dunya: [0.2, -0.82],
  sanatci: [7.2, -0.82],
  eser: [3.7, -2.52],
  izleyici: [3.7, -4.22],
};
const ARROWS: readonly { from: ArtPole233; to: ArtPole233; a: readonly [number, number]; b: readonly [number, number] }[] = [
  { from: "dunya", to: "eser", a: [2.6, -0.92], b: [4.2, -1.60] },
  { from: "sanatci", to: "eser", a: [8.0, -0.92], b: [6.4, -1.60] },
  { from: "eser", to: "izleyici", a: [5.3, -2.62], b: [5.3, -3.30] },
];
const artFigure: FigureDef = {
  caption: "Dört kutu estetik incelemenin dört kutbudur: dünya, sanatçı, eser ve izleyici. Seçili yaklaşımda öne çıkan kutuplar ve aralarındaki bağlantı okları vurgulanır; diğer bağlantılar kesik çizgiyle soluk kalır. Alttaki dolu şerit yaklaşımı ve düşünürü özetler.",
  alt: `Yedi adımlı sanat şeması. ${artRows233.map((r) => `${r.approach}: ${r.activePoles.map((p) => artPoleLabel233[p]).join(" ve ")}`).join("; ")}.`,
  steps: artRows233.map((r) => r.short),
  draw: (_value, step) => {
    const r = artRows233[step];
    const els: El[] = [];
    for (const ar of ARROWS) {
      const on = r.activeArrows.some(([f, t]) => f === ar.from && t === ar.to);
      els.push(
        vec(v(ar.a[0], ar.a[1]), v(ar.b[0], ar.b[1]), on ? { tone: "b", bold: true } : { tone: "muted", thin: true, dash: true }),
      );
    }
    for (const pole of artPoles233) {
      const [x, y] = POLE_POS[pole];
      const on = r.activePoles.includes(pole);
      els.push(
        box(x, y, ART_W, ART_H, { tone: on ? "a" : "muted", on }),
        txt(v(x + ART_W / 2, y + ART_H / 2), artPoleLabel233[pole], "c", { small: true, bold: on, tone: "ink" }),
      );
    }
    els.push(
      box(0, -5.42, WIDTH, 0.80, { tone: "c", on: true }),
      txt(v(WIDTH / 2, -5.02), r.badge, "c", { small: true, bold: true, tone: "ink" }),
    );
    return {
      els: [...els, ...pad(-0.25, 0.25, WIDTH + 0.25, -5.75)],
      readout: [
        `${r.approach} · ilişki: ${r.relationLabel} · ${r.names.length ? r.names.join(", ") : "bölümde ad verilmez"}`,
        r.claim,
        `Dikkat: ${r.caution}`,
      ],
    };
  },
};
check233(artRows233.every((r) => r.badge.length <= 32), "sanat alt şerit etiketi sığmalı");

/* ---------- 5 · Felsefi okuma ve yazma: yedi çözümleme denetimi ---------- */

const READ_WIDTH = 11.2;
const READ_LW = 3.9;
const READ_H = 0.76;
const READ_GAP = 0.22;
const READ_PX = 6.1;
const READ_PW = READ_WIDTH - READ_PX;
const readingFigure: FigureDef = {
  caption: "Her adım tablodaki bir okuma veya eleştiri hamlesini sınar. Soldaki listede seçilen denetim doludur; önceki denetimlerin sonucu yazılıdır, sonrakiler henüz sınanmadı. Sağdaki kutular hamlede saptanan bulguyu, kural sınırını ve son kararı gösterir.",
  alt: `Yedi adımlı çözümleme listesi. ${readingVerdicts233.map((r) => `${r.check}: ${r.ok ? "uygun" : "aykırı"}`).join("; ")}.`,
  steps: readingVerdicts233.map((r) => r.short),
  draw: (_value, step) => {
    const cur = readingVerdicts233[step];
    const els: El[] = [];
    readingVerdicts233.forEach((r, i) => {
      const y = -i * (READ_H + READ_GAP);
      const sel = i === step;
      const done = i <= step;
      els.push(
        box(0, y - READ_H, READ_LW, READ_H, { tone: sel ? "a" : "muted", on: sel }),
        txt(v(READ_LW / 2, y - READ_H / 2), r.short, "c", { small: true, bold: sel, tone: "ink" }),
        txt(v(READ_LW + 0.36, y - READ_H / 2), done ? (r.ok ? "uygun" : "aykırı") : "?", "e", {
          small: true,
          bold: done,
          tone: done ? (r.ok ? "b" : "warn") : "muted",
        }),
      );
    });
    els.push(
      txt(v(READ_PX + READ_PW / 2, -0.36), cur.short, "c", { small: true, bold: true, tone: "a" }),
      box(READ_PX, -1.78, READ_PW, 0.86, { tone: cur.ok ? "b" : "warn" }),
      txt(v(READ_PX + READ_PW / 2, -1.35), cur.line1, "c", { small: true, bold: true, tone: "ink" }),
      box(READ_PX, -3.02, READ_PW, 0.86, { tone: "muted" }),
      txt(v(READ_PX + READ_PW / 2, -2.59), cur.line2, "c", { small: true, bold: true, tone: "ink" }),
      box(READ_PX, -4.26, READ_PW, 0.86, { tone: cur.ok ? "b" : "warn", on: true }),
      txt(v(READ_PX + READ_PW / 2, -3.83), cur.ok ? "Ölçüte uygun" : "Ölçüte aykırı", "c", { small: true, bold: true, tone: "ink" }),
    );
    const bottom = -readingVerdicts233.length * (READ_H + READ_GAP);
    return {
      els: [...els, ...pad(-0.25, 0.25, READ_WIDTH + 0.25, bottom - 0.15)],
      readout: [
        `${cur.check}: ${cur.criterion}`,
        `Hamle: ${cur.sample}`,
        `${cur.ok ? "Uygun." : "Uygun değil."} ${cur.reason}`,
      ],
    };
  },
};
check233(readingVerdicts233.every((r) => r.short.length <= 14 && r.line1.length <= 18 && r.line2.length <= 18), "okuma kutu etiketleri sığmalı");

check233(ethicsSection233.figureTitle === ethicsSection233.title, "ahlak çizimi başlıkla eşleşmeli");
check233(religionSection233.figureTitle === religionSection233.title, "din çizimi başlıkla eşleşmeli");
check233(politicsSection233.figureTitle === politicsSection233.title, "siyaset çizimi başlıkla eşleşmeli");
check233(artSection233.figureTitle === artSection233.title, "sanat çizimi başlıkla eşleşmeli");
check233(readingSection233.figureTitle === readingSection233.title, "okuma çizimi başlıkla eşleşmeli");

export const depthFigures233: Record<string, Record<string, FigureDef>> = {
  "ahlak-felsefesi": { [ethicsSection233.title]: ethicsFigure },
  "din-felsefesi": { [religionSection233.title]: religionFigure },
  "siyaset-felsefesi": { [politicsSection233.title]: politicsFigure },
  "sanat-felsefesi": { [artSection233.title]: artFigure },
  "felsefi-okuma-ve-yazma": { [readingSection233.title]: readingFigure },
};
