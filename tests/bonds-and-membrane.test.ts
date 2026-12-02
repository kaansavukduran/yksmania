import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { bondFamilies, bondFamiliesExampleTitle, bondFamiliesTable, bondFamiliesTitle, comparableTransportExampleTitle, comparableTransportTitle, transportPair } from "../src/learning/bondsAndMembrane";
import { bondsAndMembraneFigures } from "../src/learning/sectionFigures/bondsAndMembraneFigures";

it("keeps ions, partial charges, and the shared electron pair distinct", () => {
  const figure = bondsAndMembraneFigures["kovalent-bag-polar-apolar"][bondFamiliesTitle];
  expect(bondFamiliesTable.rows.map((row) => row.slice(0, 2))).toEqual([
    ["MgO", "İyonik"], ["HF", "Polar kovalent"], ["Br₂", "Apolar kovalent"],
  ]);
  for (const [step, family] of bondFamilies.entries()) {
    const { els, readout } = figure.draw(0, step);
    const labels = els.flatMap((element) => element.k === "text" ? [element.s] : []);
    expect(labels).toEqual(step === 1 ? [...family.parts, "δ⁺", "δ⁻"] : [...family.parts]);
    expect(els.filter((element) => element.k === "pt")).toHaveLength(step === 0 ? 0 : 2);
    if (step === 2) {
      expect(els.flatMap((element) => element.k === "circle" ? [element.tone] : [])).toEqual(["a", "a"]);
    }
    expect(readout).toContain(family.type);
  }
});

it("uses the same particle counts for both diagrams and opposite concentration directions", () => {
  const figure = bondsAndMembraneFigures["hucre-zarinda-madde-alisverisleri"][comparableTransportTitle];
  for (const high of [4, 5, 6, 7, 8]) {
    const { channel, pump } = transportPair(high);
    expect(channel).toEqual({ top: high, bottom: 2, energy: false });
    expect(pump).toEqual({ top: 2, bottom: high, energy: true });
    const draw = figure.draw(high, 0);
    expect(draw.els.filter((element) => element.k === "circle")).toHaveLength(2 * (high + 2));
    expect(draw.readout?.join(" ")).toContain(`Kanal üstten alta ${high} → 2`);
    expect(draw.readout?.join(" ")).toContain(`Pompa üstten alta 2 → ${high}`);
  }
});

it("pins all twenty 2018 TYT science rows and the two sheet diagrams", () => {
  const rows = osymRows.filter(({ y, e, test }) => y === 2018 && e === "TYT" && test === "Fen Bilimleri");
  expect(rows.map(({ a, physicalPage }) => [a, physicalPage]))
    .toEqual(["EC", "ADDB", "EEC", "ADEA", "DC", "BEE", "DE"].flatMap((answers, index) => [...answers].map((answer) => [answer, 34 + index])));
  expect(studyCheatSheet("detail-155")?.examples.find(({ title }) => title === bondFamiliesExampleTitle)?.stepFigures?.[0]).toBe(bondFamiliesTitle);
  expect(studyCheatSheet("detail-12")?.examples.find(({ title }) => title === comparableTransportExampleTitle)?.stepFigures?.[0]).toBe(comparableTransportTitle);
});
