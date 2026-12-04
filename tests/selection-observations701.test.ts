import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { brassicaForms, brassicaSelectionTitle, herdingDogTitle, insectSelectionRounds, insectSelectionTitle, kohlrabiStemTitle, pointingDogTitle, thoroughbredRaceTitle } from "../src/learning/selectionObservations";

const id = "canlilar-ve-cevre";

it("derives the resistant share from the same live individuals drawn across all stages", () => {
  const figure = sectionFigures[id][insectSelectionTitle];
  const expectedShares = ["Dirençli payı 2/10 = %20", "Dirençli payı 2/4 = %50", "Dirençli payı 4/8 = %50"];
  for (const [stage, round] of insectSelectionRounds.entries()) {
    const { els } = figure.draw(0, stage);
    expect(els.filter(el => el.k === "poly" && el.tone === "b")).toHaveLength(round.resistant);
    expect(els.filter(el => el.k === "circle" && el.tone === "warn")).toHaveLength(round.susceptible);
    expect(els.filter(el => el.k === "circle" && el.dash)).toHaveLength(round.missing);
    expect(els.flatMap(el => el.k === "text" && el.s.trim() ? [el.s] : [])).toEqual([expectedShares[stage]]);
  }
});

it("draws and labels the structures picked in all six Brassica forms", () => {
  const figure = sectionFigures[id][brassicaSelectionTitle];
  expect(figure.steps).toEqual(brassicaForms.map(form => form.name));
  expect(new Set(brassicaForms.map((_form, i) => JSON.stringify(figure.draw(0, i).els))).size).toBe(6);
  expect(figure.draw(0, 1).els.some(el => el.k === "text" && el.s === "Kalın gövde")).toBe(true);
  for (const reader of [studyGuide(id), studyCheatSheet("detail-357")]) {
    const table = reader?.sections.find(section => section.title === brassicaSelectionTitle)?.table;
    expect(table?.rows.map(row => row.slice(0, 2))).toEqual(brassicaForms.map(form => [form.name, form.organ]));
  }
});

it("pairs licensed crop and animal observations with normal reader sections", () => {
  const photos = [
    [kohlrabiStemTitle, "selection-kohlrabi-stem-cc-by-sa.webp", "CC BY-SA 3.0"],
    [herdingDogTitle, "selection-herding-dog-cc-by.webp", "CC BY 2.0"],
    [pointingDogTitle, "selection-pointing-dog-cc-by-sa.webp", "CC BY-SA 4.0"],
    [thoroughbredRaceTitle, "selection-race-horses-cc-by.webp", "CC BY 2.0"],
  ];
  for (const [title, file, licence] of photos) {
    const photo = sectionImageFigures.get(id)?.get(title);
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(photo?.licence?.label).toBe(licence);
  }
  for (const reader of [studyGuide(id), studyCheatSheet("detail-357")]) {
    for (const [title] of photos) {
      expect(reader?.sections.filter(section => section.title === title).map(section => section.figureTitle)).toEqual([title]);
    }
  }
});
