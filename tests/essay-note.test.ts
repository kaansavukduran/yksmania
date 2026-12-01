import { expect, it } from "vitest";
import { buildEssayNote, lessonNoteLimit } from "../src/learning/essayNote";

it("keeps prior lesson notes and does not append duplicate outlines", () => {
  const existing = "Kütüphaneyi örnek olarak yeniden düşün.  ";
  const draft = buildEssayNote(existing);
  expect(draft.fits).toBe(true);
  expect(draft.existing).toBe(false);
  expect(draft.text).toMatch(/^Kütüphaneyi örnek olarak yeniden düşün\. {2}\n\nFelsefi deneme taslağım/);
  expect(draft.text).toContain("Karşı görüş ve yanıtım:");
  expect(buildEssayNote(draft.text)).toEqual({ text: draft.text, existing: true, fits: true });
});

it("checks the existing note limit without truncating prior writing", () => {
  const previous = "ş".repeat(lessonNoteLimit);
  const draft = buildEssayNote(previous);
  expect(draft.fits).toBe(false);
  expect(draft.text.slice(0, previous.length)).toBe(previous);
});
