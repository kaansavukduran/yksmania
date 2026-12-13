import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { thermalSwitchTitle, twinIceTitle } from "../../src/learning/heatBench";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
for (const route of [
  { lesson: "hal-degisimi", sheet: "detail-121", title: twinIceTitle },
  { lesson: "genlesme", sheet: "detail-120", title: thermalSwitchTitle },
]) {
  test(
    route.title + " · çevrimdışı ders ve çözümlü kağıt",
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
      const fig = page.locator('.heat-bench[data-mode="try"]');
      const act = (name: string) =>
        fig.getByRole("button", { name, exact: true }).press("Enter");
      if (route.lesson === "hal-degisimi") {
        const slider = fig.getByRole("slider", { name: "Deney zamanı" });
        await act("Oynat (4×)");
        await expect
          .poll(async () => Number(await slider.inputValue()))
          .toBeGreaterThan(0);
        await act("Duraklat");
        await act("Başa dön");
        await expect(slider).toHaveValue("0");
        await act("2 saniye ısıt");
        await expect(slider).toHaveValue("2");
        await expect(
          fig.getByRole("row", { name: /10 g/ }).first(),
        ).toContainText("9 g");
        await slider.press("End");
        await expect(fig.getByRole("img")).toHaveAccessibleName(/42. saniyede/);
        await expect(fig.locator(".ice-reading")).toContainText(
          "iki kapta da yalnız sıvı",
        );
        await slider.press("ArrowLeft");
        await slider.press("ArrowLeft");
        await expect(fig.locator(".ice-reading")).toContainText(
          "son buz da eridi",
        );
        await act("Süreleri eşit");
        await expect(
          fig.getByText(/Erime sıcaklığının eşit olması/),
        ).toBeVisible();
        await act("Daha ağır olanın");
        await expect(fig.getByText(/Doğru. Eşit zamanda/)).toBeVisible();
      } else {
        const graph = fig.getByRole("img");
        await expect(graph).toHaveAccessibleName(/kontağa değiyor/);
        await act("Şeridi ısıt");
        await expect(graph).toHaveAccessibleName(/uç aşağıda/);
        await expect(fig).toContainText("Kontak açık · akım kesilir");
        await act("Oda sıcaklığına getir");
        await expect(fig).toContainText("Kontak kapalı · akım geçer");
        await act("Evet, ısınan her şerit bükülür");
        await expect(fig.getByText(/İkisi de uzayabilir/)).toBeVisible();
        await act("Hayır, bu fark ortadan kalkardı");
        await expect(fig.getByText(/Doğru. Eşit ve düzgün/)).toBeVisible();
      }
      const audit = async () => {
        expect(
          await page
            .locator(".heat-bench:visible")
            .first()
            .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
        ).toBe(true);
        expect(
          (await page.evaluate(svgLayoutAudit, { scope: ".heat-bench" }))
            .issues,
        ).toEqual([]);
        const axe = await new AxeBuilder({ page })
          .include(".heat-bench")
          .analyze();
        expect(
          axe.violations.filter((i) =>
            ["serious", "critical"].includes(i.impact ?? ""),
          ),
        ).toEqual([]);
      };
      await audit();
      await page.goto("./#/cheatsheets?topic=" + route.sheet);
      const sheet = page.locator('.heat-bench[data-mode="solved"]');
      await expect(sheet).toContainText(
        route.lesson === "hal-degisimi"
          ? "20 g örnekte hâlâ 5 g buz var."
          : "Şerit soğuyup eski biçimine döndüğünde",
      );
      expect((await page.reload())?.fromServiceWorker()).toBe(true);
      await expect(sheet.getByRole("img")).toBeVisible();
      await expect(sheet.locator("input,button")).toHaveCount(0);
      await audit();
      const after = await storage(page);
      expect(learning(after)).toEqual(learning(before));
      expect(xp(after)).toBe(xp(before));
    },
  );
}
