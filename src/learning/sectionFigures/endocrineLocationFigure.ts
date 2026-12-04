import { C, L, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const glands = [
  { label: "Hipotalamus", x: 190, y: 76, title: "Hipotalamus · beyin tabanı", detail: ["Beynin alt bölümündedir. Hipofize ulaşan sinirsel ve hormonal sinyallere katılır."] },
  { label: "Hipofiz", x: 190, y: 90, title: "Hipofiz · hipotalamusun altında", detail: ["Beyin tabanında, hipotalamusun hemen altındadır. İnce bir sapla hipotalamusa bağlıdır."] },
  { label: "Epifiz", x: 190, y: 62, title: "Epifiz · beynin içi", detail: ["Beynin içinde ve orta hatta yakın bir bezdir. Melatonin salgılar. Nokta, önden bakışta yaklaşık yüksekliği gösterir."] },
  { label: "Tiroit", x: 190, y: 126, title: "Tiroit · boyun önü", detail: ["Gırtlağın altında ve soluk borusunun ön-yan tarafındadır."] },
  { label: "Paratiroit", x: 192, y: 126, title: "Paratiroit · tiroidin arka yüzü", detail: ["Boyunda, çoğunlukla tiroidin arka yüzünde bulunan küçük bezlerdir. Önden görünüşte iki konum üst üste düşer."] },
  { label: "Timüs", x: 190, y: 180, title: "Timüs · göğüs kemiğinin arkası", detail: ["Göğsün üst-ön kısmında, akciğerlerin arasında bulunur. T lenfositlerinin olgunlaşmasına katkı verir."] },
  { label: "Böbrek üstü", x: 151, y: 236, title: "Böbrek üstü bezleri · böbreklerin üstü", detail: ["Her böbreğin üst tarafında ayrı bir böbrek üstü bezi bulunur. Her ikisi de seçili işaretle gösterilir."] },
  { label: "Pankreas", x: 199, y: 247, title: "Pankreas · midenin arkası", detail: ["Üst karında uzanır. Endokrin adacıklardan insülin ve glukagon gibi hormonlar kana salgılanır."] },
  { label: "Yumurtalık", x: 160, y: 309, title: "Yumurtalıklar · pelvisin içi", detail: ["Tipik dişi üreme anatomisinde alt karında, rahmin iki yanında yer alırlar."] },
  { label: "Testis", x: 170, y: 346, title: "Testisler · pelvisin altı", detail: ["Tipik erkek üreme anatomisinde pelvisin altında, skrotum içinde yer alırlar."] },
] as const;

export const endocrineLocationFigure = mk({
  caption: "Önden görünüşte yaklaşık bez konumları. Bir bez seçerek bulunduğu bölgeyi ve yüzey ilişkisini incele. Gösterim ölçekli değildir.",
  alt: "Baş, boyun, göğüs, karın ve pelvisin önden silüeti. Seçilen bez yaklaşık konumunda bir işaretle vurgulanır. Yumurtalık ve testis ayrı seçimlerdir.",
  h: 378,
  picks: glands.map(gland => ({ label: gland.label, title: gland.title, detail: [...gland.detail] })),
  draw: (_value, _step, pick) => {
    const body: [number, number][] = [[176, 99], [165, 104], [130, 121], [112, 141], [129, 175], [132, 239], [130, 284], [142, 316], [160, 337], [190, 340], [220, 337], [239, 315], [250, 283], [248, 231], [251, 172], [268, 141], [250, 119], [214, 104], [205, 99]];
    const els: El[] = [
      S(body, { tone: "muted", fill: "muted", thin: true }),
      C(190, 62, 42, { tone: "muted", fill: "muted", thin: true }),
      L(190, 145, 190, 219, { tone: "muted", dash: true }),
      S([[160, 237], [141, 233], [132, 245], [138, 269], [154, 272], [162, 262]], { tone: "muted", thin: true }),
      S([[220, 237], [239, 233], [248, 245], [242, 269], [226, 272], [218, 262]], { tone: "muted", thin: true }),
      T(93, 62, "Baş", "w", { tone: "muted" }),
      T(93, 126, "Boyun", "w", { tone: "muted" }),
      T(93, 180, "Göğüs", "w", { tone: "muted" }),
      T(93, 246, "Karın", "w", { tone: "muted" }),
      T(93, 307, "Pelvis", "w", { tone: "muted" }),
    ];
    const labelY = (index: number) => 32 + 34 * index;
    const gland = glands[pick];
    if (gland) {
      const behind = gland.label === "Paratiroit";
      const paired = gland.label === "Böbrek üstü" || gland.label === "Yumurtalık" || gland.label === "Testis";
      els.push(C(gland.x, gland.y, 8, { tone: "a", fill: behind ? undefined : "a", dash: behind, bold: true }));
      if (paired) els.push(C(380 - gland.x, gland.y, 8, { tone: "a", fill: "a", bold: true }));
      const labelX = paired ? Math.max(gland.x, 380 - gland.x) : gland.x;
      els.push(L(labelX + 12, gland.y, 313, labelY(pick), { tone: "a", thin: true, dash: behind }));
    }
    glands.forEach(({ label }, index) => els.push(T(326, labelY(index), label, "e", { pick: index, bold: index === pick })));
    return {
      els,
      readout: [gland
        ? gland.detail[0]
        : "Bir bez seç. Konumu ile yakındaki bir organ arasındaki ilişkiyi karşılaştır."],
    };
  },
});
