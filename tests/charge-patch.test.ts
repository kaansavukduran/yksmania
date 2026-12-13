import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { chargePatch, samples, trials } from "../src/learning/chargePatch";
import ChargePatchFigure, { ChargeSketch } from "../src/learning/ChargePatchFigure";

it("her yüklemede aynı toplam, plastikte yalnız seçilen tarafta ve metalde eşit aralıkla", () => {
  for (const sample of samples) {
    expect(chargePatch(sample, "Nötr küre").marks).toHaveLength(0);
    for (const trial of trials.slice(1)) {
      const row = chargePatch(sample, trial);
      expect(row.left+row.right).toBe(6);
      expect(row.left).toBe(sample === "İletken metal" ? 3 : trial === "Soldan yükle" ? 6 : 0);
      row.marks.forEach(({x,y},i) => {
        expect(Math.hypot(x,y)).toBeCloseTo(96,10);
        const next = row.marks[(i+1)%row.marks.length];
        const distance = Math.hypot(x-next.x, y-next.y);
        expect(distance).toBeGreaterThan(24);
        if (row.metal) expect(distance).toBeCloseTo(96,10);
      });
    }
  }
  expect(chargePatch(samples[0], trials[1]).marks).toEqual(chargePatch(samples[0], trials[2]).marks);
});

it("altı seçimin şeklindeki işaretler ve açıklama birlikte değişir", () => {
  for (const sample of samples) for (const trial of trials) {
    const row = chargePatch(sample, trial);
    const html = renderToStaticMarkup(createElement(ChargeSketch, {sample,trial}));
    expect(html.match(/data-side="left"/g) ?? []).toHaveLength(row.left);
    expect(html.match(/data-side="right"/g) ?? []).toHaveLength(row.right);
    expect(html).toContain(row.result);
    expect(html.includes("data-entry=")).toBe(trial !== "Nötr küre");
    expect(html).not.toMatch(/NaN|Infinity/);
  }
});

it("kağıtta soldan yüklenen iki malzemeyi kalıcı durum kaydı olmadan karşılaştırır", () => {
  const html = renderToStaticMarkup(createElement(ChargePatchFigure, { reference:true }));
  expect(html.match(/data-side=/g)).toHaveLength(12);
  expect(html).toContain("Sol yarı 6 · Sağ yarı 0");
  expect(html).toContain("Sol yarı 3 · Sağ yarı 3");
  expect(html).not.toMatch(/<input|<button/);
});
