import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { timurManuscriptExample, timurManuscriptImage, timurManuscriptTitle, timurMuseumRecord } from "../src/learning/timurManuscriptEvidence";

test("pins the public museum image and preserves the three dates in both readers", () => {
  const image = readFileSync(new URL("../public/assets/history/met-timur-before-battle_1436_840.jpg", import.meta.url));
  expect(createHash("sha256").update(image).digest("hex")).toBe(timurManuscriptImage.assetSHA256);
  const registered = sectionImageFigures.get("osmanli-kurulus-siyaseti")?.get(timurManuscriptTitle);
  expect(registered?.figure).toBe(timurManuscriptImage);
  expect(registered?.url).toBe(timurMuseumRecord);
  expect(registered?.licence?.label).toBe("Kamu malı");
  for (const reader of [studyGuide("osmanli-kurulus-siyaseti")!, studyCheatSheet("detail-233")!]) {
    const section = reader.sections.find(({ title }) => title === timurManuscriptTitle);
    expect(section?.figureTitle).toBe(timurManuscriptTitle);
    expect(section?.table?.rows.map(([name, detail]) => [name, detail.match(/1[0-9]{3}/)?.[0]])).toEqual([
      ["Ankara Savaşı", "1402"], ["Resmin konusu", "1403"], ["Yazma yaprağı", "1436"],
    ]);
    expect(reader.examples.some(({ title }) => title === timurManuscriptExample.title)).toBe(true);
  }
});
