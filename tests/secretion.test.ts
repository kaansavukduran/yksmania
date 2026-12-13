import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import SecretionFigure from "../src/learning/SecretionFigure";
import {
  secretionAt,
  secretionSteps,
  secretionTitle,
} from "../src/learning/secretion";
import { workshopTitles } from "../src/learning/player/workshops";
import { cellSectionTitle } from "../src/learning/cellSection";

it("Salgı yolu iki atölyeden biri, DNA kesiti korunuyor", () => {
  expect(workshopTitles["hucre-organelleri"]).toEqual([
    cellSectionTitle,
    secretionTitle,
  ]);
  expect(secretionSteps).toEqual([
    "Granüllü ER",
    "Taşıma keseciği",
    "Golgi aygıtı",
    "Salgı keseciği",
    "Hücre dışı",
  ]);
});
it("Son kaynaşmayı engellemek ilk dört adımı değiştirmez", () => {
  for (let i = 0; i < 4; i++) {
    expect(secretionAt(i, true)).toEqual(secretionAt(i, false));
    expect(secretionAt(i, true).y).toBeLessThan(224);
  }
  const released = secretionAt(4, false),
    held = secretionAt(4, true);
  expect(released.y).toBeGreaterThan(224);
  expect(released.released).toBe(true);
  expect(held).toMatchObject({
    name: "Salgı keseciği",
    held: true,
    released: false,
    x: secretionAt(3, true).x,
    y: secretionAt(3, true).y,
  });
});
it("Kağıt bütün yolu ve kaynaşmanın sonucunu kontrol gerektirmeden gösterir", () => {
  const html = renderToStaticMarkup(
    createElement(SecretionFigure, { reference: true }),
  );
  expect(html).not.toMatch(/<button|<input/);
  expect(html).toContain(secretionSteps.join(" → "));
  expect(html).toContain("kapalı kesecikte");
});
