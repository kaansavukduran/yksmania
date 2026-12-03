import { expect, it } from "vitest";
import { studyGuide } from "../src/learning/guides";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { respirationInputsTitle, respirationPeasTitle } from "../src/learning/respirationPathEvidence";
import { respirationGasChange, respirationInputsFigure, respirationPeasFigure } from "../src/learning/sectionFigures/respirationPathEvidenceFigures";

it("shows each fuel entry and separates the products of carbon and electron transfer", () => {
  const stepLabels = [`Glikoz|Glikoliz|Piruvat|Asetil-CoA`, `Gliserol|Trioz fosfat|Yağ asitleri|Asetil-CoA`, `Amino asit|Piruvat|Amino asit|Asetil-CoA|Amino asit|Krebs ara ürünü`, `Karbon iskeleti|CO₂|Taşıyıcı e⁻|Su oluşumu|Proton farkı|ATP sentezi`];
  for (const [step, labels] of stepLabels.entries()) {
    const elements = respirationInputsFigure.draw(0, step).els;
    expect(elements.filter(({ k }) => k === "vec")).toHaveLength(labels.split("|").length / 2);
    expect(elements.filter((element) => element.k === "text").map((element) => element.s.trim()).filter(Boolean).slice(2))
      .toEqual(labels.split("|"));
  }
});

it("moves the model indicator only when gas volume falls", () => {
  expect([0, 1, 2].map(respirationGasChange)).toEqual([
    { oxygenUsed: 6, carbonDioxideInGas: 0, change: -6 },
    { oxygenUsed: 6, carbonDioxideInGas: 6, change: 0 },
    { oxygenUsed: 0, carbonDioxideInGas: 0, change: 0 },
  ]);
  const frames = [0, 1, 2].map((step) => respirationPeasFigure.draw(0, step).els);
  expect(frames.map((elements) => elements.filter(({ k }) => k === "vec").length)).toEqual([1, 0, 0]);
  const indicator = frames.map((elements) => elements.find((element) => element.k === "ball" && element.tone === "warn"));
  const positions = indicator.map((element) => element?.k === "ball" ? element.c[0] : NaN);
  expect(positions[0]).toBeLessThan(positions[1]);
  expect(positions[2]).toBe(positions[1]);
});

it("links both diagrams from the existing theory and independent sheet", () => {
  for (const content of [studyGuide("solunum-oksijenli-bilanco"), studyCheatSheet("detail-338")]) {
    for (const title of [respirationInputsTitle, respirationPeasTitle]) {
      expect(content?.sections.filter((section) => section.title === title)).toHaveLength(1);
      expect(content?.sections.find((section) => section.title === title)?.figureTitle).toBe(title);
    }
  }
});
