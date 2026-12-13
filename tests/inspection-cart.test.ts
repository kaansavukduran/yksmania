import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import InspectionCartFigure from "../src/learning/InspectionCartFigure";
import { cartReading, cartRuns, finalTick, playbackTick, filmTime } from "../src/learning/inspectionCart";

describe("Ray denetim arabasının kamera kayıtları", () => {
  it("keeps the measured slope and the signed velocity integral consistent at all 39 frames", () => {
    for (const run of cartRuns) {
      for (let tick=0; tick<=finalTick; tick++) {
        const sample = cartReading(run,tick);
        expect(sample.position-run.start).toBe(sample.displacement);
        expect(sample.speed*sample.time).toBeCloseTo(sample.displacement,10);
        expect(sample.distance).toBe(Math.abs(sample.displacement));
        if (!tick) continue;
        const prev = cartReading(run,tick-1);
        expect((sample.position-prev.position)/(sample.time-prev.time)).toBe(run.speed);
      }
    }
  });
  it("shows the two opposite crossings at the same time and separates parked position from velocity", () => {
    const readings = cartRuns.map(run=>cartReading(run,6));
    expect(readings.map(s=>[s.time,s.position,s.speed])).toEqual([[3,0,2],[3,0,-2],[3,4,0]]);
    expect(cartReading(cartRuns[1],2)).toMatchObject({time:1,position:4,speed:-2});
    expect(cartReading(cartRuns[0],1).timeText).toBe("0,5");
    for (const tick of [-1,1.1,13,NaN]) expect(()=>cartReading(cartRuns[0],tick)).toThrow(RangeError);
  });
  it("moves on whole half-second frames from the selected instant and stops at six seconds", () => {
    expect([0,100,499,500,1499,1500,90000].map(ms=>playbackTick(8,ms))).toEqual([8,8,8,9,10,11,12]);
    expect(playbackTick(0,6000)).toBe(finalTick);
    expect(playbackTick(6,-30)).toBe(6);
  });
  it("draws the car and both graph cursors at the same frame in the lesson and worked sheet", () => {
    const lesson = renderToStaticMarkup(createElement(InspectionCartFigure));
    const sheet = renderToStaticMarkup(createElement(InspectionCartFigure,{reference:true}));
    expect(lesson).toContain('data-cart-position="-6"');
    expect(lesson.match(/x1="44" x2="44" y1="12" y2="79"/g)).toHaveLength(2);
    expect(lesson).toContain("Kaydı oynat");
    expect(sheet).toContain('data-cart-position="0"');
    expect(sheet.match(/x1="158" x2="158" y1="12" y2="79"/g)).toHaveLength(2);
    expect(sheet).toContain("t = 3 s, hız = −2 m/s");
    expect(sheet).toContain("Yer değiştirme (−2) × 2 = −4 m, alınan yol 4 m");
    expect(sheet).not.toMatch(/<(input|button)/);
  });
});

it("uses elapsed film time across refresh rates, lag and a mid-step speed change", () => {
  for (const hz of [30,60,120]) {
    const start = {origin:20,offset:0,rate:1};
    const changed = {origin:770,offset:filmTime(start,770),rate:0.5};
    expect(changed.offset).toBe(750);
    const seen = new Set<number>();
    for (let i=0;i<=12*hz;i++) {
      const ms = 1000*i/hz;
      const frame = playbackTick(0,filmTime(ms<750 ? start : changed,20+ms));
      expect(frame).toBe(Math.min(12,Math.floor((ms<750 ? ms : 375+ms/2)/500)));
      seen.add(frame);
    }
    expect(seen.size).toBe(13);
    const fast = {origin:1270,offset:filmTime(changed,1270),rate:2};
    expect(filmTime(fast,1270)).toBe(1000);
    expect(filmTime(fast,2270)).toBe(3000);
    expect(filmTime(fast,100000)).toBe(6000);
  }
});
