import { expect, it } from "vitest";
import { internalSourceResistance, sourceEmf, externalLoad } from "../src/learning/internalSourceResistance";
import { studyGuide } from "../src/learning/guides/index";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";

it("shows emf open circuit and the same load voltage as Ohm's law with the switch closed", () => {
  for (let r = 0; r <= 4; r++) {
    expect(internalSourceResistance(r, false)).toEqual({ current: 0, internalDrop: 0, terminalVoltage: 9 });
    const { current, internalDrop, terminalVoltage } = internalSourceResistance(r, true);
    expect(terminalVoltage).toBeCloseTo(current * externalLoad, 12);
    expect(terminalVoltage + internalDrop).toBeCloseTo(sourceEmf, 12);
  }
  expect(internalSourceResistance(1, true)).toEqual({ current: 1, internalDrop: 1, terminalVoltage: 8 });
});

it("binds a diagram to the existing terminal-voltage step in both readers", () => {
  const title = "İç direnç kaynak gerilimini azaltır";
  const diagram = "İç direnç varken voltmetre ne okur?";
  const lesson = studyGuide("elektrik-akimi")!.examples.find(example => example.title === title)!;
  expect(lesson.steps[2].figureTitle).toBe(diagram);
  expect(lesson.steps[0].figureTitle).toBeUndefined();
  const sheet = studyCheatSheet("detail-123")!.examples!.find(example => example.title === title)!;
  expect(sheet.stepFigures?.[2]).toBe(diagram);
});
