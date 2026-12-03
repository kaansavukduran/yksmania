import { expect, it } from "vitest";
import { studyCheatSheet } from "../src/learning/cheatsheetContent";
import { studyGuide } from "../src/learning/guides";
import { sectionFigureDefinition, sectionImageFigures } from "../src/learning/sectionFigures/registry";
import { sunflowerFiberTitle } from "../src/learning/supportCellEvidence";
import { vascularBundlePhotoTitle, vesselFormationTitle } from "../src/learning/xylemFormationEvidence";

const guide = "ayt-iletim-doku";

it("uses the same observed sunflower section with role-specific descriptions", () => {
  const bundle = sectionImageFigures.get(guide)?.get(vascularBundlePhotoTitle);
  const fibers = sectionImageFigures.get("ayt-temel-doku")?.get(sunflowerFiberTitle);
  expect(bundle?.figure.assetSHA256).toBeDefined();
  expect(bundle?.figure.assetSHA256).toBe(fibers?.figure.assetSHA256);
  expect(bundle?.figure.alt).toContain("floem");
  expect(bundle?.figure.title).toBe(vascularBundlePhotoTitle);
  for (const surface of [studyGuide(guide), studyCheatSheet("detail-344")]) {
    for (const title of [vascularBundlePhotoTitle, vesselFormationTitle, "Trakeit ve trake: geçit ve delik"]) {
      expect(surface?.sections.find(section => section.title === title)?.figureTitle).toBe(title);
    }
  }
});

it("adds an axial water path only after the vessel ends open and preserves the side walls", () => {
  const figure = sectionFigureDefinition(guide, vesselFormationTitle);
  expect(figure?.steps).toEqual(["Canlı öncüller", "Yan çeper güçlenir", "Uç açıklıkları oluşur"]);
  const reinforced = figure!.draw(0, 1);
  const open = figure!.draw(0, 2);
  expect(reinforced.els.some(element => element.k === "vec")).toBe(false);
  expect(open.els.filter(element => element.k === "vec")).toHaveLength(1);
  expect(open.els.slice(0, 4)).toEqual(reinforced.els.slice(0, 4));
});
