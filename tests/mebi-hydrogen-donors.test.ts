import { expect, it } from "vitest";
import { donorContact, hydrogenDonorPairs } from "../src/learning/mebiHydrogenDonors";
import { mebiHydrogenDonorFigure } from "../src/learning/sectionFigures/mebiHydrogenDonorFigure";

it("keeps each hydrogen on its molecule and draws exactly one intermolecular contact", () => {
  expect(hydrogenDonorPairs.map(donorContact)).toEqual(["N–H···O", "O–H···N", "F–H···F"]);
  for (const [index, [hydrogens, centers, solidBonds]] of [[5, ["N", "O"], 5], [5, ["O", "N"], 5], [2, ["F", "F"], 2]].entries()) {
    const frame = mebiHydrogenDonorFigure.draw(0, index);
    const symbols = frame.els.flatMap((element) => element.k === "ball" && "label" in element ? [element.label] : []);
    expect(symbols.filter((symbol) => symbol !== "H")).toEqual(centers);
    expect(symbols.filter((symbol) => symbol === "H")).toHaveLength(Number(hydrogens));
    const segments = frame.els.filter((element) => element.k === "seg");
    expect(segments.filter((element) => !element.dash)).toHaveLength(Number(solidBonds));
    expect(segments.filter((element) => element.dash)).toHaveLength(1);
  }
});
