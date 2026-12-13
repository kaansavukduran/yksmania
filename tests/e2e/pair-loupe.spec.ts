import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { pairLoupeTitle } from "../../src/learning/pairLoupe";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("Klavyeyle komşu molekülleri ayır, iç bağları çevrimdışı karşılaştır", async ({ page, context }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=zayif-etkilesimler");
  await page.getByText("Araçlar ve içindekiler", { exact: true }).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open") === null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button", { name: pairLoupeTitle, exact: true }).press("Enter");
  const figure = page.locator(".pair-loupe");
  const status = figure.getByRole("status");
  const button = (name: string) => figure.getByRole("button", { name, exact: true });
  const press = (name: string) => button(name).press("Enter");
  const layout = async () => {
    expect(await figure.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    expect((await page.evaluate(svgLayoutAudit, { scope: ".pair-loupe" })).issues).toEqual([]);
  };
  const range = figure.getByRole("slider", { name: /Sağdaki molekülün uzaklığı/ });
  await expect(status).toContainText("Cl–Cl · Apolar kovalent bağ");
  for (const sample of ["Cl₂","HCl"]) {
    await press(sample + " ve " + sample);
    for (const position of ["Molekül içi", "İki molekül arası"]) {
      await press(position);
      const inner = position === "Molekül içi";
      await expect(button(position)).toHaveAttribute("aria-pressed", "true");
      await expect(status).toContainText(sample === "Cl₂"
        ? (inner ? "Cl–Cl · Apolar kovalent bağ" : "Cl···Cl · London çekimi")
        : (inner ? "Cl–H · Polar kovalent bağ" : "H···Cl · Dipol–dipol ve London"));
      await range.press("Home");
      for (const [index, name] of ["Yakın", "Biraz uzak", "Uzak"].entries()) {
        if (index) await range.press("ArrowRight");
        await expect(range).toHaveAttribute("aria-valuetext", name);
        await expect(figure.locator("[data-bond]")).toHaveCount(2);
        await expect(figure.locator("[data-contact]")).toHaveAttribute("x2", String(152 + 48*index));
        await expect(figure.locator("[data-shared]")).toHaveCount(inner ? 1 : 0);
        await expect(status).toContainText(name + " konumda");
        await layout();
      }
    }
  }
  const axe = await new AxeBuilder({ page }).include(".pair-loupe").analyze();
  expect(axe.violations.filter(v => ["serious", "critical"].includes(v.impact ?? ""))).toEqual([]);
  await page.goto("./#/cheatsheets?topic=detail-158");
  await expect(figure.getByRole("img")).toHaveCount(2);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(figure.getByRole("status")).toContainText(["Cl–Cl · Apolar kovalent bağ", "Cl···Cl · London çekimi"]);
  await expect(figure.locator("input, button")).toHaveCount(0);
  await layout();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
