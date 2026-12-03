import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { pearSclereidTitle, sunflowerFiberTitle } from "../src/learning/supportCellEvidence";

it("keeps the two observed sclerenchyma structures in both readings", () => {
  for (const surface of [studyGuide("ayt-temel-doku"), studyCheatSheet("detail-343")]) {
    for (const title of [pearSclereidTitle, sunflowerFiberTitle, "Lif ile taş hücresini ayır"]) {
      expect(surface?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
    const table = surface?.sections.find(section => section.title === "Üç dokuyu karşılaştırma ölçütü")?.table;
    expect(table?.headers).toEqual(["Ölçüt", "Parankima", "Kollenkima", "Sklerenkima"]);
    expect(table?.rows.find(row => row[0] === "Çeper")).toEqual([
      "Çeper", "Genellikle ince birincil çeper", "Yer yer kalın birincil çeper. Selüloz ve pektin içerir", "Ligninle güçlenen kalın ikincil çeper",
    ]);
  }

  for (const [title, file] of [
    [pearSclereidTitle, "pear-sclereids-cc0.webp"],
    [sunflowerFiberTitle, "sunflower-fiber-cap-cc0.webp"],
  ]) {
    const photo = sectionImageFigures.get("ayt-temel-doku")?.get(title);
    const bytes = readFileSync(new URL(`../src/assets/${file}`, import.meta.url));
    expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(photo?.licence?.label).toBe("CC0 1.0");
  }
});
