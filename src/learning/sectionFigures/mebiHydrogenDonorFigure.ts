import { donorContact, donorPairName, hydrogenDonorPairs } from "../mebiHydrogenDonors";
import { ball, seg, txt, v, type El, type FigureDef, type Tone, type V } from "./figureKit";

type Molecule = typeof hydrogenDonorPairs[number]["donor" | "acceptor"];
const centerTones: Record<Molecule["center"], Tone> = { N: "b", O: "warn", F: "c" };
const donorH: V[] = [v(1.2, 0), v(-0.77, 0.73), v(-0.72, -0.79)];

function drawMolecule(molecule: Molecule, centerX: number, positions: readonly V[], donor: boolean): El[] {
  const els: El[] = [ball(v(centerX, 0), 0.34, centerTones[molecule.center], molecule.center)];
  positions.slice(0, molecule.hydrogens).forEach(([x, y], index) => {
    const position = v(centerX + x, y);
    els.unshift(seg(v(centerX, 0), position, { bold: true }));
    els.push(ball(position, 0.21, donor && index === 0 ? "a" : "muted", "H"));
  });
  return els;
}

export const mebiHydrogenDonorFigure: FigureDef = {
  caption: "Adımla verici ve alıcıyı değiştir. Düz çizgileri aynı molekülde, noktalı teması iki molekül arasında takip et. Çizimler bağ açılarını ölçmek için kullanılmaz.",
  alt: "Solda verici molekül, sağda alıcı molekül. Noktalı çizgi solda kendi merkezine bağlı H ile sağdaki molekülün merkezi arasında. Atom etiketleri ve temasın gösterimi seçilen çifte göre değişir.",
  steps: hydrogenDonorPairs.map(donorPairName),
  draw: (_value, step) => {
    const pair = hydrogenDonorPairs[step];
    const acceptorH = pair.acceptor.hydrogens === 1 ? [v(1.06, -0.55)] : [v(0.58, 0.95), v(0.58, -0.95), v(1.18, 0)];
    const els = [
      ...drawMolecule(pair.donor, 0, donorH, true),
      ...drawMolecule(pair.acceptor, 3.34, acceptorH, false),
      seg(v(1.46, 0), v(2.98, 0), { tone: "a", dash: true, bold: true }),
      txt(v(0, -1.56), `${pair.donor.formula} verici`, "c", { bold: true, small: true }),
      txt(v(3.34, -1.56), `${pair.acceptor.formula} alıcı`, "c", { bold: true, small: true }),
      txt(v(2.17, 1.52), "Hidrojen bağı", "c", { tone: "a", small: true }),
    ];
    return { els, readout: [`${donorContact(pair)} · ${pair.donor.name} verici, ${pair.acceptor.name} alıcı.`, `Noktalı temas, vericinin H’si ile komşunun ${pair.acceptor.center} merkezi arasındadır.`] };
  },
};
