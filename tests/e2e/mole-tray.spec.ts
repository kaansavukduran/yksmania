import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { moleTrayTitle } from "../../src/learning/moleTray";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("Mol cetveli · iki yönlü dönüşüm ve çevrimdışı çözümlü kağıt", async ({
  page,
  context,
}) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=mol-tanecik-iliskisi");
  await page
    .getByText("Araçlar ve içindekiler", { exact: true })
    .press("Enter");
  const toc = page.locator(".guide-contents details");
  if ((await toc.getAttribute("open")) === null)
    await toc.locator("summary").press("Enter");
  await toc
    .getByRole("button", { name: moleTrayTitle, exact: true })
    .press("Enter");
  const fig = page.locator('.mole-tray[data-mode="try"]');
  const act = (name: string) =>
    fig.getByRole("button", { name, exact: true }).press("Enter");
  const row = (name: string) =>
    fig.getByRole("rowheader", { name, exact: true }).locator("..");
  const slider = fig.getByRole("slider");
  await slider.press("Home");
  await expect(fig.getByRole("img")).toHaveAccessibleName(
    /H atomu için 0 bölme/,
  );
  await slider.press("ArrowRight");
  await expect(row("H₂O molekülü")).toContainText("1,50553519 × 10²³");
  await expect(row("H atomu")).toContainText("3,01107038 × 10²³");
  await act("Tanecik sayısından mole");
  await fig.getByRole("combobox").selectOption({ label: "4,51660557 × 10²³" });
  await act("Kalsiyum klorür (CaCl₂)");
  await expect(row("CaCl₂ formül birimi")).toContainText("0,75");
  await expect(row("Cl⁻ iyonu")).toContainText("9,03321114 × 10²³");
  await expect(fig.getByRole("img")).toHaveAccessibleName(
    /Cl⁻ iyonu için 6 bölme/,
  );
  await act("Molden tanecik sayısına");
  await expect(slider).toHaveValue("0.75");
  await act("Oksijen (O₂)");
  await act("1 mol");
  await expect(fig.getByRole("status")).toContainText("Doğru.");
  const audit = async () => {
    expect(
      await page
        .locator(".mole-tray:visible")
        .first()
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    ).toBe(true);
    expect(
      (await page.evaluate(svgLayoutAudit, { scope: ".mole-tray" })).issues,
    ).toEqual([]);
    const result = await new AxeBuilder({ page })
      .include(".mole-tray")
      .analyze();
    expect(
      result.violations.filter((x) =>
        ["critical", "serious"].includes(x.impact ?? ""),
      ),
    ).toEqual([]);
  };
  await audit();
  await page.goto("./#/cheatsheets?topic=detail-172");
  const sheet = page.locator('.mole-tray[data-mode="solved"]');
  await expect(sheet).toContainText("1,5 mol Cl⁻ iyonu");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("img")).toBeVisible();
  await expect(sheet.locator("input,button,select")).toHaveCount(0);
  await audit();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
