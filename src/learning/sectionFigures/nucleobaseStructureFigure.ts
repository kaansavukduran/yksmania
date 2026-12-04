import { nucleobases } from "../nucleobaseStructures";
import { L, T, mk } from "./biologyFigures060Kit";

type Point = readonly [number, number];

function extent(values: number[]) {
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  return { mid: (hi + lo) / 2, span: hi - lo };
}

function bondBetween(from: Point, to: Point, order: 1 | 2) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  const ux = dx / length;
  const uy = dy / length;
  const trim = Math.min(length * 0.24, 13);
  const offsets = order === 2 ? [-3, 3] : [0];
  return offsets.map(offset => L(
    from[0] + ux * trim - uy * offset,
    from[1] + uy * trim + ux * offset,
    to[0] - ux * trim - uy * offset,
    to[1] - uy * trim + ux * offset,
  ));
}

export const nucleobaseStructureFigure = mk({
  caption: "PubChem kayıtlarından iki boyutlu yapı şemaları. Molekül boyutu ve uzaydaki açı bu çizimden ölçülmez.",
  alt: "Seçilen baz, atom sembolleri ve tek ya da çift çizgili bağlarla gösteriliyor. Adenin ve guanin çift halkalı. Sitozin, timin ve urasil tek halkalı. Timinde urasilden farklı olarak halka dışında bir metil grubu var.",
  h: 425,
  steps: nucleobases.map(base => base.name),
  draw: (_value, step) => {
    const base = nucleobases[step];
    const x = extent(base.atoms.map(atom => atom[1]));
    const y = extent(base.atoms.map(atom => atom[2]));
    const scale = Math.min(404 / x.span, 281 / y.span);
    const points: Point[] = base.atoms.map(([, px, py]) => [266 + (px - x.mid) * scale, 210 - (py - y.mid) * scale]);
    return {
      els: [
        T(266, 27, `${base.name} (${base.symbol})`, "c", { bold: true }),
        ...base.bonds.flatMap(([i, j, order]) => bondBetween(points[i], points[j], order)),
        ...base.atoms.map(([atom], i) => T(points[i][0], points[i][1], atom, "c", { bold: atom !== "H", tone: atom === "N" ? "c" : atom === "O" ? "warn" : "ink" })),
        T(266, 394, `${base.rings} halka · ${base.rings === 2 ? "Pürin" : "Pirimidin"}`, "c", { bold: true }),
      ],
      readout: [`${base.name} · ${base.rings} halka · ${base.location}.`, step === 3 ? "Timinde halka dışındaki C atomuna üç H bağlıdır. Bu grup metildir." : step === 4 ? "Urasilde timindeki halka dışı metil grubu bulunmaz." : "Halkayı izlerken bir atomdan çık ve bağlar boyunca aynı atoma dön."],
    };
  },
});
