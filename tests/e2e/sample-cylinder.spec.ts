import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { sampleCylinderTitle } from "../../src/learning/sampleCylinder";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("Teraziyi ve seviye farkını oku, iki numunenin özkütlesini karşılaştır", async ({
  page,
  context,
}) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=madde-ozkutle");
  await page
    .getByText("Araçlar ve içindekiler", { exact: true })
    .press("Enter");
  const toc = page.locator(".guide-contents details");
  if ((await toc.getAttribute("open")) === null)
    await toc.locator("summary").press("Enter");
  await toc
    .getByRole("button", { name: sampleCylinderTitle, exact: true })
    .press("Enter");
  const fig = page.locator('.sample-cylinder[data-mode="try"]');
  const read = fig.locator(".cylinder-reading");
  const water = fig.getByRole("img").locator("[data-level]");
  const act = (name: string) =>
    fig.getByRole("button", { name, exact: true }).press("Enter");
  await expect(water).toHaveAttribute("data-level", "40");
  await expect(read).not.toContainText("g/cm³");
  await act("Numuneyi suya batır");
  await expect(water).toHaveAttribute("data-level", "60");
  await expect(read).toContainText("80 ÷ 20 = 4 g/cm³");
  const mass = fig.getByRole("slider", { name: "Numunenin kütlesi" });
  const volume = fig.getByRole("slider", { name: "Numunenin hacmi" });
  await mass.press("ArrowRight");
  await mass.press("ArrowRight");
  await expect(read).toContainText("120 ÷ 20 = 6 g/cm³");
  await expect(read).toContainText("K’den büyük");
  await volume.press("ArrowRight");
  await volume.press("ArrowRight");
  await expect(water).toHaveAttribute("data-level", "70");
  await expect(read).toContainText("120 ÷ 30 = 4 g/cm³");
  await expect(read).toContainText("K ile aynı");
  await act("Başlangıç suyunu oku");
  await expect(read).not.toContainText("120 ÷ 30");
  await expect(water).toHaveAttribute("data-level", "40");
  await act("Yaklaşık 0,91 g/cm³");
  await expect(fig.getByText(/50’yi 55’e böldün/)).toBeVisible();
  await act("2,5 g/cm³");
  await expect(fig.getByText(/Doğru. Seviye 20 mL yükseldi/)).toBeVisible();
  const audit = async () => {
    expect(
      await page
        .locator(".sample-cylinder:visible")
        .first()
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    ).toBe(true);
    expect(
      (await page.evaluate(svgLayoutAudit, { scope: ".sample-cylinder" }))
        .issues,
    ).toEqual([]);
    const axe = await new AxeBuilder({ page })
      .include(".sample-cylinder")
      .analyze();
    expect(
      axe.violations.filter((i) =>
        ["serious", "critical"].includes(i.impact ?? ""),
      ),
    ).toEqual([]);
  };
  await audit();
  await page.goto("./#/cheatsheets?topic=detail-115");
  const sheet = page.locator('.sample-cylinder[data-mode="solved"]');
  await expect(sheet).toContainText("120 ÷ 30 = 4 g/cm³");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveAccessibleName(
    /120 g. Dereceli kap 70 mL/,
  );
  await expect(sheet.locator("input,button")).toHaveCount(0);
  await audit();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
