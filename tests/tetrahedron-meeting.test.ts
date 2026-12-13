import { windowLotteryTitle } from "../src/learning/windowLottery";
import { expect, it } from "vitest";
import { topicPatternSummary } from "../src/domain/osymPatterns";
import { osymRows } from "../src/learning/osym";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { experimentalProbabilityTitle } from "../src/learning/experimentalProbability";
import { conditionalGridTitle, matchingGridTitle } from "../src/learning/conditionalGrid";
import { scalesTitle } from "../src/learning/keypadAndMeasurements";
import { fromA, fromB, tetraMeeting, tetraMeetingExampleTitle, tetraMeetingTitle } from "../src/learning/tetrahedronMeeting";
import { tetraMeetingFigure } from "../src/learning/sectionFigures/tetrahedronMeetingFigure";

it("enumerates all nine equally likely tetrahedron routes and draws each outcome", () => {
  const outcomes = [
    ["Aynı ayrıt", "Ayrı yollar", "Ayrı yollar"],
    ["Ayrı yollar", "Ortak hedef", "Ayrı yollar"],
    ["Ayrı yollar", "Ayrı yollar", "Ortak hedef"],
  ];
  for (const [step, a] of fromA.entries()) {
    for (const [choice, b] of fromB.entries()) {
      expect(tetraMeeting(a, b)).toBe(outcomes[step][choice]);
      const frame = tetraMeetingFigure.draw(choice + 1, step);
      expect(frame.els.filter(({ k }) => k === "seg")).toHaveLength(6);
      expect(frame.els.filter(({ k }) => k === "vec")).toHaveLength(2);
      expect(frame.readout?.[0]).toBe(`A robotunun hedefi ${a}. B robotunun hedefi ${b}.`);
      expect(frame.readout?.[1]).toMatch(step === choice ? /karşılaşırlar/i : /karşılaşmazlar/i);
    }
  }
});

it("keeps the earlier probability example and binds the new one to the sheet and official page", () => {
  const lesson = "tyt-mat-olasilik-kaynak-036";
  const topic = `topic-${lesson}`;
  expect(studyGuide(lesson)?.sections.slice(-6).map(({ title }) => title))
    .toEqual([experimentalProbabilityTitle, tetraMeetingTitle, scalesTitle, conditionalGridTitle, matchingGridTitle, windowLotteryTitle]);
  expect(studyCheatSheet(topic)?.examples.find(({ title }) => title === tetraMeetingExampleTitle)?.stepFigures)
    .toEqual([tetraMeetingTitle, undefined, undefined]);
  expect(topicPatternSummary(osymRows, topic, "AYT")?.matches).toContainEqual(expect.objectContaining({
    y: 2018, e: "AYT", test: "Matematik", q: 16, a: "A", physicalPage: 29,
  }));
});
