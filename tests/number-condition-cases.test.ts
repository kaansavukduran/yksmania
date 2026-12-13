import { factorTilesTitle } from "../src/learning/factorTiles";
import { expect, it } from "vitest";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { divisionChoiceCases, divisionChoiceExampleTitle, divisionChoiceTitle, primePairCases, primePairExampleTitle, primePairTitle } from "../src/learning/numberConditionCases";
import { studyGuide } from "../src/learning/guides";
import { numberDepth202Supplements } from "../src/learning/numberDepth202";
import { osymRows } from "../src/learning/osym";

it("finds the unique agreeing prime pair and rejects a candidate that belongs to another row", () => {
  expect(primePairCases).toHaveLength(5);
  expect(primePairCases.filter(({ agrees }) => agrees)).toEqual([
    { x: 5, y: 7, fromFirst: 13, fromSecond: 13, agrees: true },
  ]);
  expect(divisionChoiceCases.map(({ candidate, works }) => [candidate, works])).toEqual([
    [28, true], [70, false], [20, true], [null, false],
  ]);
  const actual = Array.from({ length: 140 }, (_, i) => i + 1)
    .filter((n) => ((n % 2 ? 0 : n / 2) + (n % 5 ? 0 : n / 5)) === 14);
  expect(actual).toEqual([20, 28]);
});

it("maps the two exact official questions to their shared skills and opens both independent examples", () => {
  const cases = [
    { topic: "detail-197", q: 2, a: "B", title: primePairExampleTitle, figure: primePairTitle },
    { topic: "detail-200", q: 3, a: "C", title: divisionChoiceExampleTitle, figure: divisionChoiceTitle },
  ];
  for (const { topic, q, a, title, figure } of cases) {
    expect(topicPatternSummary(osymRows, topic, "AYT")?.matches).toContainEqual(expect.objectContaining({
      y: 2018, e: "AYT", test: "Matematik", q, a, physicalPage: 25,
    }));
    expect(studyCheatSheet(topic)?.examples.find((example) => example.title === title)?.stepFigures)
      .toEqual([figure, undefined, undefined]);
  }
});

it("retains the previous prime lesson supplement and solved examples in both readers", () => {
  const [prior] = numberDepth202Supplements["asal-sayilar"];
  const guide = studyGuide("asal-sayilar")!;
  const sheet = studyCheatSheet("detail-197")!;
  expect(guide.sections.slice(-3).map(({ title }) => title)).toEqual([prior.title, primePairTitle, factorTilesTitle]);
  expect(sheet.sections.slice(-3).map(({ title }) => title)).toEqual([prior.title, primePairTitle, factorTilesTitle]);
  expect(guide.examples.slice(-3).map(({ title }) => title))
    .toEqual([...prior.examples.map(({ title }) => title), primePairExampleTitle]);
  expect(sheet.examples.slice(-3).map(({ title }) => title))
    .toEqual([...prior.examples.map(({ title }) => title), primePairExampleTitle]);
});
