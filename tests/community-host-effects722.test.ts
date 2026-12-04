import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { hostEffectCases, hostEffectsTitle, remoraObservationTitle } from "../src/learning/communityHostEvidence";
import { studyGuide } from "../src/learning/guides";
import { sectionFigures, sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("gives both readers the real observation and the conditional effects", () => {
  for (const reader of [studyGuide("ekoloji-komunite"), studyCheatSheet("detail-326")]) {
    expect(reader?.sections.map(section => section.title)).toEqual(expect.arrayContaining([remoraObservationTitle, hostEffectsTitle]));
  }
  const photo = sectionImageFigures.get("ekoloji-komunite")?.get(remoraObservationTitle);
  const bytes = readFileSync(new URL("../src/assets/ecology-nurse-shark-remoras-cc-by-sa.webp", import.meta.url));
  expect(photo?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
  expect(photo?.licence?.label).toBe("CC BY-SA 3.0");
  const figure = sectionFigures["ekoloji-komunite"][hostEffectsTitle];
  const organismPositions = hostEffectCases.map((example, step) => {
    const frame = figure.draw(0, step);
    const texts = frame.els.flatMap(element => element.k === "text" ? [element.s] : []);
    expect(texts).toEqual(expect.arrayContaining([example.organism, example.location, "Yarar (+)", step === 0 ? "Net değişim yok (0)" : "Zarar (−)"]));
    return frame.els.flatMap(element => element.k === "text" && element.s === example.organism ? [element.p[1]] : [])[0];
  });
  expect(organismPositions[0]).toBe(organismPositions[1]);
  expect(organismPositions[2]).toBeLessThan(organismPositions[1] ?? 0);
});
