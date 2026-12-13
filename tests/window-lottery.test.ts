import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { checkWindow, panes, windowEvents, windowReading } from "../src/learning/windowLottery";
import WindowLotteryFigure from "../src/learning/WindowLotteryFigure";

describe("Vitray fişlerinde eş olasılıklı çıktılar", () => {
  const expected = [[1, 4, 6], [2, 3, 5, 7, 8], [1, 2, 3, 4, 7]];
  it("counts physical tickets and keeps each union outcome once", () => {
    expect(panes.map(p => p.number)).toEqual([1,2,3,4,5,6,7,8]);
    expect(windowEvents.map(event => windowReading(event).numbers)).toEqual(expected);
    expect(windowEvents.map(event => windowReading(event).fraction)).toEqual(["3/8","5/8","5/8"]);
    expect(expected[0].concat(expected[1]).sort((a,b)=>a-b)).toEqual(panes.map(p=>p.number));
    expect(panes.filter(p=>p.top && p.motif==="sun").map(p=>p.number)).toEqual([2]);
  });
  it("compares membership for every subset, including equally large incorrect answers", () => {
    for (const [i,event] of windowEvents.entries()) {
      for (let mask=0;mask<256;mask++) {
        const selected=panes.filter(p=>(mask & (1 << (p.number-1)))!==0).map(p=>p.number);
        expect(checkWindow(event,selected).correct).toBe(selected.join(",")===expected[i].join(","));
      }
      expect(checkWindow(event,[...expected[i]].reverse()).correct).toBe(true);
    }
    expect(checkWindow(windowEvents[0],[2,4,6]).message).toContain("2");
    expect(checkWindow(windowEvents[0],[1,4]).message).toContain("işaretlenmemiş");
  });
  it("shares all eight numbered panes and solves all three events in the read-only sheet", () => {
    const lesson=renderToStaticMarkup(createElement(WindowLotteryFigure));
    const sheet=renderToStaticMarkup(createElement(WindowLotteryFigure,{reference:true}));
    expect(lesson.match(/data-motif=/g)).toHaveLength(8);
    expect(sheet.match(/data-motif=/g)).toHaveLength(8);
    expect(sheet.match(/class="glass-tick"/g)).toHaveLength(3);
    expect(sheet).toContain("Fiş 2, üst sıra, Güneş");
    for (const event of windowEvents) {
      const reading=windowReading(event);
      expect(sheet).toContain("Fişler: " + reading.numbers.join(", ") + ". Olasılık " + reading.fraction + ".");
      expect(lesson).not.toContain(event.why);
    }
    expect(sheet).not.toContain("<button");
  });
});
