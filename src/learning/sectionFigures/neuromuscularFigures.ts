import type { El, Tone } from "./figureKit";
import { A, C, L, R, S, T, lead, mk } from "./biologyFigures060Kit";

const junctionStages = [
  {
    title: "Asetilkolin salınır",
    label: "Motor nöron ucu",
    readout: "Sinir uyarısı motor nöron ucuna gelir. Keseciklerden çıkan asetilkolin, nöronla kas lifi arasındaki ince aralığa yayılır.",
  },
  {
    title: "Kas zarı uyarılır",
    label: "Motor uç plak",
    readout: "Asetilkolin motor uç plaktaki reseptörlere bağlanır. İyon kanallarından net pozitif yük girişi kas zarını depolarize eder.",
  },
  {
    title: "Kalsiyum salınır",
    label: "Kalsiyum deposu",
    readout: "Kas zarındaki uyarı hücrenin içine taşınır. Sarkoplazmik retikulumdan çıkan Ca²⁺, sarkoplazmada artar.",
  },
  {
    title: "Bağlanma yeri açılır",
    label: "Aktin boyunca",
    readout: "Ca²⁺ troponine bağlanır. Tropomiyozin yer değiştirir ve miyozinin bağlanabileceği bölgeler açılır. Bir sonraki çizimde çapraz köprü döngüsünü izle.",
  },
  {
    title: "Kalsiyum depoya döner",
    label: "Gevşeme",
    readout: "Uyarı sona erdiğinde Ca²⁺ pompalarla depoya taşınır. Düşen kalsiyumla bağlanma bölgeleri yeniden örtülür. Çapraz köprülerin ayrılması için de ATP gerekir.",
  },
] as const;

export const neuromuscularFigure = mk({
  caption: "Motor nörondan kas lifine uyarı ve gevşemenin nitel modeli. Asetilkolin aralıkta, kalsiyum kas lifinin içinde gösterilir.",
  alt: "Üstte motor nöron ucu ve içinde kesecikler, altında kas zarındaki reseptörler, en altta kalsiyum deposu ile ince filament görülür. Beş adımda asetilkolin aralığa çıkar, zarı uyarır, kalsiyum depodan çıkar ve son adımda depoya geri taşınır.",
  h: 372,
  steps: junctionStages.map(({ title }) => title),
  draw: (_value, step) => {
    const stage = junctionStages[step];
    const els: El[] = [
      S([[91, 19], [132, 19], [145, 53], [179, 77], [184, 101], [155, 116], [112, 117], [73, 103], [73, 79], [96, 51]], { tone: "warn", fill: "warn", bold: true }),
      L(35, 171, 300, 171, { tone: "a", bold: true }),
      S([[208, 171], [208, 207], [222, 223], [236, 207], [236, 171]], { open: true, tone: "a", bold: true }),
      R(60, 220, 181, 264, { tone: "c", fill: "c", bold: true }),
      L(62, 327, 292, 327, { tone: "b", bold: true }),
      T(345, 58, stage.label, "e", { tone: "a", bold: true }),
      ...lead(252, 171, 343, 155, "Kas zarı", "a", true),
      ...lead(163, 248, 338, 234, "Kalsiyum deposu", "c", true),
      ...lead(290, 326, 337, 325, "Aktin", "b", true),
    ];
    for (const [x,y] of [[97, 92], [138, 83], [151, 104]]) els.push(C(x, y, 7, { tone: "warn" }));
    for (const x of [101, 126, 151]) {
      els.push(R(x-5, 162, x+5, 180, { tone: "b", fill: "b" }));
    }
    if (step <= 1) {
      for (const [x, y] of (step === 0 ? [[100, 128], [131, 139], [155, 130]] : [[101, 154], [126, 153], [151, 153]])) {
        els.push(C(x, y, 4, { tone: "warn", fill: "warn" }));
      }
      els.push(...lead(148, step === 0 ? 130 : 153, 215, 120, "Asetilkolin", "warn", true));
      if (step === 1) els.push(A(126, 183, 126, 208, "a", { bold: true }), T(160, 198, "Na⁺", "e", { tone: "a" }));
    }
    if (step === 2 || step === 4) {
      const outward = step === 2;
      els.push(A(119, outward ? 262 : 307, 119, outward ? 307 : 265, "c", { bold: true }));
      els.push(T(156, 291, "Ca²⁺", "e", { tone: "c", bold: true }));
      if (!outward) els.push(T(220, 289, "ATP kullanan pompa", "e", { tone: "warn" }));
    }
    for (const x of [93, 147, 201, 255]) {
      const open = step === 3;
      els.push(C(x, 327, 5, { tone: open ? "a" : "muted", fill: open ? "a" : undefined }));
      if (open) els.push(C(x+12, 313, 4, { tone: "c", fill: "c" }));
    }
    if (step === 3) els.push(T(310, 281, "Bağlanma bölgeleri açık", "e", { tone: "a", bold: true }));
    return { els, readout: [stage.readout] };
  },
});

export const motorUnitsFigure = mk({
  caption: "Nitel çizimde iki motor birimin lif dağılımı gösterilir. Bir motor birim, bir motor nöronun bağlandığı bütün kas liflerinden oluşur.",
  alt: "Yukarıdaki iki motor nöron ayrı dallarla aşağıdaki şeritlere bağlanır. A nöronu birinci ve üçüncü life, B nöronu ikinci, dördüncü ve beşinci life gider. İki adım hangi liflerin birlikte etkinleştiğini gösterir.",
  h: 309,
  steps: ["Yalnız A uyarılır", "A ve B uyarılır"],
  draw: (_value, step) => {
    const toneB: Tone = step === 0 ? "muted" : "b";
    const fibers = [
      { x: 75, start: 135, tone: "a" },
      { x: 162, start: 358, tone: toneB },
      { x: 249, start: 135, tone: "a" },
      { x: 336, start: 358, tone: toneB },
      { x: 423, start: 358, tone: toneB },
    ] as const;
    const els: El[] = [
      C(135, 53, 23, { tone: "a", fill: "a", bold: true }),
      C(358, 53, 23, { tone: toneB, fill: toneB, bold: true }),
      T(135, 53, "A", "c", { tone: "a", bold: true }),
      T(358, 53, "B", "c", { tone: toneB, bold: true }),
    ];
    fibers.forEach(({ x, start, tone }, i) => {
      const y = start === 135 ? 125 : 105;
      els.push(S([[start, 77], [start, y], [x, y + 25], [x, 173]], { open: true, tone, bold: tone !== "muted" }));
      els.push(R(x-27, 174, x+27, 244, { tone, fill: tone }));
      els.push(T(x, 212, String(i+1), "c", { tone, bold: true }));
      els.push(T(x, 275, tone === "muted" ? "Dinlenir" : "Etkin", "c", { tone }));
    });
    return { els, readout: [step === 0
      ? "A motor nöronu 1 ve 3 numaralı lifleri birlikte etkinleştirir. 2, 4 ve 5 B motor birimine aittir."
      : "İki motor birim katılır ve beş lif etkinleşir. Daha fazla birimin katılması, bütün kasın ürettiği kuvveti artırabilir."] };
  },
});
