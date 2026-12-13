import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import CardRulesFigure from "../src/learning/CardRulesFigure";
import { cardRows, checkCards, ruleKeys, signalQuestion } from "../src/learning/cardRules";

it("detects every flipped row for 25 rule pairs and accepts exactly the matching choice", () => {
  const columns = { and: "1000", or: "1110", xor: "0110", implies: "1011", iff: "1001" };
  expect(ruleKeys).toEqual(Object.keys(columns));
  for (const first of ruleKeys) for (const second of ruleKeys) {
    const rows = cardRows(first, second);
    expect(rows.map(r => Number(r.p) + "" + Number(r.q))).toEqual(["11", "10", "01", "00"]);
    expect(rows.map(r => r.before).join("")).toBe(columns[first]);
    expect(rows.map(r => r.after).join("")).toBe(columns[second]);
    const changed = rows.filter((_, i) => columns[first][i] !== columns[second][i]).map(r => r.id);
    const selections = Array.from({ length: 16 }, (_, mask) => rows.filter((_, i) => mask & (1 << i)).map(r => r.id));
    expect(selections.filter(list => checkCards(rows, list).startsWith("Doğru."))).toEqual([changed]);
  }
});

it("identifies omissions and extra guesses separately, even for two columns with three ones", () => {
  const rows = cardRows("or", "implies");
  const note = checkCards(rows, ["A", "B"]);
  expect(note).toContain("Eksik kalan kartlar · D.");
  expect(note).toContain("aynı kalan seçimler · A.");
  expect(checkCards(rows, ["D", "B"])).toContain("denkliği bozar");
  expect(checkCards(cardRows("iff", "iff"), [])).toContain("İki ifade denk.");
});

it("adds only the both-off case in the independent signal question", () => {
  const candidates = { "p ⇒ q": "1011", "p ⇔ q": "1001", "p ⊻ q": "0110" };
  expect(signalQuestion.options.map(o => candidates[o.text] === "1001"))
    .toEqual(signalQuestion.options.map((_, i) => i === signalQuestion.correct));
});

it("renders semantic row headers, conceals the new column and shows both worked tables in print", () => {
  const lesson = renderToStaticMarkup(createElement(CardRulesFigure));
  const sheet = renderToStaticMarkup(createElement(CardRulesFigure, { reference: true }));
  expect(lesson.match(/scope="row"/g)).toHaveLength(4);
  expect(lesson.match(/<td>\?<\/td>/g)).toHaveLength(4);
  expect(lesson).not.toContain("data-changed");
  for (const { why } of signalQuestion.options) expect(lesson).not.toContain(why);
  expect(sheet.match(/<caption>/g)).toHaveLength(2);
  expect(sheet.match(/data-changed="true"/g)).toHaveLength(2);
  expect(sheet).toContain("A · 1 → 0");
  expect(sheet).toContain("C · 1 → 0");
  expect(sheet).not.toMatch(/<button|<input|<td>\?<\/td>/);
});
