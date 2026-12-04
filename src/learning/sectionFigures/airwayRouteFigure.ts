import { A, L, PL, S, T, lead, mk } from "./biologyFigures060Kit";
import type { El } from "./figureKit";

const stages = [
  { label: "Burun ve yutak", detail: "Hava burun boşluğundan yutağa gelir. Yutak hava ve besin yollarının ortak bölümüdür." },
  { label: "Gırtlak ve soluk borusu", detail: "Hava gırtlaktan soluk borusuna (trake) geçer. Soluk borusu iki ana bronşa ayrılır." },
  { label: "Bronşlar ve akciğerler", detail: "Sağ ve sol ana bronş kendi akciğerinde dallanır. Hava küçük dallardan alveollere ulaşır." },
  { label: "Diyafram", detail: "Diyafram akciğerlerin altında göğüs ve karın boşluklarını ayırır. Soluk alıp verirken göğüs boşluğunun hacmini değiştirmeye yardım eder." },
];

export const airwayRouteFigure = mk({
  caption: "Havanın burundan iki akciğere gidişini gösteren nitel model. Önden görünümde kişinin sağ akciğeri çizimin solundadır.",
  alt: "Üstte burun, yutak ve gırtlak. Aşağı doğru inen soluk borusu iki akciğere dallanır. Diyafram iki akciğerin altında bir kemer biçimindedir.",
  h: 459,
  steps: stages.map(({ label }) => label),
  draw: (_value, step) => {
    const els: El[] = [
      S([[264, 20], [234, 30], [220, 54], [197, 72], [221, 84], [229, 106], [249, 119], [250, 142]], { tone: "muted", open: true, bold: true }),
      S([[264, 20], [289, 30], [300, 76], [293, 108], [281, 142]], { tone: "muted", open: true, bold: true }),
      S([[242, 166], [220, 142], [177, 157], [129, 219], [110, 297], [127, 342], [199, 327], [229, 301], [240, 244]], { tone: "b", fill: "b" }),
      S([[288, 166], [310, 144], [360, 165], [402, 218], [421, 285], [406, 338], [349, 325], [311, 302], [298, 253], [318, 232], [292, 222]], { tone: "c", fill: "c" }),
      PL([[218, 72], [262, 72], [264, 108], [265, 145], [265, 231]], { tone: "ink", bold: true, open: true }),
      PL([[265, 231], [224, 258], [185, 292]], { tone: "ink", bold: true, open: true }),
      PL([[265, 231], [303, 258], [357, 289]], { tone: "ink", bold: true, open: true }),
      L(224, 258, 184, 237, { tone: "ink" }),
      L(303, 258, 356, 230, { tone: "ink" }),
      S([[103, 380], [168, 350], [265, 335], [357, 349], [429, 380]], { tone: step === 3 ? "warn" : "muted", open: true, bold: true }),
    ];
    if (step === 0) {
      els.push(A(223, 72, 250, 72, "warn"));
      els.push(...lead(219, 72, 139, 54, "Burun", "warn"));
      els.push(...lead(264, 105, 330, 91, "Yutak", "warn"));
    } else if (step === 1) {
      els.push(A(265, 146, 265, 193, "warn", { bold: true }));
      els.push(...lead(264, 137, 167, 126, "Gırtlak", "warn", true));
      els.push(...lead(265, 181, 333, 93, "Soluk borusu", "warn", true));
    } else if (step === 2) {
      els.push(A(248, 242, 202, 278, "warn", { bold: true }));
      els.push(A(281, 242, 330, 274, "warn", { bold: true }));
      els.push(T(43, 118, "Sağ akciğer", "e", { tone: "b", bold: true }));
      els.push(T(489, 128, "Sol akciğer", "w", { tone: "c", bold: true }));
      els.push(T(265, 405, "Bronşlar", "c", { tone: "warn", bold: true }));
    } else {
      els.push(T(265, 405, "Diyafram", "c", { tone: "warn", bold: true }));
    }
    return { els, readout: [stages[step].detail] };
  },
});
