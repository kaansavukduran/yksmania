import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import LivingPairsFigure from "../src/learning/LivingPairsFigure";
import { livingPairsSupplement, livingTraits, pairEvidence, turtleQuestion } from "../src/learning/livingPairs";

it("distinguishes trigger, growth of the same individual and parenthood in all nine matches", () => {
  const [response, growth, offspring] = livingTraits;
  expect(response.snail).toContain("çekildi");
  expect(growth.snail).toContain("irileşti");
  expect(offspring.plant).toContain("tohumdan");
  expect(offspring.snail).toContain("yumurtadan");
  for (const plant of livingTraits) {
    for (const snail of livingTraits) {
      const result = pairEvidence(plant, snail);
      expect(result.correct).toBe(plant.id === snail.id);
      if (result.correct) expect(result.feedback).toContain(plant.sign);
      else {
        expect(result.feedback).toContain(snail.difference);
        expect(result.feedback).toContain(plant.clue);
      }
    }
  }
  expect(pairEvidence(response, growth).feedback).toContain("bir uyarının");
  expect(pairEvidence(offspring, growth).feedback).toContain("yeni bir birey");
});

it("keeps the transfer answer and matching evidence out of the initial scene", () => {
  const html = renderToStaticMarkup(createElement(LivingPairsFigure));
  expect(html).toContain('data-mode="lesson"');
  expect(html).toContain('data-folded="true"');
  expect(html).not.toContain('data-withdrawn="true"');
  for (const row of livingTraits) expect(html).not.toContain(row.sign);
  for (const choice of turtleQuestion.choices) expect(html).not.toContain(choice.why);
  expect(turtleQuestion.choices.filter(c => c.correct).map(c => c.label)).toEqual(["Üreme türün devamını sağlar."]);
});

it("keeps both illustrated responses on a control-free sheet alongside the tree example", () => {
  const html = renderToStaticMarkup(createElement(LivingPairsFigure, { reference: true }));
  expect(html.match(/role="img"/g)).toHaveLength(2);
  expect(html).toContain('data-withdrawn="true"');
  expect(html).toContain('data-folded="true"');
  expect(html).toContain(livingTraits[0].sign);
  expect(html).not.toMatch(/<button|<input|<fieldset|kaplumbağa/);
  expect(livingPairsSupplement.examples[0].answer).toContain("fidan");
});
