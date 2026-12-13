import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import RehearsalSetsFigure, { RehearsalBoard } from "../src/learning/RehearsalSetsFigure";
import { movePlayer, openingRoster, players, readRoster, setOperations, type Station } from "../src/learning/rehearsalSets";

it("dört kişinin 256 üyelik düzeninde sonuçları bağımsız A ve B listelerinden bulur", () => {
  for (let code = 0; code < 256; code++) {
    const roster = players.map((_, i) => (Math.floor(code / (4 ** i)) % 4) as Station);
    const a = new Set(players.filter((_, i) => roster[i] % 2 === 1));
    const b = new Set(players.filter((_, i) => roster[i] >= 2));
    const expected = {
      intersection: players.filter(n => a.has(n) && b.has(n)),
      union: players.filter(n => a.has(n) || b.has(n)),
      choirOnly: players.filter(n => a.has(n) && !b.has(n)),
      rhythmOnly: players.filter(n => !a.has(n) && b.has(n)),
      complement: players.filter(n => !a.has(n)),
    };
    for (const { key } of setOperations) {
      const row = readRoster(roster, key);
      expect(row.names).toEqual(expected[key]);
      expect(row.marks).toEqual(players.map(n => expected[key].includes(n)));
      expect(row.notation).toBe(row.names.length > 0 ? "{" + expected[key].join(", ") + "}" : "∅");
    }
  }
});

it("bir kart taşınınca öbür üç kartı korur ve panoda sonuç mührünü doğru karta basar", () => {
  for (let i = 0; i < players.length; i++) for (const zone of [0, 1, 2, 3] as const) {
    const after = movePlayer(openingRoster, i, zone);
    expect(after[i]).toBe(zone);
    expect(after.filter((_, j) => i !== j)).toEqual(openingRoster.filter((_, j) => i !== j));
    for (const { key } of setOperations) {
      const result = readRoster(after, key);
      const svg = renderToStaticMarkup(createElement(RehearsalBoard, { roster: after, operation: key }));
      for (const [j, name] of players.entries()) {
        expect(svg).toContain('data-player="' + name + '" data-zone="' + after[j] + '" data-in-result="' + result.marks[j] + '"');
      }
    }
  }
  expect(openingRoster).toEqual([1,3,2,0]);
});

it("kopya kâğıdında kesişimsiz son durumu çizip birleşimi korur", () => {
  const sheet = renderToStaticMarkup(createElement(RehearsalSetsFigure, { reference: true }));
  expect(sheet).toContain("A ∩ B = ∅ · 0 kişi");
  expect(sheet).toContain('data-player="Can" data-zone="1" data-in-result="false"');
  expect(sheet).toContain("Birleşimde hâlâ Ada, Can ve Ece var.");
  expect(sheet).not.toMatch(/<button|<input|<select/);
});
