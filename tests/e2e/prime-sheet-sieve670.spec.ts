import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("opens the same six-step sieve in the prime-number cheat sheet while offline", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await page.goto("./#/cheatsheets?topic=topic-tyt-mat-asal-kaynak-032");
  const section = page.locator(".cheat-section").filter({
    has: page.getByRole("heading", { name: "Bölen sınırı ve elek", exact: true }),
  });
  const figure = section.locator('figure[data-section-figure="Birden çok sayıyı birlikte ele: 1–50 eleği"]');
  const steps = figure.getByRole("group", { name: "Şekil adımları" });
  const next = steps.getByRole("button", { name: "İleri", exact: true });
  for (let step = 0; step < 4; step++) await next.press("Enter");
  await expect(figure.getByText("7 kalır; yeni elenen: 49.", { exact: true })).toBeVisible();
  await next.press("Enter");
  await expect(figure.getByText(/Kalan 15 sayının hepsi asal: 2, 3, 5, 7, 11/)).toBeVisible();
  await expect(next).toBeDisabled();
  const back = steps.getByRole("button", { name: "Geri", exact: true });
  await expect(back).toBeFocused();
  await figure.locator("svg").screenshot({ path: info.outputPath("elek-320.png") });
  await back.press("Enter");
  await expect(figure.getByText("7 kalır; yeni elenen: 49.", { exact: true })).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});
