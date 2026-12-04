import { A, C, L, R, S, T, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const views = [
  { label: "Oligodendrosit", location: "Merkezî sinir sistemi", detail: "Bir oligodendrosit, uzantılarıyla birden çok aksonun farklı bölgelerinde miyelin oluşturabilir." },
  { label: "Schwann hücresi", location: "Çevresel sinir sistemi", detail: "Miyelin yapan bir Schwann hücresi, tek bir aksonun bir bölümünü sarar. Komşu sarımlar farklı hücrelere ait olabilir." },
  { label: "Astrosit", location: "Merkezî sinir sistemi", detail: "Astrositin uzantıları damar ve sinir hücrelerine yakın olabilir. Astrositler nöronun çevresini düzenlemeye ve kan-beyin bariyerinin işleyişine katkı verir." },
  { label: "Mikroglia", location: "Merkezî sinir sistemi", detail: "Mikroglia çevresini gözetler. Bazı hücre artıkları ve yabancı parçacıklar mikroglia tarafından alınarak parçalanabilir." },
  { label: "Ependim", location: "Merkezî sinir sistemi", detail: "Ependim hücreleri beyin boşluklarını ve omuriliğin merkez kanalını döşer. Hareketli tüyler sıvı akımına katkı verebilir." },
] as const;

function axon(y: number, start: number, end: number): El[] {
  return [L(75, y, 465, y, { tone: "b", bold: true }), R(start, y - 16, end, y + 16, { tone: "c", fill: "c" })];
}

const diagrams: readonly (() => El[])[] = [
  () => [
    ...axon(109, 298, 355), ...axon(207, 309, 369),
    C(172, 158, 25, { tone: "a", fill: "a" }),
    S([[193, 150], [250, 144], [320, 124]], { tone: "a", open: true, bold: true }),
    S([[192, 166], [249, 169], [337, 192]], { tone: "a", open: true, bold: true }),
    T(124, 254, "Bir hücre", "c", { tone: "a", bold: true }),
    T(341, 254, "İki örnek miyelin bölgesi", "c", { tone: "c", bold: true }),
  ],
  () => [
    ...axon(163, 190, 330), C(263, 137, 14, { tone: "a", fill: "a" }),
    L(263, 177, 263, 215, { tone: "c", thin: true }),
    T(263, 248, "Bir hücre, bir miyelin bölgesi", "c", { tone: "c", bold: true }),
  ],
  () => [
    R(366, 88, 424, 240, { tone: "warn", fill: "warn" }),
    C(232, 171, 26, { tone: "a", fill: "a" }),
    S([[249, 157], [309, 121], [366, 115]], { tone: "a", open: true, bold: true }),
    S([[248, 180], [312, 210], [366, 204]], { tone: "a", open: true, bold: true }),
    S([[212, 173], [173, 139], [127, 158]], { tone: "a", open: true, bold: true }),
    C(100, 169, 27, { tone: "b", fill: "b" }),
    T(100, 260, "Nöron", "c", { tone: "b", bold: true }),
    T(232, 260, "Astrosit", "c", { tone: "a", bold: true }),
    T(395, 260, "Damar", "c", { tone: "warn", bold: true }),
  ],
  () => [
    C(244, 162, 27, { tone: "a", fill: "a" }),
    S([[230, 149], [178, 129], [117, 143]], { tone: "a", open: true, bold: true }),
    S([[235, 183], [169, 218], [121, 221]], { tone: "a", open: true, bold: true }),
    S([[262, 158], [318, 141], [351, 164]], { tone: "a", open: true, bold: true }),
    C(390, 153, 9, { tone: "warn", fill: "warn" }),
    C(420, 177, 7, { tone: "warn", fill: "warn" }),
    A(382, 181, 337, 183, "warn"),
    T(241, 261, "Mikroglia", "c", { tone: "a", bold: true }),
    T(404, 249, "Hücre artıkları", "c", { tone: "warn", bold: true }),
  ],
  () => {
    const els: El[] = [T(261, 95, "Sıvı bulunan boşluk", "c", { bold: true }), A(155, 119, 362, 119, "b")];
    for (const x of [137, 199, 261, 323, 385]) {
      els.push(R(x - 30, 173, x + 30, 220, { tone: "b", fill: "b" }), C(x, 198, 8, { tone: "a", fill: "a" }));
      for (const offset of [-17, -4, 9]) els.push(L(x+offset, 173, x+offset+6, 153, { tone: "c", thin: true }));
    }
    els.push(T(261, 255, "Boşluğu döşeyen hücreler", "c", { tone: "c", bold: true }));
    return els;
  },
];

export const neuronGliaFigure = mk({
  caption: "Beş glia hücresinin görev ve konum modeli. Her adımda hücrenin hangi yapıya komşu olduğuna ve görevini gösteren işarete bak. İlk çizimdeki iki miyelin bölgesi bir örnektir.",
  alt: "Örnek çizimler sırayla merkezî ve çevresel miyelin yapan hücreleri, damar ile nöron çevresindeki astrositi, artıkları alan mikrogliayı ve sıvı boşluğunu döşeyen ependim hücrelerini gösterir.",
  h: 300,
  steps: views.map(({ label }) => label),
  draw: (_value, step) => ({
    els: [T(266, 38, views[step].location, "c", { bold: true }), ...diagrams[step]()],
    readout: [views[step].detail],
  }),
});
