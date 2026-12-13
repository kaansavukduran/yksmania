import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import {
  GateBench,
  IonizationGateFigure,
} from "../src/learning/IonizationGateFigure";
import {
  admits,
  atomThresholds,
  gatePair,
  pairTrial,
  walks,
} from "../src/learning/ionizationGate";

it("uses PubChem neutral-atom energies and independently agrees with RSC's molar measurements", () => {
  // RSC first ionisation energies, kJ/mol, independent of the PubChem eV table.
  const kj = {
    Na: 495.845,
    Mg: 737.75,
    Al: 577.539,
    Si: 786.518,
    P: 1011.812,
    S: 999.589,
    Cl: 1251.186,
    Ar: 1520.571,
    Be: 899.504,
    Ca: 589.83,
    Sr: 549.47,
  };
  for (const s of [...walks.period, ...walks.group]) {
    expect(
      Math.abs((atomThresholds[s].mev / 1000) * 96.48533212 - kj[s]),
    ).toBeLessThan(0.13);
    expect(admits(s, atomThresholds[s].mev - 1)).toBe(false);
    expect(admits(s, atomThresholds[s].mev)).toBe(true);
  }
});
it("shows the Mg/Al and P/S dips, and the decreasing group, with a test energy students can choose", () => {
  const dips = [];
  for (const track of ["period", "group"] as const) {
    for (let i = 0; i + 1 < walks[track].length; i++) {
      const [a, b] = gatePair(track, i),
        t = pairTrial(track, i);
      expect(t % 10).toBe(0);
      expect(Number(admits(a, t)) + Number(admits(b, t))).toBe(1);
      if (track === "group")
        expect(atomThresholds[a].mev).toBeGreaterThan(atomThresholds[b].mev);
      else if (atomThresholds[a].mev > atomThresholds[b].mev)
        dips.push(a + "→" + b);
    }
  }
  expect(dips).toEqual(["Mg→Al", "P→S"]);
});
it("puts the photon indicator on the same energy scale as the accessible result", () => {
  const pair = gatePair("period", 4);
  for (const t of [0, 10359, 10360, 10420, 10487, 16000]) {
    const svg = renderToStaticMarkup(
      createElement(GateBench, { pair, energy: t }),
    );
    expect(svg).toContain("translate(" + (36 + (248 * t) / 16000) + " 164)");
    expect(svg.match(/cx="225"/g)?.length ?? 0).toBe(
      Number(t >= 10360) + Number(t >= 10487),
    );
  }
});
it("uses the worked readings on the printable sheet without controls", () => {
  expect(admits("Mg", 7000)).toBe(false);
  expect(admits("Al", 7000)).toBe(true);
  const s = renderToStaticMarkup(
    createElement(IonizationGateFigure, { reference: true }),
  );
  expect(s).toContain("10,42 eV");
  expect(s).toContain("yalnız kükürtten elektron");
  expect(s).not.toMatch(/<button|<input|<select/);
});
