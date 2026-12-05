import { expect, test } from "@playwright/test";
import {
  ottomanTradePrivilegeExample, ottomanTradePrivilegeSource, ottomanTradePrivilegeTitle,
} from "../../src/learning/ottomanTradePrivilege";
import { captureStudyDiagram, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads the three privilege records and the archive example in both offline readers", async ({ page, context }, info) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await openCourse(page, { lesson: "dunya-gucu-osmanli", search: "Dünya Gücü Osmanlı" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  const stages = [
    ["1517 · Yenileme", "Memlûkler döneminden kalan ticaret ayrıcalıkları yenilendi."],
    ["1535 · Taslak", "metin imzalanmadan kaldı."],
    ["1569 · Düzenleme", "Venedik örneğine göre yeni bir imtiyaz verildi."],
  ];
  for (const [reader, route] of [
    [".guide-section", "lesson?id=dunya-gucu-osmanli"],
    [".cheat-section", "cheatsheets?topic=detail-236"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const selector = `figure[data-section-figure="${ottomanTradePrivilegeTitle}"]`;
    const scope = `${reader} ${selector}`;
    const figure = page.locator(scope);
    const drawing = figure.getByRole("img");
    const steps = figure.getByRole("group", { name: "Şekil adımları", exact: true });
    const next = steps.getByRole("button", { name: "İleri", exact: true });
    const back = steps.getByRole("button", { name: "Geri", exact: true });
    await expect(figure.getByRole("link", { name: "OGM Tarih 10 · Kapitülasyon kayıtları" }))
      .toHaveAttribute("href", ottomanTradePrivilegeSource);
    await expect(back).toBeDisabled();
    for (const [index, [label, result]] of stages.entries()) {
      if (index) await next.press("Enter");
      const mark = drawing.getByText(label, { exact: true });
      await expect(mark).toBeVisible();
      expect(await mark.evaluate((node) => {
        const m = (node as SVGGraphicsElement).getScreenCTM()!;
        return parseFloat(getComputedStyle(node).fontSize) * Math.hypot(m.a, m.b);
      })).toBeGreaterThanOrEqual(11);
      await expect(figure.locator(".sf-readout")).toContainText(result);
      expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true })).toMatchObject({ issues: [] });
    }
    await expect(next).toBeDisabled();
    if (reader === ".guide-section") await captureStudyDiagram(page, drawing, info.outputPath("kapitulasyon-kayitlari.png"));
    await back.press("Enter");
    await expect(figure.locator(".sf-readout")).toContainText(stages[1][1]);

    const example = page.locator(".worked-example").filter({ hasText: ottomanTradePrivilegeExample.title });
    await expect(example).toHaveCount(1);
    await example.locator(":scope > summary").press("Enter");
    await expect(example.getByText(ottomanTradePrivilegeExample.prompt, { exact: true })).toBeVisible();
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
      await expect(example.getByText(
        `Sonuç ve kontrol: ${ottomanTradePrivilegeExample.answer} ${ottomanTradePrivilegeExample.check}`,
        { exact: true },
      )).toBeVisible();
    } else {
      await expect(example.getByText(`Sonuç: ${ottomanTradePrivilegeExample.answer}`, { exact: true })).toHaveCount(0);
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
      await expect(example.getByText(`Sonuç: ${ottomanTradePrivilegeExample.answer}`, { exact: true })).toBeVisible();
    }
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
    if (reader === ".guide-section") {
      const later = page.locator('figure[data-section-figure="1566–1595: büyük gücü sürdürmenin koşulları"]');
      const year = later.getByRole("slider", { name: /Yıl/ });
      await year.press("Home");
      for (let i = 0; i < 3; i++) await year.press("ArrowRight");
      await expect(year).toHaveValue("1569");
      await expect(later.locator(".sf-readout")).toContainText("Fransa’ya Venedik örneğine göre yeni ticari imtiyaz tanındı.");
    }
  }
  expect(learning(await storage(page))).toEqual(before);
});
