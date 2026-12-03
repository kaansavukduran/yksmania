import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { cytokininBudTitle, gibberellinResultsTitle, gibberellinStudyUrl, maizeGibberellinTitle, waterStressHormoneTitle } from "../src/learning/plantHormoneEvidence";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { axillaryBudTitle } from "../src/learning/stemBudEvidence";

it("keeps the measured plant hormone comparisons, control, scale and observation on both reading surfaces", () => {
  const id = "bitki-hormonlari";
  const photos = sectionImageFigures.get(id);
  const maize = photos?.get(maizeGibberellinTitle);
  const file = readFileSync(new URL("../src/assets/maize-gibberellin-study-cc-by.webp", import.meta.url));
  expect(maize?.figure.assetSHA256).toBe(createHash("sha256").update(file).digest("hex"));
  expect(maize?.url).toBe(gibberellinStudyUrl);
  expect(maize?.licence?.label).toBe("CC BY 4.0");
  expect(maize?.figure.alt).toContain("5 cm");
  const bud = photos?.get(cytokininBudTitle);
  expect(bud?.figure.src).toBe(sectionImageFigures.get("ayt-govde-yapisi")?.get(axillaryBudTitle)?.figure.src);
  expect(bud?.licence?.label).toBe("CC BY-SA 3.0");
  expect(sectionFigures[id][waterStressHormoneTitle].alt).toContain("turgor azalır");

  for (const reader of [studyGuide(id), studyCheatSheet("detail-351")]) {
    const sections = reader?.sections ?? [];
    for (const title of [maizeGibberellinTitle, cytokininBudTitle, waterStressHormoneTitle]) {
      expect(sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
    const budSection = sections.find(section => section.title === cytokininBudTitle);
    const budText = budSection && ("paragraphs" in budSection ? budSection.paragraphs : budSection.text);
    expect(budText?.join(" ")).toContain("hormon ölçümü yoktur");
    const table = sections.find(section => section.title === gibberellinResultsTitle)?.table;
    expect(table?.rowHeaders).toBe(true);
    expect(table?.rows[2][2]).toContain("anlamlı derecede daha yüksek");
    expect(table?.rows[3][1]).toBe("Kontrolden daha uzun");
    expect(table?.rows[3][2]).toContain("anlamlı fark gösterilmemiş");
  }
});
