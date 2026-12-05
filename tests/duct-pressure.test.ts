import { expect, it } from "vitest";
import { ductPressureState } from "../src/learning/ductPressure";
import { ductPressureFigure } from "../src/learning/sectionFigures/ductPressureFigure";

it("changes the pressure reading and arrow direction together", () => {
  expect(ductPressureState(10)).toMatchObject({ roomPressurePa: 100000, ductPressurePa: 99990, direction: "Odadan kanala" });
  expect(ductPressureState(-10)).toMatchObject({ roomPressurePa: 100000, ductPressurePa: 100010, direction: "Kanaldan odaya" });

  const forward = ductPressureFigure.draw(10).els.find((element) => element.k === "vec");
  const backward = ductPressureFigure.draw(-10).els.find((element) => element.k === "vec");
  expect(forward).toMatchObject({ a: [1.27, 1.4], b: [4.88, 1.4] });
  expect(backward).toMatchObject({ a: [4.88, 1.4], b: [1.27, 1.4] });
  expect(ductPressureFigure.draw(0).els.some((element) => element.k === "vec")).toBe(false);
});
