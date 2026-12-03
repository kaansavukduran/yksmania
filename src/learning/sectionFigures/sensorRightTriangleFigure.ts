import { sensorDistances, sensorOffset, sensorStart } from "../sensorRightTriangle";
import { fmt, pt, right, seg, txt, v, type El, type FigureDef } from "./figureKit";

export const sensorRightTriangleFigure: FigureDef = {
  caption: "Arabanın ilerlediği yolu değiştir. Düz çizgi üzerindeki konum ile işarete eğik uzaklığı aynı ölçekte izle.",
  alt: "Başlangıç ve yeni konum dikey bir doğru üzerinde. İşaret, doğrunun sağında. İki eğik çizgi işareti iki konuma bağlar. İşaretle dikey doğru arasındaki yatay uzaklık iki üçgende aynıdır.",
  param: { label: "İlerlenen yol", min: 10, max: 70, step: 1, init: 69, unit: " cm", plain: true },
  draw: (travel) => {
    const { remaining, first, second } = sensorDistances(travel);
    const scale = 0.06;
    const p = v(0, 0);
    const mark = v(sensorOffset * scale, 0);
    const start = v(0, sensorStart * scale);
    const end = v(0, remaining * scale);
    const els: El[] = [
      seg(p, start, { tone: "ink", bold: true }), seg(p, mark, { tone: "c", bold: true }),
      seg(start, mark, { tone: "b", bold: true }), seg(end, mark, { tone: "a", bold: true }),
      right(p, start, mark), pt(start, "Başlangıç", "nw"), pt(end, "Son konum", "w"), pt(mark, "İşaret", "se"),
      txt(v(4.02, 3.65), `İlk eğik: ${fmt(first, 1)} cm`, "e", { small: true, tone: "b", bold: true }),
      txt(v(4.02, 2.6), `Son eğik: ${fmt(second, 1)} cm`, "e", { small: true, tone: "a", bold: true }),
      txt(v(4.02, 1.55), `Kalan dik: ${remaining} cm`, "e", { small: true, bold: true }),
      txt(v(-2.7, 5.2), " ", "c"), txt(v(7.62, -0.7), " ", "c"),
    ];
    return { els, readout: [
      `Ortak yatay kenar ${sensorOffset} cm. İlk eğik uzaklık ${fmt(first, 1)} cm.`,
      `${travel} cm ilerledikten sonra dik kalan ${remaining} cm, eğik uzaklık ${fmt(second, 1)} cm.`,
    ] };
  },
};
