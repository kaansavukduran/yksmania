import { formatOhmMeasurement } from "../ohmFixedResistance";
import { fixedResistance, rheostatPath, rheostatPathExampleTitle, rheostatPathTitle, supplyVoltage, wireLength } from "../rheostatPath";
import { battery, resistor } from "./circuitElements";
import { circle, poly, seg, txt, v, vec, type El, type FigureDef } from "./figureKit";

const left = .92;
const right = 6.38;
const coilY = 2.5;
const x = (position: number) => left + (right - left) * position / wireLength;
// Each marked centimeter is an actual drawn contact point on the coil.
const coil = Array.from({ length: wireLength * 2 + 1 }, (_, index) =>
  v(x(index / 2), coilY + (index % 2 ? .16 : 0)),
);

function draw(position: number, rightEndConnected: boolean) {
  const model = rheostatPath(position, rightEndConnected);
  const contact = position * 2;
  const sliderX = x(position);
  const active = rightEndConnected ? coil.slice(contact) : coil.slice(0, contact + 1);
  const unused = rightEndConnected ? coil.slice(0, contact + 1) : coil.slice(contact);
  const els: El[] = [
    ...battery(v(3.4, 0), v(0, 0), `${supplyVoltage} V`),
    ...resistor(v(3.4, 0), v(7.4, 0), `${fixedResistance} Ω`),
    seg(v(0, 0), v(0, 3.8)),
    seg(v(0, 3.8), v(sliderX, 3.8)),
    vec(v(sliderX, 3.8), v(sliderX, coilY + .09), { tone: "a", bold: true }),
    txt(v(sliderX, 4.3), "Sürgü", "c", { small: true, bold: true }),
    txt(v(left + .15, 1.93), "Sol uç", "e", { small: true }),
    txt(v(right, 1.93), "Sağ uç", "c", { small: true }),
  ];
  if (unused.length > 1) els.push(poly(unused, { open: true, tone: "muted" }));
  if (active.length > 1) els.push(poly(active, { open: true, tone: "a", bold: true }));
  els.push(
    circle(v(rightEndConnected ? left : right, coilY), .10, { tone: "muted" }),
    circle(v(sliderX, coilY), .085, { tone: "a", fill: "a" }),
  );
  els.push(...(rightEndConnected
    ? [seg(v(right, coilY), v(7.4, coilY)), seg(v(7.4, coilY), v(7.4, 0))]
    : [seg(v(left, coilY), v(left, 1.38)), seg(v(left, 1.38), v(7.4, 1.38)), seg(v(7.4, 1.38), v(7.4, 0))]));
  return {
    els,
    readout: [
      `${rightEndConnected ? "Sağ" : "Sol"} uç bağlı. Etkin tel ${model.activeLength} cm.`,
      `Reosta ${formatOhmMeasurement(model.rheostatResistance)} Ω, toplam ${formatOhmMeasurement(model.totalResistance)} Ω, akım ${formatOhmMeasurement(model.current)} A.`,
    ],
  };
}

export const rheostatPathFigures = {
  [rheostatPathTitle]: {
    caption: "Bağlı ucu seç, sonra sürgüyü kaydır. Devrede kalan tel renkle ve ölçüm satırında işaretlenir.",
    alt: "Devrede hareketli sürgü, telin seçilen sabit ucu, 4 ohm sabit direnç ve 12 volt kaynak. Çizimde belirgin tel parçası sürgüden bağlı uca kadar uzanır.",
    param: { label: "Sürgünün soldan uzaklığı", unit: " cm", min: 0, max: 20, init: 4, step: 1 },
    steps: ["Sağ uç bağlı", "Sol uç bağlı"],
    draw: (position, step) => draw(position, step === 0),
  },
  [rheostatPathExampleTitle]: {
    caption: "Sağ uç kullanıldığında 16 cm konumunda etkin tel 4 cm kalır.",
    alt: "Sağ uç ve soldan 16 santimetredeki sürgü bağlı. Etkin tel 4 santimetre, akım 2 amper.",
    draw: () => draw(16, true),
  },
} satisfies Record<string, FigureDef>;
