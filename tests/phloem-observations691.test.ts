import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { carbonTracerTitle, girdlingExampleFigures, girdlingExperimentTitle, girdlingStates, traceStates, tracerExampleFigures } from "../src/learning/phloemTeachingExperiments";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("holds the control fixed while the experimental phloem arrow stops at the removed ring", () => {
  const figure = sectionFigures["bitki-madde-tasinmasi"][girdlingExperimentTitle];
  const experimentalArrows = girdlingStates.map((_stage, index) => figure.draw(0, index).els.flatMap(el =>
    el.k === "vec" && el.a[0] > 280 ? [el] : [],
  ));
  expect(experimentalArrows.map(arrows => arrows.map(arrow => arrow.b[1]))).toEqual([
    [-118, -278], [-118, -213], [-118, -213],
  ]);
  expect(experimentalArrows.map(arrows => Boolean(arrows[0].dash))).toEqual([false, false, true]);
});

it("changes the tracer's position and carries both worked examples into the two readers", () => {
  const figure = sectionFigures["bitki-madde-tasinmasi"][carbonTracerTitle];
  const positions = traceStates.flatMap((_stage, index) => figure.draw(0, index).els.flatMap(el =>
    el.k === "text" && el.s === "★" ? [el.p] : [],
  ));
  expect(positions.map(pos => pos[1])).toEqual([-110, -132, -221, -307, -355]);
  const registry = sectionFigures["bitki-madde-tasinmasi"];
  for (const [title, frames] of [[girdlingExperimentTitle, girdlingExampleFigures], [carbonTracerTitle, tracerExampleFigures]] as const) {
    for (const frame of frames) {
      expect(registry[frame.title].steps).toBeUndefined();
      expect(registry[frame.title].draw(0, 0)).toEqual(registry[title].draw(0, frame.step));
    }
  }
  const titles = [girdlingExperimentTitle, carbonTracerTitle];
  for (const reader of [studyGuide("bitki-madde-tasinmasi"), studyCheatSheet("detail-349")]) {
    expect(reader?.sections.filter(section => titles.includes(section.title)).map(section => section.figureTitle)).toEqual(titles);
    expect(reader?.examples.filter(example => ["Halka çıkarılan bitki neden hemen solmadı?", "Kökteki nişastaya hangi karbon ulaştı?"].includes(example.title))).toHaveLength(2);
  }
});
