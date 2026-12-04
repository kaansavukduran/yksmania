import type { El, Tone } from "./figureKit";
import { C, L, PL, S, T, lead, mk } from "./biologyFigures060Kit";

const hinge = { x: 195, y: 230 };
const limbLength = 148;

export const elbowTendonFigure = mk({
  caption: "Dirsek menteşesi modelinde kas ve tendon bağlantıları. Açıyı değiştirince ön kol ile tutunma noktaları birlikte döner. Şema kas kuvvetini ölçmez.",
  alt: "Dikey üst kol ile dirsekte dönebilen ön kol. Ön taraftaki biseps ve arka taraftaki triseps, ayrı tendonlarla ön kolun farklı noktalarına bağlanır.",
  h: 414,
  param: { label: "Dirsek bükülme açısı", min: 15, max: 120, step: 5, init: 65, unit: "°" },
  steps: ["Ön kol bükülürken", "Ön kol açılırken"],
  draw: (degrees, step) => {
    const angle = degrees * Math.PI / 180;
    const along = (distance: number, normal = 0): [number, number] => [
      hinge.x + distance * Math.sin(angle) + normal * Math.cos(angle),
      hinge.y + distance * Math.cos(angle) - normal * Math.sin(angle),
    ];
    const forearm = along(limbLength);
    const bicepsEnd = along(54, 7);
    const tricepsEnd = along(15, -11);
    const bicepsTone: Tone = step === 0 ? "a" : "muted";
    const tricepsTone: Tone = step === 1 ? "b" : "muted";
    const arc = Array.from({ length: 13 }, (_, i): [number, number] => {
      const theta = angle * i / 12;
      return [hinge.x + 42 * Math.sin(theta), hinge.y + 42 * Math.cos(theta)];
    });
    const els: El[] = [
      L(195, 64, hinge.x, hinge.y, { tone: "ink", bold: true }),
      PL([along(1, -7), along(limbLength, -9), along(limbLength, 9), along(1, 7)], { tone: "ink", fill: "muted", bold: true }),
      C(hinge.x, hinge.y, 7, { tone: "ink", fill: "ink" }),
      C(forearm[0], forearm[1], 10, { tone: "ink", fill: "muted" }),
      L(hinge.x, hinge.y, hinge.x, hinge.y + 57, { tone: "muted", dash: true }),
      PL(arc, { tone: "c", open: true, bold: true }),
      T(177, 308, `${degrees}°`, "c", { tone: "c", bold: true }),
      S([[209, 79], [224, 97], [234, 134], [234, 161], [222, 182], [208, 155], [206, 112]], { tone: bicepsTone, fill: bicepsTone, bold: step === 0 }),
      S([[177, 76], [162, 92], [151, 130], [152, 157], [166, 178], [179, 155], [180, 112]], { tone: tricepsTone, fill: tricepsTone, bold: step === 1 }),
      L(221, 180, ...bicepsEnd, { tone: bicepsTone, bold: true }),
      L(167, 177, ...tricepsEnd, { tone: tricepsTone, bold: true }),
      C(...bicepsEnd, 4, { tone: bicepsTone, fill: bicepsTone }),
      C(...tricepsEnd, 4, { tone: tricepsTone, fill: tricepsTone }),
      ...lead(228, 118, 341, 72, "Biseps", bicepsTone, true),
      ...lead(160, 130, 134, 116, "Triseps", tricepsTone, true, "w"),
      ...lead(bicepsEnd[0], bicepsEnd[1], 357, 196, "Biseps tendonu", bicepsTone, true),
      ...lead(tricepsEnd[0], tricepsEnd[1], 134, 207, "Arka tendon", tricepsTone, true, "w"),
    ];
    return { els, readout: [
      step === 0 ? "Biseps dirseği bükmeye yardım eder. Tendonu ön kol kemiğini çeker." : "Triseps dirseği açmaya yardım eder. Tendonu dirseğin arkasındaki kemiğe kuvvet iletir.",
      "Bükülme ve açılmada kasların görevi değişir. İki kas, eklemi sabitlemek için birlikte de etkin olabilir.",
    ] };
  },
});

export const tendonAttachmentFigure = mk({
  caption: "Örnek tendon tutunmaları. Soldaki çizim değişirken kas, tendon ve kemik etiketlerini birlikte izle.",
  alt: "Omuz adımında kürek kemiğinin üzerindeki kasın tendonu pazu başının üst yanına uzanır. Topuk adımında baldırın arkasındaki tendon topuk kemiğine bağlanır.",
  h: 346,
  steps: ["Omuz tendonu", "Aşil tendonu"],
  draw: (_value, step) => {
    if (step === 0) {
      const els: El[] = [
        S([[92, 128], [132, 90], [218, 97], [249, 120], [218, 166], [181, 237], [133, 195]], { tone: "muted", fill: "muted", bold: true }),
        C(274, 145, 24, { tone: "ink", fill: "muted" }),
        S([[260, 156], [288, 159], [301, 206], [299, 303], [275, 303]], { tone: "ink", fill: "muted", bold: true }),
        S([[116, 91], [141, 66], [185, 67], [216, 83], [206, 95], [160, 100]], { tone: "a", fill: "a", bold: true }),
        S([[204, 83], [232, 93], [260, 109], [279, 121]], { tone: "warn", open: true, bold: true }),
        ...lead(155, 80, 332, 53, "Omuz kası", "a", true),
        ...lead(254, 107, 332, 105, "Omuz tendonu", "warn", true),
        ...lead(280, 151, 334, 176, "Pazu başı", "ink", true),
        ...lead(174, 202, 325, 244, "Kürek kemiği", "muted", true),
      ];
      return { els, readout: ["Kürek kemiğinin üzerindeki bu kasın tendonu pazu kemiğinin üst kısmına tutunur. Tendon kasın çekişini kemiğe iletir."] };
    }
    const els: El[] = [
      S([[198, 56], [223, 62], [225, 118], [215, 184], [205, 237], [190, 242], [184, 197], [186, 120]], { tone: "muted", fill: "muted", bold: true }),
      S([[168, 230], [188, 226], [218, 241], [254, 248], [280, 265], [276, 281], [219, 292], [166, 285], [152, 262]], { tone: "ink", fill: "muted", bold: true }),
      S([[125, 58], [145, 41], [170, 54], [179, 97], [174, 128], [158, 161], [135, 148], [120, 111]], { tone: "a", fill: "a", bold: true }),
      S([[141, 145], [147, 182], [148, 221], [160, 258]], { tone: "warn", open: true, bold: true }),
      ...lead(140, 95, 329, 70, "Baldır kası", "a", true),
      ...lead(147, 207, 327, 170, "Aşil tendonu", "warn", true),
      ...lead(168, 269, 331, 273, "Topuk kemiği", "ink", true),
    ];
    return { els, readout: ["Aşil tendonu baldır kaslarından topuk kemiğine kuvvet iletir. Tutunma noktası ayağın arkasındadır."] };
  },
});
