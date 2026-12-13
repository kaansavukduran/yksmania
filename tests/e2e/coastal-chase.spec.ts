import { expect, test, type Locator } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { coastalChaseTitle, portQuestion } from "../../src/learning/coastalChase";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("aligns road markers and graph points before and during a delayed departure offline", async ({ page, context }) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=hiz-problemleri");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: coastalChaseTitle, exact: true }).press("Enter");

  const scene = page.locator('.coastal-chase[data-mode="lesson"]');
  const button = (name: string) => scene.getByRole("button", { name, exact: true });
  const slider = (name: string) => scene.getByRole("slider", { name, exact: true });
  const fits = async (area: Locator) => expect(await area.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
  const image = scene.getByRole("img");
  const time = slider("Ortak saat");
  const xy = (selector: string) => image.locator(selector).evaluate(el => {
    const m = (el as SVGGElement).getCTM()!;
    return { x: m.e / m.a, y: m.f / m.d };
  });
  const compare = async (gap: number) => {
    const bike = await xy('[data-point="bike"]');
    const bus = await xy('[data-point="bus"]');
    expect(bike.x).toBeCloseTo(bus.x);
    expect(bus.y - bike.y).toBeCloseTo(gap * 13);
    const rear = await xy('[data-car="bus"]');
    const front = await xy('[data-car="bike"]');
    expect(front.x - rear.x).toBeCloseTo(gap * 26);
  };
  await expect(image.locator('[data-car="bus"]')).toHaveCSS("transition-duration", "0s");
  await compare(1.5);
  for (let i = 0; i < 6; i++) await time.press("ArrowRight");
  await compare(0);
  await expect(scene).toContainText("Kesişim · 18 dk, 7,5 km");
  await button("Bir dakika ileri").press("Enter");
  await compare(-0.25);
  await expect(scene).not.toContainText("Kesişim · 18 dk");
  await slider("Otobüsün kalkışı").press("Home");
  await slider("Bisikletlinin çıkışı").press("End");
  await time.press("Home");
  await expect(button("Bir dakika geri")).toBeDisabled();
  for (let i = 0; i < 6; i++) await button("Bir dakika ileri").press("Enter");
  await compare(0);
  await expect(image.locator('[data-track="bike"]')).toHaveAttribute("d", /^M36 311H140L/);
  await expect(scene).toContainText("Kesişim · 6 dk, 3 km");
  await expect(scene).toContainText("Bisikletli bekliyor.");

  const feedback = scene.getByRole("status");
  const check = button("Buluşma saatini kontrol et");
  const wrong = portQuestion.options[0];
  const correct = portQuestion.options[portQuestion.correct];
  await expect(check).toBeDisabled();
  await button(wrong.text).press("Enter");
  await expect(feedback).toBeEmpty();
  await check.press("Enter");
  await expect(feedback).toContainText(wrong.why);
  await button(correct.text).press("Enter");
  await expect(feedback).toBeEmpty();
  await expect(scene).not.toContainText(correct.why);
  await check.press("Enter");
  await expect(feedback).toContainText(correct.why);
  await fits(scene);
  await button(wrong.text).press("Enter");
  await expect(feedback).toBeEmpty();

  await page.goto("./#/cheatsheets?topic=detail-219");
  const sheet = page.locator('.cheat-section .coastal-chase[data-mode="sheet"]');
  await expect(sheet.getByRole("img")).toHaveCount(2);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveCount(2);
  await expect(sheet.getByRole("button")).toHaveCount(0);
  await expect(sheet).toContainText("Kesişim · 18 dk, 7,5 km");
  await expect(sheet).toContainText("Kesişim · 6 dk, 3 km");
  await expect(sheet).not.toContainText(correct.why);
  await fits(sheet);
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
