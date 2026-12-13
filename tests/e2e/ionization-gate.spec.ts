import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { ionizationGateTitle } from "../../src/learning/ionizationGate";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("İlk iyonlaşma eşiği · periyot, grup ve çevrimdışı ders kâğıdı", async ({
  page,
  context,
}) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=iyonlasma-enerjisi");
  await page
    .getByText("Araçlar ve içindekiler", { exact: true })
    .press("Enter");
  const toc = page.locator(".guide-contents details");
  if ((await toc.getAttribute("open")) === null)
    await toc.locator("summary").press("Enter");
  await toc
    .getByRole("button", { name: ionizationGateTitle, exact: true })
    .press("Enter");
  const fig = page.locator('.ionization-gate[data-mode="try"]');
  const act = (name: string) =>
    fig.getByRole("button", { name, exact: true }).press("Enter");
  const select = fig.getByRole("combobox", { name: "Komşu atomlar" }),
    gauge = fig.getByRole("slider");
  const row = (symbol: string) =>
    fig.getByRole("row").filter({ hasText: "(" + symbol + ")" });
  await select.selectOption({ label: "P → S" });
  await act("İki eşiğin arasına ayarla");
  await expect(gauge).toHaveAttribute("aria-valuetext", "10,42 eV");
  await expect(row("P")).toContainText("Enerji yetersiz");
  await expect(row("S")).toContainText("Mümkün");
  await gauge.press("End");
  await expect(row("P")).toContainText("Mümkün");
  await gauge.press("Home");
  await expect(gauge).toHaveValue("0.01");
  await expect(row("S")).toContainText("Enerji yetersiz");
  await act("2. grupta aşağı");
  await select.selectOption({ label: "Ca → Sr" });
  await act("İki eşiğin arasına ayarla");
  await expect(row("Ca")).toContainText("Enerji yetersiz");
  await expect(row("Sr")).toContainText("Mümkün");
  await act("Yalnız Mg");
  await expect(fig.getByRole("status")).toContainText("Yeniden karşılaştır");
  await act("Yalnız Al");
  await expect(fig.getByRole("status")).toContainText("Doğru.");
  const audit = async () => {
    expect(
      await page
        .locator(".ionization-gate:visible")
        .first()
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    ).toBe(true);
    expect(
      (await page.evaluate(svgLayoutAudit, { scope: ".ionization-gate" }))
        .issues,
    ).toEqual([]);
    const res = await new AxeBuilder({ page })
      .include(".ionization-gate")
      .analyze();
    expect(
      res.violations.filter((x) =>
        ["critical", "serious"].includes(x.impact ?? ""),
      ),
    ).toEqual([]);
  };
  await audit();
  await page.goto("./#/cheatsheets?topic=detail-150");
  const sheet = page.locator('.ionization-gate[data-mode="solved"]');
  await expect(sheet).toContainText("yalnız kükürtten elektron");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toBeVisible();
  await expect(sheet.locator("input,button,select")).toHaveCount(0);
  await audit();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
