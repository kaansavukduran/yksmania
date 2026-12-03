import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { appleStemTitle, daisyStemTitle, potatoStemTitle, stemNodeTitle, wheatStemTitle } from "../src/learning/stemHabitEvidence";

const lesson = "ayt-govde-yapisi";

it("keeps each stem observation independently licensed and present in both readings", () => {
  const readers = [studyGuide(lesson), studyCheatSheet("detail-347")];
  for (const [title, filename, licence] of [
    [wheatStemTitle, "wheat-stem-cc-by-sa.webp", "CC BY-SA 2.0"],
    [daisyStemTitle, "daisy-stem-cc-by-sa.webp", "CC BY-SA 3.0"],
    [appleStemTitle, "apple-branch-cc-by-sa.webp", "CC BY-SA 4.0"],
    [potatoStemTitle, "potato-stolon-cc-by-sa.webp", "CC BY-SA 4.0"],
  ]) {
    const image = readFileSync(new URL(`../src/assets/${filename}`, import.meta.url));
    const photo = sectionImageFigures.get(lesson)?.get(title);
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(image).digest("hex"));
    expect(photo?.licence?.label).toBe(licence);
    for (const reader of readers) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
  for (const reader of readers) {
    expect(reader?.sections.find(section => section.title === stemNodeTitle)?.figureTitle).toBe(stemNodeTitle);
  }
});
