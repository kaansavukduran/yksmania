import { A, L, S, T, mk } from "./biologyFigures060Kit";

export const trnaStructureFigure = mk({
  caption: "tRNA’nın iki görünümü için nitel model. Aynı işlevsel uçlar yonca ve L biçiminde izlenir.",
  alt: "İlk adımda yonca görünümü. Üstte amino asit bağlanan 3′ CCA ucu, altta antikodon döngüsü, iki yanda ayrı döngüler. İkinci adımda katlanmış L biçimi. 3′ CCA ve antikodon iki uzak uçta kalır.",
  h: 461,
  steps: ["Yonca görünümü", "Uzayda katlanma"],
  draw: (_value, step) => {
    if (step === 0) {
      return {
        els: [
          T(266, 30, "Amino asit bağlanma ucu", "c", { bold: true }),
          A(279, 51, 279, 82, "a"),
          T(335, 93, "3′ CCA", "c", { bold: true, tone: "a" }),
          L(244, 106, 244, 206, { tone: "c", bold: true }),
          L(279, 87, 279, 206, { tone: "c", bold: true }),
          ...[121, 144, 167, 190].map(y => L(246, y, 277, y, { tone: "c", thin: true })),
          S([[244, 198], [192, 197], [159, 171], [110, 183], [95, 225], [123, 258], [168, 250], [195, 221], [244, 221]], { tone: "c", open: true, bold: true }),
          S([[279, 198], [325, 198], [367, 175], [411, 186], [427, 226], [400, 257], [350, 251], [325, 222], [279, 222]], { tone: "c", open: true, bold: true }),
          T(142, 220, "D", "c"),
          T(384, 221, "TΨC", "c"),
          S([[244, 221], [244, 307], [213, 350], [229, 385], [262, 398], [300, 382], [311, 346], [279, 309], [279, 222]], { tone: "c", open: true, bold: true }),
          ...[249, 269, 289, 307].map(y => L(246, y, 277, y, { tone: "c", thin: true })),
          L(247, 391, 278, 391, { tone: "warn", bold: true }),
          T(266, 429, "Antikodon döngüsü", "c", { tone: "warn", bold: true }),
        ],
        readout: ["Yonca şemasında bazların eşleştiği kısımlar sap, diğer bölümler döngü olarak görünür. 3′ CCA üst uçta, antikodon alt uçtadır."],
      };
    }
    return {
      els: [
        T(260, 35, "Amino asit bağlanma ucu", "c", { bold: true }),
        A(185, 57, 185, 96, "a"),
        T(252, 115, "3′ CCA", "c", { bold: true, tone: "a" }),
        S([[185, 103], [173, 163], [173, 252], [187, 309], [230, 332], [304, 332], [396, 337]], { tone: "c", open: true, bold: true }),
        S([[209, 128], [198, 174], [199, 241], [216, 292], [253, 307], [318, 307], [390, 310]], { tone: "c", open: true, bold: true }),
        S([[391, 306], [426, 301], [448, 319], [437, 345], [405, 350], [394, 337]], { tone: "warn", open: true, bold: true }),
        T(399, 390, "Antikodon", "c", { tone: "warn", bold: true }),
      ],
      readout: ["Katlanmış tRNA’da amino asit bağlanma ucu ile antikodon, L biçiminin birbirinden uzak iki ucundadır."],
    };
  },
});
