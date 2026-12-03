import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { grapeLeafTitle, leafAttachmentTitle, locustLeafTitle, maizeLeafTitle, maizeSheathTitle } from "../src/learning/leafOuterEvidence";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

const lesson = "ayt-yaprak-yapisi";

it("shows all observed leaf structures and both attachment modes in the two readers", () => {
  const readers = [studyGuide(lesson), studyCheatSheet("detail-348")];
  for (const [title, filename, licence] of [
    [grapeLeafTitle, "grape-leaf-veins-cc-by-sa.webp", "CC BY-SA 3.0"],
    [locustLeafTitle, "black-locust-compound-leaf-cc-by-sa.webp", "CC BY-SA 3.0"],
    [maizeLeafTitle, "maize-leaf-parallel-veins-cc-by.webp", "CC BY 2.0"],
    [maizeSheathTitle, "maize-leaf-sheath-cc-by-sa.webp", "CC BY-SA 3.0"],
  ]) {
    const photo = sectionImageFigures.get(lesson)?.get(title);
    const image = readFileSync(new URL(`../src/assets/${filename}`, import.meta.url));
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(image).digest("hex"));
    expect(photo?.licence?.label).toBe(licence);
    for (const reader of readers) {
      expect(reader?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
  for (const reader of readers) {
    expect(reader?.sections.find(section => section.title === leafAttachmentTitle)?.figureTitle).toBe(leafAttachmentTitle);
  }
  const attachment = sectionFigures[lesson][leafAttachmentTitle];
  expect(attachment.steps).toEqual(["Yaprak sapıyla bağlantı", "Yaprak kınıyla bağlantı"]);
  expect(attachment.draw(0, 0).readout?.[0]).toContain("Dar sapı");
  expect(attachment.draw(0, 1).readout?.[0]).toContain("gövdeyi sarar");
});
