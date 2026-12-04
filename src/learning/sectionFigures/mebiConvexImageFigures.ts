import { convexFocalLength, convexImageAt, convexImageSolutionTitle, convexImageTitle, convexObjectHeight, convexPositions } from "../mebiConvexImage";
import { A, C, L, T, mk } from "./biologyFigures060Kit";

function drawImage(_: number, step: number) {
  const { label, distance } = convexPositions[step] ?? convexPositions[0];
  const focus = convexFocalLength;
  const h = convexObjectHeight;
  const image = convexImageAt(distance);
  const x = (value: number) => 320 + 10 * value;
  const y = (value: number) => 186 - 23 * value;
  const fmt = (value: number) => value.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
  const parallelHeight = distance === null ? h * 0.64 : h;
  const secondHeight = distance === null ? -parallelHeight : 0;
  const distant = distance === null;
  const sourceX = -25;
  const rayReach = distant ? 10 : Math.min(11, distance + 2);
  const slope = distant ? -secondHeight / focus : h / distance;
  return {
    els: [
      T(266, 25, label, "c", { bold: true }),
      L(x(-26), y(0), x(14), y(0), { tone: "muted", dash: true }),
      L(x(0), y(-3.4), x(0), y(3.4), { tone: "ink", bold: true }),
      ...(distant ? [] : [A(x(-distance), y(0), x(-distance), y(h), "ink", { bold: true })]),
      A(x(distant ? sourceX : -distance), y(distant ? parallelHeight : h), x(0), y(parallelHeight), "a"),
      A(x(distant ? sourceX : -distance), y(distant ? secondHeight : h), x(0), y(secondHeight), "b"),
      A(x(0), y(parallelHeight), x(-rayReach), y(parallelHeight + rayReach * parallelHeight / focus), "a"),
      A(x(0), y(secondHeight), x(-rayReach), y(secondHeight - rayReach * slope), "b"),
      L(x(0), y(parallelHeight), x(image.x), y(image.height), { tone: "a", dash: true }),
      L(x(0), y(secondHeight), x(image.x), y(image.height), { tone: "b", dash: true }),
      ...(distant ? [C(x(image.x), y(image.height), 4, { tone: "warn", fill: "warn" })]
        : [A(x(image.x), y(0), x(image.x), y(image.height), "warn", { dash: true, bold: true })]),
      T(x(0), 287, "T", "c", { bold: true }),
      T(x(focus), 287, "F", "c", { bold: true }),
      T(x(2 * focus), 287, "M", "c", { bold: true }),
      L(x(0), y(0) + 12, x(0), 265, { tone: "muted", dash: true, thin: true }),
      L(x(focus), y(0) + 12, x(focus), 265, { tone: "muted", dash: true, thin: true }),
      L(x(2 * focus), y(0) + 12, x(2 * focus), 265, { tone: "muted", dash: true, thin: true }),
      T(266, 347, `Görüntü arkada ${fmt(image.x)} cm`, "c", { tone: "b", bold: true }),
    ],
    readout: [
      `Sanal görüntü aynanın arkasında ${fmt(image.x)} cm.`,
      distant ? "Çok uzaktaki eksenel nokta için görüntü F’de bir noktadır." : `Görüntü düz, ${fmt(image.height)} cm boyunda.`,
    ],
  };
}

export const convexImageFigures = {
  [convexImageTitle]: mk({
    caption: "T, tepeyi gösteren ayna düzlemi. F ve M aynanın arkasında. Sürekli çizgiler gerçek ışın, kesikli renkli çizgiler geri uzantıdır. Düşey boylar okunabilsin diye ölçeği büyütülmüştür.",
    alt: "Tümsek aynanın küçük açı modeli. İki yansıyan ışın aynanın önüne döner. Kesikli geri uzantılar aynanın arkasında sanal görüntünün yerini gösterir.",
    steps: convexPositions.map(position => position.label),
    h: 365,
    draw: drawImage,
  }),
  [convexImageSolutionTitle]: mk({
    caption: "24 cm’deki cismin sanal görüntüsü arkada 4,8 cm’de, 0,4 cm boyunda.",
    alt: "Geri uzantılar, arkadaki odaktan biraz önce 0,4 santimetre boyundaki düz görüntünün ucunda birleşiyor.",
    h: 365,
    draw: () => drawImage(0, 2),
  }),
};
