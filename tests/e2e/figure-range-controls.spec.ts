import { expect, test } from "@playwright/test";

test("figure sliders preserve the starting decimal and reach the stated endpoint offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./#/today");
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  await page.goto("./#/lesson?id=tyt-geo-trigonometrik-oranlar-040");
  const ratios = page.locator('.guide-section figure[data-section-figure="sin, cos, tan ve cot birer orandır"]');
  await expect(ratios.getByRole("slider")).toHaveValue("37");
  await ratios.getByRole("slider").press("ArrowRight");
  await expect(ratios.locator("output")).toHaveText("38°");
  await expect(ratios.getByRole("img")).toContainText("38°");

  await page.goto("./#/lesson?id=dna-eslenmesi");
  const origins = page.locator('.guide-section figure[data-section-figure="Orijin, kabarcık ve çatal: başlangıçla ilerleyen sınırı ayır"]');
  await expect(origins.getByRole("slider")).toHaveValue("0.35");
  await expect(origins.locator("output")).toHaveText("0,35");
  await origins.getByRole("slider").press("ArrowRight");
  await expect(origins.locator("output")).toHaveText("0,36");
  await expect(origins.getByRole("button", { name: "Oynat", exact: true })).toHaveCount(0);

  await page.goto("./#/lesson?id=tepkimeli-karisim");
  const mixture = page.locator('.guide-section figure[data-section-figure="Olabilirlik aralığını önce bul"]');
  await mixture.getByRole("slider").press("End");
  await expect(mixture.getByRole("slider")).toHaveValue("8.9");
  await expect(mixture.locator("output")).toHaveText("8,9 g");
  await expect(mixture).toContainText("Zn 8,9 g + Mg 0,0 g → H₂ 0,137 mol");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test("circle playback rounds angles from the minimum, as the keyboard slider does", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 850 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./#/lesson?id=tyt-geo-cember-aci-040");
  const figure = page.locator('.guide-section figure[data-section-figure="Çevre açı yayın yarısıdır"]');
  await expect(figure.locator("output")).toHaveText("210°");
  await figure.getByRole("button", { name: "Oynat", exact: true }).click();
  const displayed = await figure.locator("output").evaluate((output) => new Promise<number[]>((resolve) => {
    const values = new Set<number>();
    const deadline = performance.now() + 1200;
    const sample = (now: number) => {
      values.add(Number.parseInt(output.textContent ?? "", 10));
      if (now < deadline) requestAnimationFrame(sample);
      else resolve([...values]);
    };
    requestAnimationFrame(sample);
  }));
  expect(displayed.length).toBeGreaterThan(2);
  expect(displayed.every((value) => value >= 70 && value <= 290 && (value - 70) % 20 === 0)).toBe(true);
  await figure.getByRole("button", { name: "Durdur", exact: true }).click();
  const slider = figure.getByRole("slider");
  await slider.press("Home");
  await expect(figure.locator("output")).toHaveText("70°");
  await slider.press("ArrowRight");
  await expect(figure.locator("output")).toHaveText("90°");
});
