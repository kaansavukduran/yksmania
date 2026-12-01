import { expect, it } from "vitest";
import { hydrogenChlorideBondTitle, hydrogenChlorideExampleTitle } from "../src/learning/bondEnergyTeaching";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("uses the provided chlorine bond value in the energy table, arrow and solved example", () => {
  const figure = sectionFigures["ayt-entalpi-bag-hess"][hydrogenChlorideBondTitle];
  const frame = figure.draw(0, 2);
  expect(frame.readout?.[0]).toContain("678 − 862 = −184 kJ");
  const net = frame.els.find((el) => el.k === "vec" && el.tone === "warn");
  if (net?.k !== "vec") throw new Error("Net enerji oku eksik");
  expect(net.a[1] - net.b[1]).toBeCloseTo(184 * 0.0042, 10);
  const sheet = studyCheatSheet("detail-424")!;
  const row = sheet.sections.find(({ title }) => title === hydrogenChlorideBondTitle);
  expect(row?.table?.rows.find(([operation]) => operation === "Cl–Cl kopar")).toEqual(["Cl–Cl kopar", "1", "+242"]);
  const solved = sheet.examples.find(({ title }) => title === hydrogenChlorideExampleTitle);
  expect(solved?.answer).toContain("−184 kJ");
  expect(solved?.stepFigures).toEqual([undefined, undefined, hydrogenChlorideBondTitle]);
});
