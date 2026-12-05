import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { animalPhotoSource, magneticAnimals, magnetStudyStages } from "../src/learning/magneticAnimals";

test("preserves six credited species images and distinguishes GPS from controlled evidence", () => {
  expect(magneticAnimals.map(animal => animal.species)).toEqual([
    "Erithacus rubecula", "Caretta caretta", "Apis mellifera", "Danaus plexippus", "Columba livia", "Ciconia ciconia",
  ]);
  for (const animal of magneticAnimals) {
    const bytes = readFileSync(new URL(`../src/assets/magnetic-animal-${animal.key}.jpg`, import.meta.url));
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(animal.sha256);
    expect(new URL(animalPhotoSource(animal.file, animal.revision)).searchParams.get("oldid")).toBe(animal.revision);
  }
  expect(magneticAnimals[5].evidence).toContain("hangi yön işaretinin kullanıldığını tek başına göstermez");
  expect(magnetStudyStages.map(stage => stage.label)).toEqual(["Tür fotoğrafı", "GPS rotası", "Kontrollü karşılaştırma"]);
});
