import { reflectionWavefrontSolutionTitle, reflectionWavefrontTitle } from "../mebiReflectionWavefront";
import { A, L, PL, T, mk } from "./biologyFigures060Kit";

const directions = ["Işık ışını", "Gelen su dalgası", "Yansıyan su dalgası"];

function frame(angle: number, step: number) {
  const radians = angle * Math.PI / 180;
  const x = Math.sin(radians);
  const y = Math.cos(radians);
  const cx = 268;
  const cy = 230;
  const incomingX = (distance: number) => cx - x * distance;
  const outgoingX = (distance: number) => cx + x * distance;
  const rayY = (distance: number) => cy - y * distance;
  const incoming = A(incomingX(158), rayY(158), cx, cy, "a", { bold: true });
  const outgoing = A(cx, cy, outgoingX(158), rayY(158), "b", { bold: true });
  const mode = directions[step] ?? directions[0];
  const arc = (direction: number) => PL(Array.from({ length: 14 }, (_, i) => {
    const theta = direction * radians * i / 13;
    return [cx + 29 * Math.sin(theta), cy - 29 * Math.cos(theta)];
  }), { open: true, tone: direction < 0 ? "a" : "b" });
  const fronts = step === 0 ? [] : [62, 103, 144].map(distance => {
    const position = step === 1 ? incomingX(distance) : outgoingX(distance);
    const centerY = rayY(distance);
    const sign = step === 1 ? -1 : 1;
    const halfSpan = Math.min(38, (distance * y - 3) / Math.max(x, 0.01));
    return L(position - y * halfSpan, centerY - sign * x * halfSpan, position + y * halfSpan, centerY + sign * x * halfSpan, { tone: step === 1 ? "a" : "b", bold: true });
  });
  return {
    els: [
      T(266, 32, mode, "c", { bold: true }),
      L(48, cy, 484, cy, { tone: "ink", bold: true }),
      L(cx, 57, cx, cy, { tone: "muted", dash: true }),
      T(325, 65, "Normal", "c", { tone: "muted", bold: true }),
      ...(step === 0
        ? angle === 0
          ? [A(cx, 74, cx, 133, "a", { bold: true }), A(cx, 195, cx, 142, "b", { dash: true, bold: true }), L(cx, 194, cx, cy, { tone: "a" })]
          : [incoming, outgoing, arc(-1), arc(1)]
        : step === 1 ? [incoming, ...fronts, ...(angle > 0 ? [arc(-1)] : [])]
        : [outgoing, ...fronts, ...(angle > 0 ? [arc(1)] : [])]),
      T(266, 260, step === 0 ? "Yansıtıcı yüzey" : "Düzlem engel", "c", { bold: true }),
      T(151, 302, `Gelme ${angle}°`, "c", { tone: "a", bold: true }),
      T(389, 302, `Yansıma ${angle}°`, "c", { tone: "b", bold: true }),
    ],
    readout: [
      `Normalden ölçülen gelme ve yansıma açıları ${angle}°. Engel ile ilerleme doğrultusu arasındaki açı ${90 - angle}°.`,
      ...(step === 0 ? ["Kırmızı ok geliş, mavi ok dönüş yönünü gösterir."] : ["Her düz cephe çizgisi ilerleme okuna diktir."]),
    ],
  };
}

export const mebiReflectionWavefrontFigures = {
  [reflectionWavefrontTitle]: mk({
    caption: "Açıyı değiştir. İlk adımda ışının iki yönünü, öbür adımlarda gelen ve yansıyan su dalgasını aynı açıyla incele.",
    alt: "Yatay engel ve ona dik kesikli normal. Işık adımında iki ok, su dalgası adımlarında ilerleme oku ve ona dik dalga cepheleri görünüyor.",
    steps: directions,
    param: { label: "Gelme açısı", min: 0, max: 70, step: 5, init: 35, unit: "°" },
    h: 326,
    draw: frame,
  }),
  [reflectionWavefrontSolutionTitle]: mk({
    caption: "Dalga cephesi ile engel arasındaki açı 30°. Cephenin diki ile engelin diki de 30° yapar.",
    alt: "Üç paralel dalga cephesi ve onlara dik ilerleme oku. Yansıma açısı normalden 30 derece olarak ölçülüyor.",
    h: 326,
    draw: () => frame(30, 2),
  }),
};
