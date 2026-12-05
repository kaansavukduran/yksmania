import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { coilPoleReading, magnetiteLicenceURL, magnetiteTitle, magnetiteURL } from "../src/learning/magnetKinds";
import { sectionImageFigures } from "../src/learning/sectionFigures/registry";

it("reverses the named poles, then removes the ideal current field", () => {
  expect(coilPoleReading(1)).toEqual({ left: "S", right: "N" });
  expect(coilPoleReading(-1)).toEqual({ left: "N", right: "S" });
  expect(coilPoleReading(0)).toEqual({ left: null, right: null });
});

it("preserves the published mineral photo bytes and its original licence", () => {
  const photo = sectionImageFigures.get("miknatislar-ve-manyetik-alan")?.get(magnetiteTitle);
  const bytes = readFileSync(new URL("../src/assets/magnetite-rob-lavinsky-cc-by-sa.jpg", import.meta.url));
  expect(createHash("sha256").update(bytes).digest("hex")).toBe(photo?.figure.assetSHA256);
  expect(photo?.url).toBe(magnetiteURL);
  expect(photo?.credit).toContain("Rob Lavinsky");
  expect(photo?.licence).toEqual({ label: "CC BY-SA 3.0", url: magnetiteLicenceURL });
});
