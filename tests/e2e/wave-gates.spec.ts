import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import {
  waterGatesTitle,
  signalGatesTitle,
} from "../../src/learning/waveGates";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
for (const route of [
  { lesson: "su-dalgalari", sheet: "detail-129", title: waterGatesTitle },
  {
    lesson: "ses-deprem-dalgalari",
    sheet: "detail-130",
    title: signalGatesTitle,
  },
]) {
  test(
    route.title + " · dersten çevrimdışı kâğıda",
    async ({ page, context }) => {
      test.setTimeout(100_000);
      await page.setViewportSize({ width: 320, height: 900 });
      await prepare(page, true);
      const before = await storage(page);
      await context.setOffline(true);
      await page.goto("./#/lesson?id=" + route.lesson);
      await page
        .getByText("Araçlar ve içindekiler", { exact: true })
        .press("Enter");
      const toc = page.locator(".guide-contents details");
      if ((await toc.getAttribute("open")) === null)
        await toc.locator("summary").press("Enter");
      await toc
        .getByRole("button", { name: route.title, exact: true })
        .press("Enter");
      const fig = page.locator('.wave-gates[data-mode="try"]');
      const action = (name: string) =>
        fig.getByRole("button", { name, exact: true }).press("Enter");
      const travel = fig.getByRole("slider");
      if (route.lesson === "su-dalgalari") {
        await travel.press("End");
        await expect(fig.getByRole("img")).toHaveAccessibleName(/4 m uzakta/);
        await expect(fig).toContainText("12,771 s");
        await action("4 cm derinlik");
        await expect(travel).toHaveValue("0");
        await expect(
          fig.getByRole("button", { name: "0,25 Hz", exact: true }),
        ).toHaveAttribute("aria-pressed", "true");
        await action("0,5 Hz");
        await travel.press("End");
        await expect(fig).toContainText("6,386 s");
        await action("Aralık yarıya iner");
      } else {
        await action("20 °C kuru hava");
        await action("440 Hz");
        await travel.press("End");
        await expect(fig.getByRole("img")).toHaveAccessibleName(/10 ms/);
        await action("P dalgası");
        await action("Sıvı katman");
        await travel.press("End");
        await expect(fig.getByRole("img")).toHaveAccessibleName(
          /Geçen süre 8 s/,
        );
        await action("S dalgası");
        await expect(travel).toBeDisabled();
        await expect(fig.getByRole("img")).toHaveAccessibleName(
          /B’de kayıt yok/,
        );
        await action("B’de kayıt oluşmaz");
      }
      await expect(fig.getByRole("status")).toContainText("Doğru.");
      const audit = async () => {
        expect(
          await page
            .locator(".wave-gates:visible")
            .first()
            .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
        ).toBe(true);
        expect(
          (await page.evaluate(svgLayoutAudit, { scope: ".wave-gates" }))
            .issues,
        ).toEqual([]);
        const axe = await new AxeBuilder({ page })
          .include(".wave-gates")
          .analyze();
        expect(
          axe.violations.filter((i) =>
            ["critical", "serious"].includes(i.impact ?? ""),
          ),
        ).toEqual([]);
      };
      await audit();
      await page.goto("./#/cheatsheets?topic=" + route.sheet);
      const sheet = page.locator('.wave-gates[data-mode="solved"]');
      await expect(sheet).toContainText("çözümlü kayıt");
      expect((await page.reload())?.fromServiceWorker()).toBe(true);
      await expect(sheet.getByRole("img").first()).toBeVisible();
      await expect(sheet.locator("input,button")).toHaveCount(0);
      await audit();
      const after = await storage(page);
      expect(learning(after)).toEqual(learning(before));
      expect(xp(after)).toBe(xp(before));
    },
  );
}
