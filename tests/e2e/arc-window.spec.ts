import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { arcWindowTitle } from "../../src/learning/arcWindow";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("C köşesini karşı yaya taşı ve teğet-kiriş örneğini çevrimdışı aç", async ({
  page,
  context,
}) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=tyt-geo-cember-aci-040");
  await page
    .getByText("Araçlar ve içindekiler", { exact: true })
    .press("Enter");
  const toc = page.locator(".guide-contents details");
  if ((await toc.getAttribute("open")) === null)
    await toc.locator("summary").press("Enter");
  await toc
    .getByRole("button", { name: arcWindowTitle, exact: true })
    .press("Enter");
  const figure = page.locator('.arc-window[data-mode="try"]');
  const read = figure.locator(".arc-reading");
  const drawing = figure.getByRole("img");
  const act = (name: string) =>
    figure.getByRole("button", { name, exact: true }).press("Enter");
  const knob = figure.getByRole("slider", { name: "C’nin yaydaki konumu" });
  const mark = drawing.locator("circle").last();
  await expect(read).toContainText("ACB = 120° ÷ 2 = 60°.");
  const initial = await mark.getAttribute("cx");
  await knob.press("End");
  await expect(mark).not.toHaveAttribute("cx", initial!);
  await expect(read).toContainText("ACB = 120° ÷ 2 = 60°.");
  await act("C üst yayda");
  await expect(
    figure.getByRole("button", { name: "C üst yayda" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(drawing.locator("[data-arc]")).toHaveAttribute(
    "data-arc",
    "lower",
  );
  await expect(read).toContainText("ACB = 240° ÷ 2 = 120°.");
  await act("A’daki teğet ışını");
  await expect(drawing.locator("[data-tangent]")).toHaveAttribute(
    "data-tangent",
    "120",
  );
  await act("180°");
  await expect(read).toContainText("ACB = 180° ÷ 2 = 90°.");
  await act("C alt yayda");
  await expect(read).toContainText("ACB = 180° ÷ 2 = 90°.");
  await act("36°");
  await expect(figure.getByText(/36° alttan bakan/)).toBeVisible();
  await act("144°");
  await expect(figure.getByText(/Doğru. Diğer yay/)).toBeVisible();
  const audit = async () => {
    expect(
      await page
        .locator(".arc-window:visible")
        .first()
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    ).toBe(true);
    expect(
      (await page.evaluate(svgLayoutAudit, { scope: ".arc-window" })).issues,
    ).toEqual([]);
    const results = await new AxeBuilder({ page })
      .include(".arc-window")
      .analyze();
    expect(
      results.violations.filter((i) =>
        ["critical", "serious"].includes(i.impact ?? ""),
      ),
    ).toEqual([]);
  };
  await audit();
  await page.goto("./#/cheatsheets?topic=topic-tyt-geo-cember-aci-040");
  const sheet = page.locator('.arc-window[data-mode="solved"]');
  await expect(sheet).toContainText("ACB = 240° ÷ 2 = 120°.");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toHaveAccessibleName(
    /teğet-kiriş açısı 120°/,
  );
  await expect(sheet.locator("input,button")).toHaveCount(0);
  await audit();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
