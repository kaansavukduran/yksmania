import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { greenhouseLight, greenhouseLightTable, greenhouseLightTitle, lightingCases } from "../src/learning/greenhouseLight";

it("adds supplemental light to only the daylight that passes through", () => {
  expect(lightingCases.map(({ transmission, lamp }) => greenhouseLight(8, transmission, lamp))).toEqual([
    { transmitted: 8, lamp: 0, received: 8 },
    { transmitted: 4, lamp: 0, received: 4 },
    { transmitted: 4, lamp: 2, received: 6 },
  ]);
  expect(greenhouseLight(0, 0.5, 2).received).toBe(2);
  expect(greenhouseLight(10, 0.5, 0).received).toBe(5);
  expect(greenhouseLightTable.rows.map(([factor]) => factor)).toEqual([
    "Gün uzunluğu ve güneşlenme",
    "Güneş ışığının açısı ve bulutluluk",
    "Yapı gölgesi ve bitki sıklığı",
    "Örtü malzemesi ve kirlilik",
    "Ek aydınlatma",
  ]);
  expect(studyCheatSheet("detail-336")?.examples.some(example => example.stepFigures?.includes(greenhouseLightTitle))).toBe(true);
});
