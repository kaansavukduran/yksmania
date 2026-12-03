import { expect, test } from "@playwright/test";
import { floodMapTitle } from "../../src/learning/floodMapLayers";
import { scaleSection231 } from "../../src/learning/depth231";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("examines geographic shapes and flood overlap in both offline subjects", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [id, topic] of [["harita-bilgisi", "detail-76"], ["afetler-risk", "detail-73"]]) {
    for (const [route, root] of [[`./#/lesson?id=${id}`, ".guide-section"], [`./#/cheatsheets?topic=${topic}`, ".cheat-section"]]) {
      await page.goto(route);
      if (id === "harita-bilgisi") {
        const scale = page.locator(`${root} figure[data-section-figure="${scaleSection231.title}"]`);
        await expect(scale.getByRole("img")).toBeVisible();
      }
      const scope = `${root} figure[data-section-figure="${floodMapTitle}"]`;
      const figure = page.locator(scope);
      await expect(figure.getByRole("img")).toBeVisible();
      await expect(figure).toContainText("Üç yapının konumu noktayla gösteriliyor.");
      const next = figure.getByRole("button", { name: "İleri", exact: true });
      await next.press("Enter");
      await expect(figure).toContainText("İki kesik yol çizgisi ve bir akarsu açıldı.");
      await next.press("Enter");
      await expect(figure).toContainText("Alan içinde veya sınırında: Ev.");
      const slider = figure.getByRole("slider", { name: /Taşkın şeridinin yarı genişliği/ });
      await slider.press("End");
      await expect(figure).toContainText("Alan içinde veya sınırında: Ev, Okul.");
      await expect(figure).toContainText("Alanla kesişen yollar: Alt yol.");
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});

test("reads the same layers in the existing geography stories", async ({ context, page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  await context.setOffline(true);
  for (const id of ["harita-fotokopisinin-kucuk-daglari", "risk-kutusunun-iki-tablosu"]) {
    await page.goto(`./#/academy?id=${id}`);
    await page.getByRole("button", { name: "İncelemeye geç", exact: true }).press("Enter");
    const activity = page.locator(".academy-example").filter({ has: page.getByText(floodMapTitle, { exact: true }) });
    await activity.locator("summary").press("Enter");
    await expect(activity.getByRole("img")).toBeVisible();
    const before = learning(await storage(page));
    const next = activity.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await next.press("Enter");
    await expect(activity).toContainText("Alanla kesişen yollar: Alt yol.");
    expect(learning(await storage(page))).toEqual(before);
  }
});
