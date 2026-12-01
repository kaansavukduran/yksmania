import { expect, it } from "vitest";
import { physicsFiguresAyt } from "../src/learning/sectionFigures/physicsFiguresAyt";
import { physicsFiguresPhoto } from "../src/learning/sectionFigures/physicsFiguresPhoto";

const figure = physicsFiguresPhoto["fotoelektrik-olay"]["Yavaşlatma ve kesme"];

it("distinguishes positive arrival energy, the stopping boundary and a return before the anode", () => {
  expect(figure.draw(-0.8, 0).readout?.[0]).toContain("0,2 eV. Akım var");
  expect(figure.draw(-1, 0).readout?.[0]).toContain("0 eV. Akım kesilir");
  expect(figure.draw(-1.2, 0).readout?.[0]).toContain("Akım yok");
  expect(figure.draw(-1.6 + 3 * 0.2, 0).readout?.[0]).toBe(figure.draw(-1, 0).readout?.[0]);
});

it("distinguishes exactly reaching the work function from being below either metal’s threshold", () => {
  const energy = physicsFiguresAyt["fotoelektrik-olay"]["Kmax-f grafiği"];
  const frequencyAtThreshold = (workFunction: number) => workFunction / 4.14e-15 / 1e14;
  expect(energy.draw(frequencyAtThreshold(2), 0).readout?.[0]).toContain("W = 2,0 eV: eşikte, Kmax = 0 eV");
  expect(energy.draw(frequencyAtThreshold(3), 0).readout?.[0]).toContain("W = 3,0 eV: eşikte, Kmax = 0 eV");
});
