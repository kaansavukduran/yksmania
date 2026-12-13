import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { order, roles, sentenceGroupsTitle, stories } from "../../src/learning/sentenceGroups";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("locates two whole predicates and asks each one about the same baker and children offline", async ({ page, context }) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=cumlenin-ogeleri");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: sentenceGroupsTitle, exact: true }).press("Enter");

  const scene = page.locator(".sentence-groups");
  const button = (name: string) => scene.getByRole("button", { name, exact: true });
  const press = (name: string) => button(name).press("Enter");
  const status = scene.getByRole("status");
  const check = button("Yanıtımı kontrol et");
  const drawing = scene.getByRole("img");
  const fits = async () => expect(await scene.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);

  for (const [i, story] of stories.entries()) {
    await press(story.title);
    await expect(check).toBeDisabled();
    await expect(status).toBeEmpty();
    await expect(scene).not.toContainText(story.question("subject"));
    await expect(scene.locator(".group-evidence")).toHaveCount(0);
    const tray = drawing.locator(".bakery-tray");
    const trayX = () => tray.evaluate(el => (el as SVGGElement).getCTM()!.e);
    const initialX = await trayX();
    for (const [j, role] of order.entries()) {
      const group = story.find(role);
      await expect(scene.getByRole("heading")).toContainText(roles[role].label);
      await expect(scene).not.toContainText(group.why);
      if (role === "subject") await press(story.question("recipient"));
      else if (role !== "predicate") await press(story.question(role));
      await press(story.words[group.end]);
      if (role === "predicate" || role === "object") {
        await check.press("Enter");
        await expect(status).toContainText("Yeniden incele.");
      }
      if (group.start !== group.end) await press(story.words[group.start]);
      if (role === "subject") {
        await check.press("Enter");
        await expect(status).toContainText("başka bir ögeyi");
        await press(story.question(role));
      }
      await expect(status).toBeEmpty();
      await expect(scene.locator('.group-words [aria-pressed="true"]')).toHaveCount(group.end - group.start + 1);
      await check.press("Enter");
      await expect(status).toContainText(group.why);
      await expect(drawing).toHaveAccessibleName(new RegExp(roles[role].label + " olarak " + group.text));
      if (role === "predicate") {
        await expect.poll(async () => (await trayX() - initialX) * (i === 0 ? 1 : -1)).toBeGreaterThan(0);
        await press("Sözcükleri temizle");
        await expect(check).toBeDisabled();
        await expect(status).toBeEmpty();
        await expect(scene.locator(".group-evidence")).toHaveCount(0);
        await press(story.words[group.start]);
        await press(story.words[group.end]);
        await check.press("Enter");
      }
      if (j < order.length - 1) await press("Sıradaki öge");
    }
    await expect(scene).toContainText(story.groups.map(g => g.text).join(" / "));
    await fits();
  }

  await page.goto("./#/cheatsheets?topic=detail-261");
  const sheet = page.locator(".cheat-section .sentence-groups");
  await expect(sheet.getByRole("img")).toHaveCount(2);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(2);
  await expect(sheet.getByRole("button")).toHaveCount(0);
  for (const story of stories) {
    await expect(sheet).toContainText(story.sentence);
    for (const group of story.groups) await expect(sheet).toContainText(group.why);
  }
  await fits();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
