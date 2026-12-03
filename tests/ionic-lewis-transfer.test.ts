import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { ionicLewisFinalTitle, ionicLewisTransferTitle, ionicTransferCounts } from "../src/learning/mebiIonicLewisTransfer";
import { sectionFigures } from "../src/learning/sectionFigures/registry";

const lessonId = "iyonik-bag-ve-guclu-etkilesimler";
it("moves exactly one electron while conserving the eight drawn and 28 total electrons", () => {
  const figure = sectionFigures[lessonId][ionicLewisTransferTitle];
  expect(sectionFigures[lessonId]["Elektron alışverişi iyonu oluşturur; bağ çekimdir"]).toBeDefined();
  expect(ionicTransferCounts(false)).toEqual({ sodium: 11, chlorine: 17, total: 28 });
  expect(ionicTransferCounts(true)).toEqual({ sodium: 10, chlorine: 18, total: 28 });
  const positions = [];
  for (let step = 0; step <= 50; step++) {
    const dots = figure.draw(step / 50, 0).els.filter((element) => element.k === "ball");
    expect(dots).toHaveLength(8);
    const highlighted = dots.filter(({ tone }) => tone === "warn");
    expect(highlighted).toHaveLength(1);
    positions.push(highlighted[0].c[0]);
  }
  expect(positions).toEqual(positions.toSorted((left, right) => left - right));
  expect(figure.draw(1, 0).readout?.join(" ")).toContain("Toplam 28 elektron korunur");
  expect(studyGuide(lessonId)?.sections.some(({ figureTitle }) => figureTitle === ionicLewisTransferTitle)).toBe(true);
  expect(studyCheatSheet("detail-153")?.examples.some(({ stepFigures }) => stepFigures?.includes(ionicLewisFinalTitle))).toBe(true);
});
