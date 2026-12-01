import { expect, it } from "vitest";
import { physicsFiguresWaves } from "../src/learning/sectionFigures/physicsFiguresWaves";

const model = physicsFiguresWaves["dalgalara-giris"]["Genlik ile tepeden çukura uzaklık farklıdır"];

it("keeps both vertical measurements separate from the distance between adjacent crests", () => {
  for (const [selected, pair] of [[1, [1, 4]], [2, [4, 7]], [3, [7, 10]]] as const) {
    expect(model.draw(selected, 0).readout?.[0]).toContain("dengeden tepeye 3 cm");
    expect(model.draw(selected, 1).readout?.[0]).toContain("düşey farkı 6 cm");
    const frame = model.draw(selected, 2);
    expect(frame.readout?.[0]).toBe(`Ardışık tepeler ${pair[0]} m ve ${pair[1]} m. Dalga boyu ${pair[1]} − ${pair[0]} = 3 m.`);
    expect(frame.els).toContainEqual(expect.objectContaining({ k: "vec", a: [0, -1.8], b: [0, 2.3] }));
    const points = frame.els.flatMap((element) => element.k === "pt" ? [element.p[0]] : []);
    expect(points).toEqual(pair);
  }
});
