import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { phloemPressureStages, pressureFlowTitle } from "../src/learning/phloemPressureStages";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("loads into the floem, transports toward the sink and distinguishes water return", () => {
  const figure = sectionFigures["ayt-iletim-doku"][pressureFlowTitle];
  const arrows = phloemPressureStages.map((_stage, index) => figure.draw(0, index).els.flatMap(el =>
    el.k === "vec" ? [[Math.sign(el.b[0] - el.a[0]), Math.sign(el.b[1] - el.a[1])]] : [],
  ));
  expect(arrows).toEqual([
    [[0, 1], [-1, 0], [-1, 0]],
    [[0, 1], [1, 0]],
    [[0, 1], [0, -1]],
    [[0, 1], [1, 0], [1, 0]],
    [[0, 1], [-1, 0]],
  ]);
  expect(figure.draw(0, 2).readout?.[0]).toMatch(/basınç farkı/);
  expect(figure.draw(0, 4).readout?.[0]).toMatch(/Şemada su ksileme dönüyor/);
});

it("keeps one pressure-flow figure in each related lesson and sheet", () => {
  expect(sectionFigures["ayt-iletim-doku"][pressureFlowTitle]).toBe(sectionFigures["bitki-madde-tasinmasi"][pressureFlowTitle]);
  for (const reader of [studyGuide("ayt-iletim-doku"), studyGuide("bitki-madde-tasinmasi"), studyCheatSheet("detail-344"), studyCheatSheet("detail-349")]) {
    const matching = reader?.sections.filter(section => section.title === pressureFlowTitle);
    expect(matching).toHaveLength(1);
    expect(matching?.[0].figureTitle).toBe(pressureFlowTitle);
  }
});
