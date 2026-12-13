import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { labelMatch, labels, signOrder } from "../src/learning/labelMatch";
import LabelMatchFigure from "../src/learning/LabelMatchFigure";
import { workplaceImages } from "../src/learning/sectionFigures/workplacePictogramFigure";

it("binds all nine OSHA symbols to their own label, description and precaution without early credit", () => {
  expect(signOrder.slice().sort()).toEqual(["GHS01", "GHS02", "GHS03", "GHS04", "GHS05", "GHS06", "GHS07", "GHS08", "GHS09"]);
  const clues = ["Patlama", "Alevlenir", "oksitleyici", "Basınçlı gaz", "Metalleri", "Yutulması", "Cildi", "Solunması", "Sudaki"];
  const actions = ["Darbeye", "kıvılcım", "Yanıcı", "Güneş", "kap", "yiyecek", "eldiven", "solumak", "çevre"];
  for (const [index, id] of signOrder.entries()) {
    const m = labelMatch({ index });
    const slot = Number(id.slice(-1)) - 1;
    expect(m.sign.code).toBe(id);
    expect(workplaceImages[id]).toContain(id.toLowerCase() + "-osha.webp");
    expect(m.label.risk).toContain(clues[slot]);
    expect(m.label.caution.toLocaleLowerCase("tr-TR")).toContain(actions[slot].toLocaleLowerCase("tr-TR"));
    expect(m.message).not.toContain(m.label.risk);
    expect(new Set(m.options).size).toBe(2);
    expect(new Set(m.precautions).size).toBe(2);
    expect(m.precautions).toContain(id);
    expect(m.options).toContain(id);
    for (const risk of m.options) for (const caution of m.precautions) {
      const result = labelMatch({ index, risk, caution });
      expect(result.recognized).toBe(risk === id);
      expect(result.solved).toBe(risk === id && caution === id);
      if (result.solved) expect(result.message).toContain(m.label.caution);
    }
  }
  expect(() => labelMatch({ index: 9 })).toThrow(RangeError);
});

it("keeps the two flame shapes distinct in the printed key and waits for a risk before showing precautions", () => {
  const paper = renderToStaticMarkup(createElement(LabelMatchFigure, { reference: true }));
  expect(paper).not.toMatch(/<input|<button/);
  expect(paper.match(/<svg/g)).toHaveLength(2);
  expect(paper).toContain(labels.GHS02.caution);
  expect(paper).toContain(labels.GHS03.caution);
  const exercise = renderToStaticMarkup(createElement(LabelMatchFigure, {}));
  expect(exercise).not.toContain(labels.GHS02.caution);
  expect(exercise).not.toContain(labels.GHS02.clue);
  expect(exercise).toContain("yatay çizgi üzerinde tek alev");
});
