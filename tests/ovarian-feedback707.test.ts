import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { lutealSupportTitle, ovarianFeedbackStages, ovarianFeedbackTitle } from "../src/learning/ovarianFeedback";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("draws a feedback sign at each target and restricts inhibin to anterior pituitary", () => {
  const figure = sectionFigures["ureme-menstrual-dongu"][ovarianFeedbackTitle];
  expect(ovarianFeedbackStages.map(stage => stage.sign)).toEqual(["−", "+", "−", "−"]);
  for (const [index, stage] of ovarianFeedbackStages.entries()) {
    const frame = figure.draw(0, index);
    const signs = frame.els.flatMap(element => element.k === "text" && ["+", "−"].includes(element.s) ? [element.s] : []);
    expect(signs).toEqual(stage.targets.map(() => stage.sign));
    const feedback = frame.els.flatMap(element => element.k === "vec" && element.a[0] === 463 ? [element.a[1]] : []);
    expect(feedback).toEqual(stage.targets.length === 2 ? [-39, -145] : [-145]);
    expect(frame.readout).toEqual([stage.outcome, stage.detail]);
  }
  expect(ovarianFeedbackStages[3].targets).toEqual(["Ön hipofiz"]);
});

it("connects the shared feedback diagram and two support paths to both readers", () => {
  for (const reader of [studyGuide("ureme-menstrual-dongu"), studyCheatSheet("detail-324")]) {
    expect(reader?.sections.filter(section => section.figureTitle === ovarianFeedbackTitle)).toHaveLength(1);
    const support = reader?.sections.find(section => section.title === lutealSupportTitle)?.table;
    expect(support?.rows.map(row => row[0])).toEqual(["Yerleşme sonrası hCG desteği", "Gebelik desteği yok"]);
    expect(support?.rows[0][1]).toContain("Trofoblast");
    expect(support?.rows[1][2]).toContain("yeni döngünün birinci günü");
  }
});
