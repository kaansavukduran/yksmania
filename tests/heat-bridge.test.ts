import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { bridgeSteps, heatBridge, startBridge } from "../src/learning/heatBridge";
import HeatBridgeFigure from "../src/learning/HeatBridgeFigure";

describe("İki blok arasındaki net ısı aktarımı", () => {
  it("korunan enerjiyi, anlık yönü ve her adımda kapanan sıcaklık farkını ayrı izler", () => {
    for (let a = 10; a <= 90; a += 10) for (let b = 10; b <= 90; b += 10) {
      for (let step = 0; step <= bridgeSteps; step++) {
        const m = heatBridge({ a, b, step, insulated: false });
        const gap = step === 5 ? 0 : (a - b) * (5 - step) / 5;
        expect(m.temperatureA - m.temperatureB).toBe(gap);
        expect(m.temperatureA + m.temperatureB).toBe(a + b);
        expect(m.flow).toBe(Math.sign(gap));
        expect(m.energyA + m.energyB).toBe(0);
        expect(m.energy).toBe(Math.abs(a - b) * step / 2);
        const split = heatBridge({ a, b, step, insulated: true });
        expect(split.flow).toBe(0);
        expect(split.temperatureA).toBe(m.temperatureA);
        expect(split.temperatureB).toBe(m.temperatureB);
        expect(split.energy).toBe(m.energy);
      }
    }
  });

  it("yalıtım, ilk andan eşit olma ve sonradan dengeye gelmeyi ayırır", () => {
    expect(heatBridge({ ...startBridge, b: 70 })).toMatchObject({ flow: 0, energy: 0 });
    expect(heatBridge({ ...startBridge, b: 80 }).reason).toContain("B’den A’ya");
    expect(heatBridge({ ...startBridge, step: 2, insulated: true })).toMatchObject({
      temperatureA: 60, temperatureB: 30, energy: 50, flow: 0,
    });
    expect(heatBridge({ ...startBridge, step: 5 })).toMatchObject({
      temperatureA: 45, temperatureB: 45, energy: 125, flow: 0,
    });
    expect(() => heatBridge({ ...startBridge, step: 6 })).toThrow(RangeError);
    expect(() => heatBridge({ ...startBridge, b: NaN })).toThrow(RangeError);
  });

  it("kağıttaki iki sabit kesit aynı modelden gelir", () => {
    const paper = renderToStaticMarkup(createElement(HeatBridgeFigure, { reference: true }));
    expect(paper.match(/<svg/g)).toHaveLength(2);
    expect(paper).toContain("A 60 °C, B 30 °C");
    expect(paper).toContain("A 45 °C, B 45 °C");
    expect(paper).not.toMatch(/<button|<input|data-heat-flow/);
  });
});
