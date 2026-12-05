import { expect, test } from "vitest";
import { eyeHeightM, roadMirageAt, skyEndHeightM, turningHeightM } from "../src/learning/mebiRoadMirage";

test("the actual ray turns above the road while the sightline reaches ground level", () => {
  let priorTurn = Infinity;
  for (const gradient of [3, 4, 6, 7, 9]) {
    const { heightAt, turningX, skyEndX, apparentGroundX } = roadMirageAt(gradient);
    expect(heightAt(0)).toBeCloseTo(eyeHeightM, 8);
    expect(heightAt(turningX)).toBeCloseTo(turningHeightM, 8);
    expect(heightAt(skyEndX)).toBeCloseTo(skyEndHeightM, 8);
    expect(heightAt(apparentGroundX)).toBeGreaterThan(turningHeightM);
    expect(turningX).toBeLessThan(priorTurn);
    expect(apparentGroundX).toBeLessThan(turningX);
    const numericalSlope = (heightAt(.01) - heightAt(-.01)) / .02;
    expect(-eyeHeightM / numericalSlope).toBeCloseTo(apparentGroundX, 4);
    priorTurn = turningX;
  }
});
