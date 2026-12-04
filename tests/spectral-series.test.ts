import { expect, it } from "vitest";
import { serialFilterScenes, serialFilterStages } from "../src/learning/mebiSerialFilter";
import { spectralBands } from "../src/learning/mebiSpectralFilter";

it("matches the four exact source filter chains without creating new bands", () => {
  const expected = [
    [["kırmızı"]],
    [["kırmızı", "mavi"]],
    [["kırmızı", "mavi"], ["mavi"]],
    [["kırmızı", "sarı", "yeşil"], ["kırmızı"]],
  ];
  for (const [index, sequence] of serialFilterScenes.entries()) {
    const stages = serialFilterStages(sequence);
    expect(stages.map(stage => stage.outgoing)).toEqual(expected[index]);
    expect(stages[0].incoming).toBe(spectralBands);
    for (const [stageIndex, stage] of stages.entries()) {
      expect(stage.outgoing.every(band => stage.incoming.includes(band))).toBe(true);
      if (stageIndex > 0) expect(stage.incoming).toBe(stages[stageIndex - 1].outgoing);
    }
  }
});
