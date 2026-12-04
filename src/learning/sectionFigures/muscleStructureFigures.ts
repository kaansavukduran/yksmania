import type { El } from "./figureKit";
import { C, L, R, S, T, lead, mk } from "./biologyFigures060Kit";

const scales = [
  {
    label: "Kas ve demet",
    readout: "Kas bir organdır. Dış kılıfın içindeki demetlerin her biri çok sayıda kas lifi taşır.",
  },
  {
    label: "Demet ve lif",
    readout: "Bir demet birçok kas lifi içerir. İskelet kasındaki her bir lif çok çekirdekli tek bir hücredir.",
  },
  {
    label: "Kas lifinin içi",
    readout: "Sarkolemma hücre sınırıdır. Miyofibriller sitoplazmada uzanır. Mitokondri ATP üretimine, sarkoplazmik retikulum kalsiyumun depolanmasına katkı verir.",
  },
  {
    label: "Miyofibril ve sarkomer",
    readout: "Bir miyofibrilde sarkomerler uç uca dizilir. İki Z çizgisi arasındaki bölüm, aktin ve miyozinin düzenlendiği tek sarkomerdir.",
  },
] as const;
const column = [125, 176, 227];

export const muscleOrganizationFigure = mk({
  caption: "İskelet kasının farklı büyütmelerdeki modeli. Her adım önceki kesitte görülen bir yapıyı büyütür.",
  alt: "İlk adım kas içindeki demetleri, ikinci adım demetteki lif kesitlerini gösterir. Üçüncüde tek lif zarı, miyofibriller, mitokondri ve kalsiyum deposu etiketlenir. Son adımda miyofibril boyunca yan yana iki sarkomer görülür.",
  h: 328,
  steps: scales.map(({ label }) => label),
  draw: (_value, step) => {
    const els: El[] = [];
    if (step === 0) {
      els.push(S([[48, 155], [80, 101], [155, 66], [243, 57], [318, 91], [349, 151], [330, 224], [245, 252], [158, 241], [81, 200]], { tone: "a", fill: "a", bold: true }));
      for (const [x, y] of [[134, 131], [187, 104], [247, 106], [287, 152], [253, 203], [187, 197], [132, 184]]) {
        els.push(C(x, y, 22, { tone: "a", bold: true }));
      }
      els.push(...lead(247, 106, 371, 82, "Kas demeti", "a", true));
      els.push(...lead(319, 94, 367, 165, "Dış kılıf", "muted", true));
    } else if (step === 1) {
      els.push(C(187, 152, 95, { tone: "a", fill: "a", bold: true }));
      for (const [x, y] of [[148, 104], [191, 94], [229, 110], [147, 146], [190, 146], [237, 151], [147, 189], [190, 196], [229, 192]]) {
        els.push(C(x, y, 16, { tone: "b", fill: "b" }));
        els.push(C(x - 9, y + 3, 3, { tone: "ink", fill: "ink" }));
      }
      els.push(...lead(190, 146, 347, 125, "Kas lifi", "b", true));
      els.push(...lead(181, 149, 349, 198, "Çekirdek", "ink", true));
    } else if (step === 2) {
      els.push(R(50, 86, 321, 257, { tone: "a", bold: true }));
      for (const y of column) {
        els.push(R(70, y - 8, 297, y + 8, { tone: "b", fill: "b" }));
        for (const x of [96, 134, 172, 210, 248, 283]) els.push(L(x, y - 7, x, y + 7, { tone: "b" }));
      }
      els.push(S([[128, 147], [149, 153], [163, 144], [181, 154], [198, 145], [216, 153], [235, 146]], { open: true, tone: "c", bold: true }));
      els.push(S([[211, 200], [225, 194], [253, 194], [270, 201], [250, 211], [222, 210]], { tone: "warn", fill: "warn" }));
      els.push(L(224, 202, 256, 202, { tone: "warn", bold: true }));
      els.push(...lead(321, 92, 352, 55, "Sarkolemma", "a", true));
      els.push(...lead(283, 124, 351, 118, "Miyofibril", "b", true));
      els.push(...lead(230, 148, 351, 175, "Kalsiyum deposu", "c", true));
      els.push(...lead(250, 201, 351, 235, "Mitokondri", "warn", true));
    } else {
      for (const x of [69, 267, 465]) {
        els.push(L(x, 84, x, 218, { tone: "ink", bold: true }));
        els.push(T(x, 62, "Z", "c", { tone: "ink", bold: true }));
      }
      for (const x of [69, 267]) {
        for (const y of [111, 166]) {
          els.push(L(x, y, x + 79, y, { tone: "b" }), L(x + 119, y, x + 198, y, { tone: "b" }));
          els.push(L(x + 49, y + 20, x + 149, y + 20, { tone: "warn", bold: true }));
        }
      }
      els.push(L(70, 239, 266, 239, { tone: "a" }));
      els.push(T(168, 267, "Bir sarkomer", "c", { tone: "a", bold: true }));
      els.push(T(362, 267, "Aktin ve miyozin", "c"));
    }
    return { els, readout: [scales[step].readout] };
  },
});

const muscles = [
  {
    name: "İskelet kası",
    readout: "Uzun, çizgili liflerin çok sayıda çekirdeği hücre çevresindedir. Somatik motor sinirler iskelet kasını uyarır.",
  },
  {
    name: "Düz kas",
    readout: "Mekik biçimli hücrenin çekirdeği ortadadır. Düzenli bantlaşma görülmez. Sindirim kanalının duvarı örnek bölgelerden biridir.",
  },
  {
    name: "Kalp kası",
    readout: "Çizgili ve dallanan hücreler ara disklerle bağlıdır. Çekirdek genellikle ortada ve tektir. Ritmi başlatan özelleşmiş hücrelerin etkinliğini otonom sinir sistemi düzenler.",
  },
] as const;

export const muscleTissueFigure = mk({
  caption: "Kas hücresi modellerinde biçimi, çekirdeğin yerini ve bantlaşmayı karşılaştır. Hücreler aynı ölçekte çizilmez.",
  alt: "Birinci adımda paralel çizgili, kenarlarında çok çekirdekli iskelet lifleri. İkinci adımda çizgisiz, ortasında tek çekirdekli mekik hücreler. Üçüncüde dallanmış ve ara diskle bağlanan çizgili kalp kası hücreleri.",
  h: 340,
  steps: muscles.map(({ name }) => name),
  draw: (_value, step) => {
    const els: El[] = [T(142, 28, muscles[step].name, "c", { bold: true })];
    if (step === 0) {
      for (const y of [86, 157, 228]) {
        els.push(R(40, y, 314, y + 44, { tone: "a", fill: "a" }));
        for (const x of [70, 94, 118, 142, 166, 190, 214, 238, 262, 286]) els.push(L(x, y + 2, x, y + 42, { tone: "a" }));
        for (const offset of [0, 74, 146]) els.push(C(65 + offset + (y % 3) * 7, y + 6, 5, { tone: "ink", fill: "ink" }));
      }
      els.push(...lead(167, 163, 340, 134, "Çok çekirdek", "ink", true));
      els.push(...lead(261, 238, 342, 232, "Enine bantlar", "a", true));
    } else if (step === 1) {
      for (const [x, y] of [[43, 100], [87, 163], [40, 224]]) {
        els.push(S([[x, y], [x + 48, y - 13], [x + 112, y - 24], [x + 166, y - 15], [x + 219, y], [x + 168, y + 13], [x + 113, y + 20], [x + 53, y + 13]], { tone: "b", fill: "b", bold: true }));
        els.push(S([[x + 91, y], [x + 113, y - 5], [x + 132, y], [x + 112, y + 5]], { tone: "ink", fill: "ink" }));
      }
      els.push(...lead(200, 163, 339, 137, "Ortada çekirdek", "ink", true));
      els.push(T(342, 228, "Mekik biçimi", "e", { tone: "b", bold: true }));
    } else {
      els.push(S([[49, 151], [126, 139], [174, 96], [251, 78], [305, 84], [305, 120], [258, 116], [211, 126], [181, 161], [222, 195], [300, 197], [299, 239], [227, 241], [164, 210], [126, 186], [49, 195]], { tone: "c", fill: "c", bold: true }));
      for (const x of [67, 89, 111]) els.push(L(x, 150, x, 187, { tone: "c" }));
      for (const x of [236, 259, 282]) els.push(L(x, 201, x, 234, { tone: "c" }));
      for (const x of [239, 259, 279]) els.push(L(x, 91, x, 113, { tone: "c" }));
      els.push(C(153, 167, 9, { tone: "ink", fill: "ink" }), C(271, 218, 7, { tone: "ink", fill: "ink" }), C(271, 101, 7, { tone: "ink", fill: "ink" }));
      els.push(S([[212, 194], [207, 203], [212, 208], [205, 218], [209, 231]], { open: true, tone: "warn", bold: true }));
      els.push(...lead(210, 213, 345, 265, "Ara disk", "warn", true));
      els.push(...lead(252, 87, 345, 76, "Dallanma", "c", true));
    }
    return { els, readout: [muscles[step].readout] };
  },
});
