import { expect, it } from "vitest";
import { officialBooklets, pastExamReferencesForTopic } from "../src/domain/pastExams";
import {
  buoyancy2020Reference, buoyancy2020TeachingCase, buoyancyConditions, buoyancySourceConditionsTitle, sourceBuoyancyState,
} from "../src/learning/buoyancySourceConditions";
import { physicsFiguresFluidsCircuits } from "../src/learning/sectionFigures/physicsFiguresFluidsCircuits";

it("keeps rectangular immersion and all force arrows consistent with the selected constraint", () => {
  const figure = physicsFiguresFluidsCircuits["sivilarin-kaldirma-kuvveti"][buoyancySourceConditionsTitle];
  for (const density of [800, 1000, 1100, 1200, 1400]) {
    for (const [index, { id }] of buoyancyConditions.entries()) {
      const state = sourceBuoyancyState(density, id);
      expect(density * 0.01 * state.displacedLitres).toBeCloseTo(state.buoyancyNewtons, 10);
      expect(state.displacedLitres).toBeGreaterThan(0);
      expect(state.displacedLitres).toBeLessThanOrEqual(1);
      const arrows = figure.draw(density, 0, index).els.filter((element) => element.k === "vec");
      const lengths = arrows.map(({ a, b }) => b[1] - a[1]);
      expect(lengths[0]).toBeCloseTo(-5.5 * 0.13, 10);
      expect(lengths[1]).toBeCloseTo(state.buoyancyNewtons * 0.13, 10);
      if (id === "floating") {
        expect(state.displacedLitres).toBeCloseTo(550 / density, 10);
        expect(state.upwardsNet).toBe(0);
        expect(arrows).toHaveLength(2);
      } else {
        expect(state.displacedLitres).toBe(1);
        if (id === "released") {
          expect(state.upwardsNet).toBeCloseTo(density / 100 - 5.5, 10);
          expect(arrows).toHaveLength(2);
        } else {
          expect(state.upwardsNet).toBeCloseTo(0, 10);
          expect(lengths[2]).toBeCloseTo((5.5 - density / 100) * 0.13, 10);
          expect(arrows).toHaveLength(3);
        }
      }
    }
  }
});

it("attaches the reconstructed opening figure and three revealed visuals to the verified 2020 TYT link", () => {
  expect(pastExamReferencesForTopic("detail-126")).toContain(buoyancy2020Reference);
  expect(buoyancy2020Reference).toMatchObject({ question: 3, page: 37, answerPage: 44, answer: "A" });
  expect(officialBooklets.find(({ id }) => id === buoyancy2020Reference.bookletId)?.url)
    .toBe("https://dokuman.osym.gov.tr/pdfdokuman/2020/YKS/TSK/tyt_yks_2020.pdf");
  const visuals = buoyancy2020TeachingCase.illustrations!;
  expect(visuals.figures.map(({ kind }) => kind)).toEqual(["geometry"]);
  expect(visuals.figures[0].alt).not.toMatch(/0,55|0,50|azal|5,5/);
  expect(visuals.figures[0].caption).toBe("Çizim ölçekli değildir.");
  expect(visuals.steps.map(({ kind }) => kind)).toEqual(["math", "math", "geometry"]);
});
