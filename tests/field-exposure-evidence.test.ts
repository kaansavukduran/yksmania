import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { fieldExposurePhotoLicence, fieldExposureSupplements, substationPhotoTitle, transmissionPhotoTitle } from "../src/learning/fieldExposureEvidence";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("bundles the two separately credited public-domain photographs with their verified bytes", () => {
  const photos = sectionImageFigures.get("miknatislar-ve-manyetik-alan");
  for (const [title, path, height] of [
    [transmissionPhotoTitle, "electric-transmission-cc0.jpg", 640],
    [substationPhotoTitle, "substation-transformer-cc0.jpg", 693],
  ] as const) {
    const item = photos?.get(title);
    const bytes = readFileSync(new URL(`../src/assets/${path}`, import.meta.url));
    expect(item?.figure.width).toBe(960);
    expect(item?.figure.height).toBe(height);
    expect(item?.figure.assetSHA256).toBe(createHash("sha256").update(bytes).digest("hex"));
    expect(item?.licence).toEqual({ label: "CC0 1.0", url: fieldExposurePhotoLicence });
    expect(item?.url).toContain("oldid=");
  }
});

it("teaches the difference between observation, measurement and causation", () => {
  const evidence = fieldExposureSupplements[2];
  expect(evidence.table?.rows.map(([label]) => label)).toEqual(["Fotoğraf", "Alan ölçümü", "Nüfus çalışmasında ilişki", "Nedensellik"]);
  expect(evidence.paragraphs.join(" ")).toContain("Bu gözlemler nedenselliği kanıtlamadı.");
  expect(evidence.examples?.[0].steps.map(step => step.figureTitle).slice(0, 2)).toEqual([transmissionPhotoTitle, substationPhotoTitle]);
});
