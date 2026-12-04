import { circle, poly, seg, txt, v, type El, type FigureDef, type Tone } from "./figureKit";
import { atpCycleTitle, lightPhosphorylationTitle, phosphateNumberTitle, substratePhosphateTitle } from "../adenosineCycleEvidence";
import { atpCycleFigure, phosphateNumberFigure, substratePhosphateFigure } from "./adenosineCycleFigures";

/*
 * ATP, schematic (not to scale): adenin – riboz – α–β–γ fosfat with the bond
 * types the MEBİ text names (N-glikozit, fosfoester, two fosfoanhidrit). Each
 * part opens a card. Hydrolysis removes the terminal (γ) phosphate. The second
 * figure decides the phosphorylation type by two questions: is the phosphate
 * handed over directly, or is there an ETS → H⁺ gradient → ATP sentaz chain;
 * and if a gradient, is the first energy light or a chemical donor? 2024 AYT
 * Fen 38: the common point of photosynthesis and respiration is chemiosmosis.
 */

type Part = { name: string; what: string; trap: string };
const PARTS: Part[] = [
  { name: "Adenin", what: "Azotlu baz (pürin). Adenin + riboz = adenozin.", trap: "Fosfat sayısı adı belirler: 1 AMP, 2 ADP, 3 ATP; baz aynı kalır." },
  { name: "Riboz", what: "Beş karbonlu şeker. Deoksiriboz olsaydı molekül ATP olmazdı.", trap: "Yalnız fosfat sayısına bakıp ad verme; şekeri de denetle." },
  { name: "α fosfat", what: "Ribozla fosfoester bağıyla bağlı ilk fosfat. Adenin–riboz arasında N-glikozit bağı vardır.", trap: "Riboz–fosfat bağı fosfoanhidrit değildir." },
  { name: "β fosfat", what: "α ile fosfoanhidrit bağıyla bağlı ikinci fosfat.", trap: "ATP'de iki fosfoanhidrit bağı vardır (α–β ve β–γ)." },
  { name: "γ fosfat", what: "Uç fosfat: hidrolizde ayrılır, ATP + H₂O → ADP + Pi.", trap: "Bağ koparmak tek başına enerji vermez; net enerji bütün tepkimenin sonucudur." },
];
const atp: FigureDef = {
  caption:
    "ATP: adenin + riboz (= adenozin) + üç fosfat. Bir parçaya tıkla. Hidrolizde uç (γ) fosfat ayrılır ve ADP + Pi oluşur; enerji başka bir işe enzimle eşlenir. ATP kısa süreli taşıyıcıdır, uzun süreli depo değildir.",
  alt: "Solda adenin için altıgen simge, yanında riboz için beşgen simge. Sağda α, β ve γ yazan üç fosfat dairesi. Uçtaki γ fosfatın altında hidrolizde ayrıldığı yazıyor.",
  picks: PARTS.map((p) => ({ label: p.name, title: p.name, detail: [p.what, `Karıştırma: ${p.trap}`] })),
  draw: (_v, _s, pick = -1) => {
    const els: El[] = [];
    const on = (i: number) => pick === i;
    const tone = (i: number, t: Tone): Tone => (on(i) ? "a" : t);
    const hex = Array.from({ length: 6 }, (_, k) => v(0.9 + 0.8 * Math.cos((k * Math.PI) / 3 + Math.PI / 6), 0.9 + 0.8 * Math.sin((k * Math.PI) / 3 + Math.PI / 6)));
    els.push(poly(hex, { tone: tone(0, "b"), fill: tone(0, "b"), thin: !on(0) }));
    const pent = Array.from({ length: 5 }, (_, k) => v(3.6 + 0.75 * Math.cos((k * 2 * Math.PI) / 5 - Math.PI / 2), 0.9 + 0.75 * Math.sin((k * 2 * Math.PI) / 5 - Math.PI / 2)));
    els.push(poly(pent, { tone: tone(1, "c"), fill: tone(1, "c"), thin: !on(1) }));
    els.push(seg(v(1.7, 0.9), v(2.85, 0.9), { tone: "ink" }));
    const px = [6.2, 8.4, 10.6];
    els.push(seg(v(4.35, 0.9), v(px[0] - 0.45, 0.9), { tone: "ink" }));
    px.forEach((x, k) => {
      els.push(circle(v(x, 0.9), 0.45, { tone: tone(2 + k, "warn"), fill: tone(2 + k, "warn"), thin: !on(2 + k) }));
      if (k < 2) els.push(seg(v(x + 0.45, 0.9), v(px[k + 1] - 0.45, 0.9), { tone: "ink", bold: true }));
    });
    els.push(txt(v(0.9, 1.75), "Adenin", "n", { small: true, bold: on(0), tone: on(0) ? "a" : "ink", pick: 0 }));
    els.push(txt(v(3.6, 1.75), "Riboz", "n", { small: true, bold: on(1), tone: on(1) ? "a" : "ink", pick: 1 }));
    ["α fosfat", "β fosfat", "γ fosfat"].forEach((n, k) => els.push(txt(v(px[k], 1.4), n, "n", { small: true, bold: on(2 + k), tone: on(2 + k) ? "a" : "ink", pick: 2 + k })));
    els.push(txt(v(10.6, 0.4), "hidrolizde ayrılır", "s", { small: true, tone: "warn" }));
    els.push(txt(v(-0.2, 2.6), " ", "c"), txt(v(11.6, -0.4), " ", "c"));
    const sel = pick >= 0 ? PARTS[pick] : undefined;
    return { els, readout: [sel ? `${sel.name}: ${sel.what}` : "Bir parçaya tıkla ya da aşağıdan seç.", "ATP + H₂O → ADP + Pi (ekzergonik) · ADP + Pi + enerji → ATP + H₂O (fosforilasyon)."] };
  },
};

type Kind = { name: string; rows: [string, string, string]; where: string; trap: string; tone: Tone };
const KINDS: Kind[] = [
  { name: "Substrat düzeyi", rows: ["fosfat doğrudan", "gradyan yok", "O₂ gerekmez"], where: "Glikoliz ve Krebs döngüsünün belirli basamakları; fermantasyonda da.", trap: "ATP oluşması tek başına ETS kanıtı değildir.", tone: "b" },
  { name: "Oksidatif", rows: ["H⁺ gradyanı", "ilk enerji: kimyasal", "son alıcı O₂ / başka"], where: "Mitokondri iç zarı; prokaryotta hücre zarı. Kemosentezde inorganik verici de olabilir.", trap: "Oksijenli solunum yalnız mitokondrili canlılara özgü değildir (2026 AYT Fen 38).", tone: "c" },
  { name: "Foto", rows: ["H⁺ gradyanı", "ilk enerji: ışık", "pigment gerekir"], where: "Kloroplast tilakoit zarı; fotosentetik prokaryot zarları.", trap: "‘Proton gradyanı’ görünce kör oksidatif seçme; ilk enerji ışık ise foto.", tone: "warn" },
];
const kinds: FigureDef = {
  caption:
    "İki soruyla seç: (1) Fosfat organik ara üründen doğrudan mı aktarılıyor? Evet → substrat düzeyinde. (2) ETS → H⁺ gradyanı → ATP sentaz varsa ilk enerji ışık mı (foto), kimyasal vericinin yükseltgenmesi mi (oksidatif)? Fotosentez ile solunumun ortak noktası kemiozmozdur, elektron kaynakları değil (2024 AYT Fen 38 mantığı). Bir sütuna tıkla.",
  alt: "Üç sütun: substrat düzeyinde, oksidatif ve foto fosforilasyon; her sütunda üç ölçüt satırı; oksidatif ve foto sütunları ortak 'kemiozmoz' bandıyla birleşiyor.",
  picks: KINDS.map((k) => ({ label: `${k.name} fosforilasyon`, title: `${k.name} fosforilasyon`, detail: [k.rows.join(" · "), `Nerede: ${k.where}`, `Karıştırma: ${k.trap}`] })),
  draw: (_v, _s, pick = -1) => {
    const els: El[] = [];
    const W = 5.2;
    // Each criterion wraps at about 11 characters so a phone-size font stays
    // inside its column; criteria are separated by a wider gap.
    const wrap = (t: string) => {
      const out: string[] = [];
      for (const w of t.split(" ")) {
        const last = out[out.length - 1];
        if (last && (last + " " + w).length <= 11) out[out.length - 1] = last + " " + w;
        else out.push(w);
      }
      return out;
    };
    const H = 6.4;
    KINDS.forEach((k, i) => {
      const x = i * (W + 0.3);
      const on = pick === i;
      const tone: Tone = on ? "a" : k.tone;
      els.push(poly([v(x, 0), v(x + W, 0), v(x + W, H), v(x, H)], { tone, fill: tone, thin: !on }));
      els.push(txt(v(x + W / 2, H), k.name, "n", { bold: true, tone: on ? "a" : "ink", pick: i }));
      let y = H - 0.75;
      k.rows.forEach((r) => {
        for (const line of wrap(r)) {
          els.push(txt(v(x + W / 2, y), line, "c", { small: true, tone: on ? "ink" : "muted" }));
          y -= 0.82;
        }
        y -= 0.35;
      });
    });
    els.push(poly([v(W + 0.3, -0.25), v(3 * W + 0.6, -0.25)], { tone: "a", open: true, bold: true }), txt(v(2 * W + 0.45, -0.25), "ortak: kemiozmoz", "s", { small: true, bold: true, tone: "a" }));
    els.push(txt(v(-0.2, H + 0.9), " ", "c"), txt(v(3 * W + 0.8, -1.1), " ", "c"));
    const sel = pick >= 0 ? KINDS[pick] : undefined;
    return { els, readout: [sel ? `${sel.name}: ${sel.where}` : "Bir sütuna tıkla ya da aşağıdan seç.", "Hücre ATP'yi sürekli üretir ve tüketir: son ATP = başlangıç + sentez − hidroliz."] };
  },
};

const atpPool: FigureDef = {
  caption: "Kapalı öğretim modelinde başlangıç ATP’sinden hareket et. Sentezlenen ATP’yi ekle, hidrolizlenen ATP’yi çıkar. Başlangıç ve son miktar aynı ölçekle çizilir.",
  alt: "Yatay iki çubuk. Başlangıçta 100 ATP molekülü. Sentez 20, hidroliz başlangıçta 35, son çubuk 85. Hidroliz sürgüyle değişir.",
  param: { label: "Hidrolizlenen ATP", min: 0, max: 60, step: 5, init: 35 },
  draw: (hydrolysis) => {
    const start = 100, synthesis = 20;
    const finish = start + synthesis - hydrolysis;
    const difference = hydrolysis - synthesis;
    const els: El[] = [
      seg(v(0, 0.05), v(0, 3.25), { tone: "ink" }),
      txt(v(0, 3.35), "ATP molekül sayısı", "n", { small: true, bold: true }),
      txt(v(-2.35, 3.95), "", "c"),
      txt(v(7.85, -0.5), "", "c"),
    ];
    const rows = [{ y: 2.45, label: "Başlangıç", amount: start, tone: "b" }, { y: 1.1, label: "Son ATP", amount: finish, tone: "a" }] as const;
    for (const {y, label, amount, tone} of rows) {
      const end = amount * 0.05;
      els.push(poly([v(0, y - 0.31), v(end, y - 0.31), v(end, y + 0.31), v(0, y + 0.31)], { tone, fill: tone, thin: true }));
      els.push(txt(v(-0.16, y), label, "w", { small: true, bold: true }));
      els.push(txt(v(end + 0.2, y), String(amount), "e", { small: true, bold: true }));
    }
    const signed = difference > 0 ? `+${difference}` : String(difference).replace("-", "−");
    return { els, readout: [
      `Son ATP = ${start} + ${synthesis} − ${hydrolysis} = ${finish} molekül.`,
      `ADP ve serbest Pi’nin her birindeki net değişim ${signed} adet. ATP + ADP toplamı korunur.`,
    ] };
  },
};

export const biologyFiguresAtp: Record<string, Record<string, FigureDef>> = {
  "atp-metabolizma": {
    "ATP’nin parçalarını say, besinle rolünü karıştırma": atp,
    "ATP miktarını sentez ve hidrolizle hesapla": atpPool,
    [lightPhosphorylationTitle]: kinds,
    [phosphateNumberTitle]: phosphateNumberFigure,
    [atpCycleTitle]: atpCycleFigure,
    [substratePhosphateTitle]: substratePhosphateFigure,
  },
};
