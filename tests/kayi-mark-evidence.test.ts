import { expect, test } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { kayiArrowSource, kayiMarkExample, kayiMarkFigure, kayiMarkTitle } from "../src/learning/kayiMarkEvidence";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

test("separates the location, shape and use of the Kayı mark in both readers", () => {
  expect(kayiMarkFigure.source?.url).toBe(kayiArrowSource);
  expect(kayiMarkFigure.steps).toEqual(["Ok ucundaki yer", "Damgayı büyüt", "Mangırdaki kullanım"]);
  const [arrow, shape, coin] = kayiMarkFigure.steps!.map((_, step) => kayiMarkFigure.draw(0, step));
  expect(arrow.readout?.join(" ")).toContain("II. Murad");
  expect(shape.readout?.join(" ")).toContain("uçları yukarı");
  expect(coin.readout?.join(" ")).toContain("kimi mangırlarında");
  expect(new Set([arrow, shape, coin].map(({ els }) => JSON.stringify(els))).size).toBe(3);
  expect(sectionFigures["osmanli-kurulus-siyaseti"]?.[kayiMarkTitle]).toBe(kayiMarkFigure);
  for (const reader of [studyGuide("osmanli-kurulus-siyaseti")!, studyCheatSheet("detail-233")!]) {
    expect(reader.sections.find(({ title }) => title === kayiMarkTitle)?.figureTitle).toBe(kayiMarkTitle);
    const worked = reader.examples.find(({ title }) => title === kayiMarkExample.title);
    expect(worked?.answer).toContain("Soy geçmişi için ek kanıt gerekir");
  }
});
