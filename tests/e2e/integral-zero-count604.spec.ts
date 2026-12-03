import { expect, test } from "@playwright/test";
import { integralZeroCountTitle } from "../../src/learning/integralZeroCount";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("changes the initial value and reads derivative areas and root count offline", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await page.goto("./#/lesson?id=ayt-belirli-integral");
  const panel = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?", exact: true });
  const all = panel.getByRole("button", { name: /^Tümünü göster/ });
  if (await all.isVisible()) await all.press("Enter");
  const source = panel.locator(".osym-pattern").filter({ hasText: "2021 AYT · Matematik · 24. soru" });
  await expect(source.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2021/YKS/TSK/ayt_yks_2021.pdf#page=32");

  for (const [route, root] of [
    ["./#/lesson?id=ayt-belirli-integral", ".guide-section"],
    ["./#/cheatsheets?topic=detail-478", ".cheat-section"],
  ] as const) {
    await page.goto(route);
    const scope = `${root} figure[data-section-figure="${integralZeroCountTitle}"]`;
    const model = page.locator(scope);
    await expect(model.getByRole("img")).toBeVisible();
    await expect(model).toContainText("Alanlar sırayla +4, −2, +3, −7, +4.");
    await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(model).toContainText("Uçlardaki f değerleri sırayla −1, +3, +1, +4, −3, +1.");
    await expect(model).toContainText("3 farklı kökü var.");
    const slider = model.getByRole("slider", { name: /Başlangıç değeri/ });
    await slider.press("Home");
    await expect(model).toContainText("0 farklı kökü var.");
    await slider.press("ArrowRight");
    await slider.press("ArrowRight");
    await expect(model).toContainText("Uçlardaki f değerleri sırayla −4, 0, −2, +1, −6, −2.");
    await expect(model).toContainText("3 farklı kökü var.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("opens signed area practice in Aion’s existing wagon episode", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/academy?id=geri-giden-vagonun-birikim-fisi");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  await expect(page.getByRole("img", { name: /^Hızdan yer değiştirme ile yolu ayır/ })).toBeVisible();
  const activity = page.locator(".academy-example").filter({ has: page.getByText(integralZeroCountTitle, { exact: true }) });
  await activity.locator("summary").press("Enter");
  const before = learning(await storage(page));
  await activity.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(activity).toContainText("3 farklı kökü var.");
  expect(learning(await storage(page))).toEqual(before);
});
