import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { focusKeys, inspectGarden, originalDiary, stationery } from "../src/learning/gardenScope";
import { GardenStage } from "../src/learning/GardenStage";
import GardenScopeFigure from "../src/learning/GardenScopeFigure";

describe("Sadece sözcüğünün kapsamı", () => {
  for (const eceTulips of [true, false]) for (const canRoses of [true, false]) {
    for (const focus of focusKeys) {
      it([focus, eceTulips, canRoses].join(" · "), () => {
        const record = inspectGarden({ eceTulips, canRoses }, focus);
        const contradiction = (focus === "people" && canRoses) || (focus === "flowers" && eceTulips);
        expect(record.matches).toBe(!contradiction);
        expect(record.count).toBe(contradiction ? 2 : 1);
        expect(record.cells.map(c => c.watered)).toEqual([true, eceTulips, canRoses, true]);
        expect(record.cells.map(c => c.relevant)).toEqual([true, focus === "flowers", focus === "people", false]);
        expect(Boolean(record.note)).toBe(eceTulips === canRoses);
        const svg = renderToStaticMarkup(createElement(GardenStage, { record }));
        expect(svg).toContain('aria-label="' + record.description + '"');
        expect(svg.match(/data-water="true"/g)).toHaveLength(2 + Number(eceTulips) + Number(canRoses));
        expect(svg.match(/data-checked="true"/g)).toHaveLength(focus === "plain" ? 1 : 2);
        expect(svg).not.toMatch(/NaN|Infinity|undefined/);
      });
    }
  }
  it("ilk günün kayıtları değişmeden anlam düzelir", () => {
    const a = inspectGarden(originalDiary, "flowers");
    const b = inspectGarden(originalDiary, "people");
    expect(a.sentence).toBe("Ece sadece gülleri suladı.");
    expect(b.sentence).toBe("Gülleri sadece Ece suladı.");
    expect([a.matches, b.matches]).toEqual([false, true]);
    expect(a.cells.map(c => c.watered)).toEqual(b.cells.map(c => c.watered));
    const sheet = renderToStaticMarkup(createElement(GardenScopeFigure, { reference: true }));
    expect(sheet).toContain(a.sentence);
    expect(sheet).toContain(b.sentence);
    expect(sheet.match(/<svg/g)).toHaveLength(2);
    expect(sheet).not.toContain("<button");
  });
  it("yeni denemede tek doğru yargının gerekçesi seçimden önce görünmez", () => {
    expect(stationery.filter(s => s.correct).map(s => s.text)).toEqual(["Sadece Kerem kalem aldı."]);
    const html = renderToStaticMarkup(createElement(GardenScopeFigure, {}));
    for (const item of stationery) {
      expect(html).toContain(item.text);
      expect(html).not.toContain(item.reason);
    }
  });
});
