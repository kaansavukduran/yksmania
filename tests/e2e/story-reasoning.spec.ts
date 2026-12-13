import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { xp } from "../../src/domain/scheduler";
import AxeBuilder from "@axe-core/playwright";
for (const [id, expected] of [
  ["bodrumun-eksi-kati", "6 adım → 2"],
  ["kesir-terazisi", "11/12"],
  ["sahap-gumrugunde-sesin-yeri", "Park sabit."],
] as const) {
  test(
    id + " · ipucundan gerekçeye, seçim ve öğrenme kaydı korunur",
    async ({ page, context }, info) => {
      test.setTimeout(100000);
      await page.setViewportSize({ width: 320, height: 860 });
      await prepare(page);
      await context.setOffline(true);
      const before = await storage(page);
      const button = (name: string) =>
        page.getByRole("button", { name, exact: true });
      await page.goto("./#/academy?id=" + id);
      await button("İncelemeye geç").press("Enter");
      await button("Göreve geç").press("Enter");
      const first = page.getByRole("radio").first();
      await first.check();
      const help = page.locator(".story-help");
      await button("İpucu al").press("Enter");
      await expect(help.locator(".story-step")).toBeVisible();
      await expect(help).not.toContainText(expected);
      if (id === "sahap-gumrugunde-sesin-yeri") {
        const choices = help.locator(".story-compare button");
        const labels = await page
          .locator(".academy-answer-text")
          .allTextContents();
        await expect(choices).toHaveText(labels);
        await choices.nth(0).press("Enter");
        await choices.nth(2).press("Enter");
        await expect(help.locator(".story-pair strong")).toHaveText([
          labels[0],
          labels[2],
        ]);
        await expect(help.locator(".story-pair mark")).toHaveCount(2);
        await expect(help.locator(".story-branch")).toHaveCount(0);
      } else await expect(help.locator("svg")).toBeVisible();
      await button("Adım adım çözüm").press("Enter");
      await button("Tüm adımları aç").click();
      await expect(help).toContainText(expected);
      if (id === "sahap-gumrugunde-sesin-yeri") {
        await expect(help.locator(".story-branch strong").last()).toHaveText(
          "Ekin başında ünsüz benzeşmesi",
        );
        await expect(help.locator(".story-branch")).toHaveCount(3);
      } else await expect(help.locator("svg")).toHaveCount(3);
      await expect(first).toBeChecked();
      expect(
        await help.evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
      ).toBe(true);
      await help.screenshot({ path: info.outputPath(id + ".png") });
      const audit = await new AxeBuilder({ page })
        .include(".story-help")
        .analyze();
      expect(
        audit.violations.filter((v) =>
          ["serious", "critical"].includes(v.impact ?? ""),
        ),
      ).toEqual([]);
      const after = await storage(page);
      expect(after.explorations["academy:" + id]).toMatchObject({
        revealed: true,
        assisted: true,
      });
      expect(learning(after)).toEqual(learning(before));
      expect(xp(after)).toBe(xp(before));
    },
  );
}
