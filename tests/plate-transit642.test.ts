import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { plateTransit } from "../src/learning/plateTransitModel";
import { sectionFigureDefinition } from "../src/learning/sectionFigures/registry";

const lesson = "duzgun-alan-paralel-levhalar";
const transitTitle = "İlk fiziksel olay hangisi?";
const weightTitle = "Ağırlığı ekleyince net kuvveti çiz";

it("stops at the first boundary for every supported signed acceleration", () => {
  const figure = sectionFigureDefinition(lesson, transitTitle)!;
  for (let acceleration = -10; acceleration <= 10; acceleration++) {
    const magnitude = Math.abs(acceleration);
    const expected = magnitude < 5 ? "exit" : magnitude === 5 ? "corner" : "contact";
    const state = plateTransit(acceleration);
    expect(state.event).toBe(expected);
    expect(state.time).toBeCloseTo(magnitude <= 5 ? 0.2 : Math.sqrt(0.2 / magnitude));
    expect(state.x).toBeCloseTo(4 * state.time);
    expect(state.y).toBeCloseTo(magnitude >= 5 ? Math.sign(acceleration) * 0.1 : acceleration * 0.02);
    const path = figure.draw(acceleration, 0).els.find((element) => element.k === "poly" && element.open);
    const endpoint = path?.k === "poly" ? path.ps.at(-1) : undefined;
    expect(endpoint?.[0]).toBeCloseTo(state.x * 6);
    expect(endpoint?.[1]).toBeCloseTo(state.y * 6);
  }
});

it("retains weight at zero field and draws the electric arrows at positive field", () => {
  const figure = sectionFigureDefinition(lesson, weightTitle)!;
  const zero = figure.draw(0, 0);
  const balance = figure.draw(20000, 0);
  expect(zero.els.filter((element) => element.k === "vec").map((element) => element.tone)).toEqual(["warn", "ink"]);
  expect(zero.readout).toContain("Net kuvvet aşağı yönlü.");
  expect(balance.els.filter((element) => element.k === "vec" && element.tone === "c")).toHaveLength(3);
  expect(balance.readout).toContain("Net kuvvet sıfır. Tanecik duruyorsa durur, hareket ediyorsa hızı değişmez.");
});

it("attaches each drawing to one section in the guide and the study sheet", () => {
  for (const title of [transitTitle, weightTitle]) {
    for (const content of [studyGuide(lesson), studyCheatSheet("detail-378")]) {
      const sections = content?.sections.filter((section) => section.title === title);
      expect(sections).toHaveLength(1);
      expect(sections?.[0].figureTitle).toBe(title);
    }
  }
});
