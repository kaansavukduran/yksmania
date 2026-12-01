import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const lessons = [
  ["kovalent-bag-polar-apolar", "Dipol okunu hangi uca yönelttiğini açıkla", "H–Cl", "= 0,96"],
  ["sindirim-mide", "Zimojenin aktifleşmesiyle proteinin parçalanması ayrı oklar", "Proteinin parçalanması", "Daha küçük peptitler oluşur"],
  ["ayt-fotosentez-tepkimeler", "İki evre birbiriyle bağlantılıdır", "Karbondioksitin bağlanması", "ATP enerji, NADPH indirgeme gücü sağlar"],
  ["ayt-yaprak-yapisi", "Enine kesitte üç doku sistemini yerleştir", "Temel doku", "Palizat ve sünger mezofil fotosentez yapar"],
] as const;

test("four chemistry and biology lesson figures can be stepped through offline without learning credit", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 810 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));

  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [lesson, title, next, result] of lessons) {
    await test.step(lesson, async () => {
      await page.goto(`./#/lesson?id=${lesson}`);
      const reader = page.locator(".guided-reader");
      const contents = reader.locator(".guide-contents details");
      if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
      await reader.getByRole("button", { name: title, exact: true }).click();
      const figure = reader.locator(`[data-section-figure="${title}"]`);
      const drawing = figure.getByRole("img");
      await expect(drawing).toBeVisible();

      const first = await drawing.innerHTML();
      const steps = figure.getByRole("group", { name: "Şekil adımları" });
      await steps.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      await expect(steps).toContainText(next);
      await expect(figure.locator(".sf-readout")).toContainText(result);
      await expect.poll(() => drawing.innerHTML()).not.toBe(first);

      await steps.getByRole("button", { name: "Geri", exact: true }).press("Enter");
      await expect(steps.getByRole("button", { name: "Geri", exact: true })).toBeDisabled();
      await expect.poll(() => drawing.innerHTML()).toBe(first);
    });
  }
  expect(learning(await storage(page))).toEqual(before);
});
