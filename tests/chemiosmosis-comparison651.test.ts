import { expect, it } from "vitest";
import { chemiosmosisComparisonTitle } from "../src/learning/chemiosmosisComparisonEvidence";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { chemi } from "../src/learning/sectionFigures/biologyFigures061Photo";
import { mitoSynthase, photoSynthase } from "../src/learning/sectionFigures/biologyFigures059Molecular";

it("reuses the organelle diagrams and records their compartment names in the comparison", () => {
  expect(chemi.draw(0, 0)).toEqual(mitoSynthase.draw(0, 0));
  expect(chemi.draw(0, 1)).toEqual(photoSynthase.draw(0, 0));
  for (const content of [studyGuide("ayt-fotosentez-solunum"), studyCheatSheet("detail-341")]) {
    const section = content?.sections.find(({ title }) => title === chemiosmosisComparisonTitle);
    expect(section?.figureTitle).toBe(chemiosmosisComparisonTitle);
    expect(section?.table?.layout).toBe("table");
    expect(section?.table?.rows.slice(1)).toEqual([
      ["Protonların biriktiği bölme", "Zarlar arası boşluk", "Tilakoit lümeni"],
      ["Protonların döndüğü bölme", "Matriks", "Stroma"],
      ["ATP’nin üretildiği taraf", "Matriks", "Stroma"],
    ]);
  }
});
