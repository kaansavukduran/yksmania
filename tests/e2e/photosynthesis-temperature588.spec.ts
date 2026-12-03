import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("compares weak and strong light at the same temperature in offline study", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=fotosentez-hiz-faktorleri", ".guide-section"],
    ["./#/cheatsheets?topic=detail-336", ".cheat-section"],
  ] as const) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="Sıcaklığı değiştirirken iki ışık koşulunu karşılaştır"]`;
    const model = page.locator(scope);
    await expect(model.getByRole("img")).toHaveAccessibleName(/Zayıf ışık eğrisi kesikli/);
    await expect(model).toContainText("20 °C: zayıf ışıkta 20, güçlü ışıkta 44");
    const slider = model.getByRole("slider", { name: /Sıcaklık/ });
    await slider.press("ArrowRight");
    await slider.press("ArrowRight");
    await expect(model).toContainText("30 °C: zayıf ışıkta 23, güçlü ışıkta 76");
    await slider.press("End");
    await expect(model).toContainText("45 °C: zayıf ışıkta 0, güçlü ışıkta 0");
    await slider.press("Home");
    await expect(model).toContainText("0 °C: zayıf ışıkta 10, güçlü ışıkta 10");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    await expect(page.getByText("Aynı sıcaklık artışı iki koşulda aynı sonucu verir mi?", { exact: true }).first()).toBeVisible();
  }

  expect(learning(await storage(page))).toEqual(before);

  await page.goto("./#/academy?id=isigin-durmayan-platosu");
  await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
  const activity = page.locator(".academy-example").filter({ has: page.getByText("Sıcaklığı değiştirirken iki ışık koşulunu karşılaştır", { exact: true }) });
  await activity.locator("summary").press("Enter");
  const figure = activity.getByRole("img");
  await expect(figure).toBeVisible();
  const current = learning(await storage(page));
  await activity.getByRole("slider", { name: /Sıcaklık/ }).press("End");
  await expect(activity).toContainText("45 °C: zayıf ışıkta 0, güçlü ışıkta 0");
  expect(learning(await storage(page))).toEqual(current);
});
