import { expect, it } from "vitest";
import { academyTytBiomolecules } from "../src/learning/academyTytBiomolecules";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { enzymeTemperatureTitle } from "../src/learning/enzymeTemperature333";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

it("teaches measured enzyme temperatures without changing the independent story question", () => {
  const episode = academyTytBiomolecules.find(({ id }) => id === "enzim-firininin-sicaklik-grafigi");
  expect(episode?.activity).toMatchObject({ figureTitle: enzymeTemperatureTitle });
  expect(episode?.example?.question).toBe("20, 30 ve 40 °C’de hızlar sırasıyla 4, 7 ve 5 birim. Ölçümler arasında en yüksek hız hangisinde?");
  expect(episode?.challenge.answers).toContainEqual(expect.objectContaining({ label: "40 °C", correct: true }));
  const model = sectionFigures.enzimler[enzymeTemperatureTitle];
  expect(model.steps).toEqual(["20 °C", "30 °C", "40 °C"]);
  expect(model.alt).not.toContain("50 °C");
  const sampleTable = studyGuide("enzimler")?.sections.find(({ title }) => title === enzymeTemperatureTitle)?.table;
  expect(sampleTable?.rows).toEqual([["20", "4"], ["30", "7"], ["40", "5"]]);
  const sheet = studyCheatSheet("detail-8");
  expect(sheet?.sections.find(({ title }) => title === enzymeTemperatureTitle)?.table).toEqual(sampleTable);
  expect(sheet?.examples.find(({ title }) => title === "Üç ölçümü aynı koşulda karşılaştır")?.stepFigures?.[0]).toBe(enzymeTemperatureTitle);
  for (const [index, [temperature, rate]] of sampleTable!.rows.entries()) {
    const frame = model.draw(0, index);
    expect(frame.readout?.[0]).toBe(`${temperature} °C’de göreli hız ${rate} birim.`);
    const dots = frame.els.filter((el) => el.k === "ball");
    expect(dots).toHaveLength(3);
    expect(dots[index]).toMatchObject({ tone: "a", c: [(Number(temperature) - 10) / 6, Number(rate) / 2] });
  }
});
