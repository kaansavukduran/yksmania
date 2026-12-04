import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { hormonePathTitle, spermMicrographTitle } from "../src/learning/spermControlObservation";

it("keeps the original 22 μm micrograph scale and distinct hormone feedback paths", () => {
  const id = "erkek-ureme-organlari";
  const photo = sectionImageFigures.get(id)?.get(spermMicrographTitle);
  const bytes = readFileSync(new URL("../src/assets/reproduction-human-sperm-public-domain.webp", import.meta.url));
  expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
  expect(photo?.figure.alt).toContain("22 mikrometre");
  for (const reader of [studyGuide(id), studyCheatSheet("detail-321")]) {
    for (const title of [spermMicrographTitle, "Spermin baş, orta bölüm ve kuyruğu", "GnRH iki ön hipofiz kolunu başlatır", "İki negatif geri bildirimi ayır"]) {
      expect(reader?.sections.filter(section => section.title === title).map(section => section.figureTitle)).toEqual([title]);
    }
    const rows = reader?.sections.find(section => section.title === hormonePathTitle)?.table?.rows;
    expect(rows?.find(row => row[0] === "İnhibin B")).toEqual(["İnhibin B", "Sertoli hücreleri → ön hipofiz", "Özellikle FSH salgısının sınırlandırılması"]);
    expect(rows?.find(row => row[0] === "LH")?.[1]).toContain("Leydig");
  }
});
