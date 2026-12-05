import { expect, it } from "vitest";
import { bayezidPaintingTitle, bayezidPaintingSection, fetretCentres, fetretCentresFigure } from "../src/learning/fetretPoliticalCentres";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("preserves the source painting's original dimensions and identifies its date", () => {
  const entry = sectionImageFigures.get("osmanli-kurulus-siyaseti")?.get(bayezidPaintingTitle);
  expect(entry?.figure).toMatchObject({ width: 1600, height: 980, kind: "image" });
  expect(entry?.licence).toMatchObject({ label: "Kamu malı" });
  expect(entry?.url).toMatch(/oldid=1199521933/);
  expect(bayezidPaintingSection.paragraphs.join(" ")).toContain("476 yıl");
});

it("shows regional examples during the struggle and separates the 1413 outcome", () => {
  const initial = fetretCentresFigure.draw(0, 0);
  const struggle = fetretCentresFigure.draw(0, 1);
  const restored = fetretCentresFigure.draw(0, 2);
  expect(initial.readout?.[0]).toContain("Karesi bu süreçte ayrılmadı");
  expect(fetretCentres.map(({ region, label }) => [region, label])).toEqual([
    ["Rumeli", "Edirne"], ["Anadolu", "Bursa"], ["Anadolu", "Tokat ve Amasya"],
  ]);
  for (const { holder } of fetretCentres) expect(struggle.els).toContainEqual(expect.objectContaining({ k: "text", s: holder }));
  expect(restored.readout?.[0]).toContain("1413");
  expect(restored.els).not.toContainEqual(expect.objectContaining({ k: "text", s: "İsa Çelebi" }));
});
