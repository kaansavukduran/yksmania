import { A, L, PL, S, T, mk } from "./biologyFigures060Kit";

export const kidneyStoneFigure = mk({
  caption: "Nitel böbrek kesitinde idrarın açık çıkışını ve üretere ilerleyen bir taşın akışı daralttığı örneği karşılaştır.",
  alt: "Böbrek kesitinde toplama kolları havuzcukta birleşiyor. Havuzcuğun çıkışı aşağı doğru üretere uzanıyor. İkinci adımda üreterdeki taş ve daralan idrar akışı işaretli.",
  h: 440,
  steps: ["Açık idrar yolu", "Taş akışı daraltıyor"],
  draw: (_value, step) => {
    const obstructed = step === 1;
    return {
      els: [
        S([[178, 45], [124, 77], [99, 168], [105, 250], [154, 307], [223, 298], [284, 248], [259, 209], [248, 183], [265, 153], [285, 110], [247, 64]], { tone: "b", fill: "b", bold: true }),
        PL([[154, 105], [219, 153], [241, 181], [178, 180]], { tone: "a", fill: "a" }),
        PL([[153, 247], [216, 213], [241, 185], [184, 197]], { tone: "a", fill: "a" }),
        S([[222, 153], [244, 165], [272, 193], [291, 233], [306, 277], [307, 392], [335, 392], [331, 271], [312, 218], [286, 177], [250, 152], [225, 139]], { tone: "c", fill: "c", bold: true }),
        A(207, 165, 260, 189, "c"),
        A(212, 209, 260, 190, "c"),
        A(275, 206, 310, 278, "c", { bold: true }),
        L(259, 178, 370, 143, { tone: "ink", thin: true }),
        T(416, 112, "Havuzcuk", "c", { bold: true }),
        T(376, 394, "Üreter", "c", { bold: true, tone: "c" }),
        ...(obstructed ? [
          PL([[308, 308], [321, 297], [334, 308], [335, 324], [320, 332], [308, 322]], { tone: "warn", fill: "warn", bold: true }),
          L(337, 313, 370, 313, { tone: "warn", thin: true }),
          T(414, 312, "Taş", "c", { bold: true, tone: "warn" }),
          A(321, 340, 321, 372, "c", { dash: true, thin: true }),
        ] : [A(321, 289, 321, 374, "c", { bold: true })]),
      ],
      readout: [obstructed
        ? "Örnekte taş üreterin iç açıklığını daraltır. Taşın böbrek tarafında sıvı birikebilir. Her taş akışı aynı ölçüde etkilemez."
        : "İdrar, böbrek içindeki toplama kollarından havuzcuğa gelir. Buradan üreterle mesaneye doğru ilerler."],
    };
  },
});
