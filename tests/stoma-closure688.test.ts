import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { guardCellPair } from "../src/learning/sectionFigures/stomaFormFigure";
import { stomaClosureSteps, stomaClosureTitle, sunkenPoreTitle, transpirationFactorsTitle } from "../src/learning/stomaClosureEvidence";

it("separates ion loss from visible narrowing and closes the gap only in the final state", () => {
  expect(stomaClosureSteps.map(step => step.opening)).toEqual([1, 1, 0.45, 0]);
  const inner = (opening: number) => guardCellPair(opening, false).flatMap(el =>
    el.k === "poly" && el.open && el.bold ? [el.ps[2][0]] : [],
  );
  expect(inner(1)).toEqual([116, 218]);
  const [left, right] = inner(0.45);
  expect(left).toBeCloseTo(144.05);
  expect(right).toBeCloseTo(189.95);
  expect(inner(0)).toEqual([167, 167]);
});

it("provides the closure, real sunken-stoma image and cause table in both readers", () => {
  const id = "stoma-nodul-mikoriza";
  const micrograph = sectionImageFigures.get(id)?.get(sunkenPoreTitle);
  const file = readFileSync(new URL("../src/assets/nerium-stomatal-pit-cc0.webp", import.meta.url));
  expect(micrograph?.figure.assetSHA256).toBe(createHash("sha256").update(file).digest("hex"));
  expect(micrograph?.licence?.label).toBe("CC0 1.0");
  for (const reader of [studyGuide(id), studyCheatSheet("detail-350")]) {
    for (const title of [stomaClosureTitle, sunkenPoreTitle]) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
    const table = reader?.sections.find(section => section.title === transpirationFactorsTitle)?.table;
    expect(table?.rowHeaders).toBe(true);
    expect(table?.rows.map(row => row[0])).toEqual(["Yapı", "Çevre"]);
  }
});
