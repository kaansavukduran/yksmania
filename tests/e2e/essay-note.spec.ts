import { expect, test } from "@playwright/test";
import { essayLessonId, essaySectionTitle } from "../../src/learning/essayNote";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("Felsefi deneme taslağı mevcut notu saklar ve çevrimdışı yeniden açılır", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto(`./#/lesson?id=${essayLessonId}`);
  const previous = "Eski notum: İtiraz güçlü bir gerekçeye dayanmalı.";
  const note = page.getByRole("textbox", { name: "Notun", exact: true });
  await note.fill(previous);
  await expect.poll(async () => (await storage(page)).notes[`lesson:${essayLessonId}`]).toBe(previous);
  const before = learning(await storage(page));

  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: essaySectionTitle, exact: true }).press("Enter");
  const add = page.getByRole("button", { name: "Yazma şablonunu ders notuna ekle", exact: true });
  await add.press("Enter");
  await expect(note).toBeFocused();
  const draft = await note.inputValue();
  expect(draft).toMatch(/^Eski notum:.*\n\nFelsefi deneme taslağım/);
  expect(draft).toContain("Gerekçem ve örneğim:");
  expect(draft).toContain("Karşı görüş ve yanıtım:");
  await page.getByRole("button", { name: "Deneme taslağına git", exact: true }).press("Enter");
  await expect(note).toHaveValue(draft);

  const edited = draft.replace("Savım: ", "Savım: Kütüphane iki akşam daha geç kapanmalı.");
  await note.fill(edited);
  await expect.poll(async () => (await storage(page)).notes[`lesson:${essayLessonId}`]).toBe(edited);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(note).toHaveValue(edited);
  expect(learning(await storage(page))).toEqual(before);
});
