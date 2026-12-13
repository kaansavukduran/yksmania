import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { dialogues, questionRoleTitle, roles } from "../../src/learning/questionRole";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("matches ne to a name or a reason in both lessons and reads the worked sheets offline", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  for (const [id, topic, setting, pair] of [
    ["zamirler", "detail-254", "Kamp", dialogues[0]],
    ["zarflar", "detail-255", "Tiyatro", dialogues[1]],
  ] as const) {
    await page.goto("./#/lesson?id=" + id);
    await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
    const toc = page.locator(".guide-contents details");
    if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
    await toc.getByRole("button", { name: questionRoleTitle, exact: true }).press("Enter");
    const lesson = page.locator(".question-role");
    const press = (name: string) => lesson.getByRole("button", { name, exact: true }).press("Enter");
    const check = lesson.getByRole("button", { name: "Bağı kontrol et" });
    const drawing = lesson.getByRole("img");
    const status = lesson.getByRole("status");
    await press(setting);
    for (const [i, q] of pair.entries()) {
      await press("Ne " + q.verb);
      await expect(drawing).toHaveAccessibleName(/Yanıt seçilmedi/);
      await expect(check).toBeDisabled();
      await expect(status).toBeEmpty();
      await expect(lesson).not.toContainText(q.reason);
      const other = pair[1 - i];
      await press(other.answer);
      await expect(drawing.locator("[data-reply]")).toHaveAttribute("data-reply", other.scene);
      await expect(check).toBeDisabled();
      await press(roles.find(role => role !== q.role)!);
      await check.press("Enter");
      await expect(status).toContainText(q.mismatch);
      await press(q.answer);
      await expect(status).toBeEmpty();
      await expect(drawing.locator("[data-reply]")).toHaveAttribute("data-reply", q.scene);
      await check.press("Enter");
      await expect(status).toContainText("Yanıt uyuyor.");
      await press(q.role);
      await expect(status).toBeEmpty();
      await check.press("Enter");
      await expect(status).toContainText(q.answer + " " + q.predicate);
      await expect(status).toContainText(q.reason);
      await expect(drawing).toHaveAccessibleName(/Bağ kuruldu/);
      expect(await lesson.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    }
    await page.goto("./#/cheatsheets?topic=" + topic);
    const sheet = page.locator(".cheat-section .question-role");
    await expect(sheet.getByRole("img")).toHaveCount(4);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(sheet.getByRole("img")).toHaveCount(4);
    await expect(sheet.getByRole("button")).toHaveCount(0);
    for (const q of dialogues.flat()) await expect(sheet).toContainText(q.reason);
    expect(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  }
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
