import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import {
  cellMineralTitle,
  cellWaterTitle,
} from "../../src/learning/leafCellRoles";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
for (const route of [
  { slug: "su-asit-baz-tuz", sheet: "detail-4", title: cellWaterTitle },
  { slug: "mineraller", sheet: "detail-3", title: cellMineralTitle },
]) {
  test(
    route.title + " · klavyeli çevrimdışı hücre kesiti",
    async ({ page, context }) => {
      test.setTimeout(100_000);
      await page.setViewportSize({ width: 320, height: 900 });
      await prepare(page, true);
      const before = await storage(page);
      await context.setOffline(true);
      await page.goto("./#/lesson?id=" + route.slug);
      await page
        .getByText("Araçlar ve içindekiler", { exact: true })
        .press("Enter");
      const toc = page.locator(".guide-contents details");
      if ((await toc.getAttribute("open")) === null)
        await toc.locator("summary").press("Enter");
      await toc
        .getByRole("button", { name: route.title, exact: true })
        .press("Enter");
      const fig = page.locator('.leaf-cell-roles[data-mode="try"]'),
        status = fig.getByRole("status");
      const btn = (name: string) =>
        fig.getByRole("button", { name, exact: true });
      const act = (name: string) => btn(name).press("Enter");
      if (route.slug === "mineraller") {
        await expect(
          fig.getByRole("img", { name: /Bir pigment/ }),
        ).toHaveAccessibleName(/işaret/);
        await act("Demir");
        await expect(status).toContainText("Hemoglobinin");
        await act("Magnezyum");
        await expect(status).toContainText("Doğru.");
        await expect(
          fig.getByRole("img", { name: /Bir pigment/ }),
        ).toHaveAccessibleName(/Eşleşme: Magnezyum/);
        await act("Çekirdek");
        await expect(status).toBeEmpty();
        await expect(btn("Çekirdek")).toHaveAttribute("aria-pressed", "true");
        await act("Fosfat grubu");
        await expect(status).toContainText("komşu nükleotitlerin");
      } else {
        await act("Çözücü ortam sağlama");
        await expect(status).toContainText("Doğru.");
        await act("Merkezî koful");
        await expect(status).toBeEmpty();
        await act("Daha az su");
        await expect(
          fig.getByRole("img", { name: /Daha küçük koful/ }),
        ).toBeVisible();
        await act("Daha fazla su");
        await expect(
          fig.getByRole("img", { name: /Daha büyük koful/ }),
        ).toBeVisible();
        await act("Turgor basıncına katkı");
        await expect(status).toContainText("Doğru.");
      }
      const audit = async () => {
        expect(
          await page
            .locator(".leaf-cell-roles:visible")
            .first()
            .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
        ).toBe(true);
        expect(
          (await page.evaluate(svgLayoutAudit, { scope: ".leaf-cell-roles" }))
            .issues,
        ).toEqual([]);
        const r = await new AxeBuilder({ page })
          .include(".leaf-cell-roles")
          .analyze();
        expect(
          r.violations.filter((x) =>
            ["critical", "serious"].includes(x.impact ?? ""),
          ),
        ).toEqual([]);
      };
      await audit();
      await page.goto("./#/cheatsheets?topic=" + route.sheet);
      const sheet = page.locator('.leaf-cell-roles[data-mode="solved"]');
      await expect(sheet.getByRole("img")).toHaveCount(4);
      expect((await page.reload())?.fromServiceWorker()).toBe(true);
      await expect(sheet.locator("button,input")).toHaveCount(0);
      await expect(sheet.getByRole("img").first()).toBeVisible();
      await audit();
      const after = await storage(page);
      expect(learning(after)).toEqual(learning(before));
      expect(xp(after)).toBe(xp(before));
    },
  );
}
