import { expect, it } from "vitest";
import { autosomalPedigreeExampleTitle, autosomalPedigreeTitle, childrenOfAffected } from "../src/learning/autosomalPedigree";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { osymRows } from "../src/learning/osym";

it("passes the recessive allele to every child while the partner changes expression", () => {
  expect(childrenOfAffected("AA")).toEqual(["Aa", "Aa"]);
  expect(childrenOfAffected("Aa")).toEqual(["Aa", "aa"]);
  expect(studyCheatSheet("detail-30")?.examples.find(({ title }) => title === autosomalPedigreeExampleTitle)?.stepFigures)
    .toContain(autosomalPedigreeTitle);
  expect(osymRows.find(({ y, e, test, q }) => y === 2025 && e === "TYT" && test === "Fen Bilimleri" && q === 19))
    .toMatchObject({ physicalPage: 41, a: "C", topic: "detail-30" });
});
