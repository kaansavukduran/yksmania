import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { xp } from "../../src/domain/scheduler";
import { dilutionCylinderTitle } from "../../src/learning/dilutionCylinder";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("Aynı etanolle son hacmi seç · çevrimdışı dersten çözümlü kâğıda", async ({
  page,
  context,
}) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await prepare(page, true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=cozelti-derisimi");
  await page
    .getByText("Araçlar ve içindekiler", { exact: true })
    .press("Enter");
  const toc = page.locator(".guide-contents details");
  if ((await toc.getAttribute("open")) === null)
    await toc.locator("summary").press("Enter");
  await toc
    .getByRole("button", { name: dilutionCylinderTitle, exact: true })
    .press("Enter");
  const fig = page.locator('.dilution-cylinder[data-mode="try"]');
  const act = (name: string) =>
    fig.getByRole("button", { name, exact: true }).press("Enter");
  const slider = fig.getByRole("slider"),
    status = fig.getByRole("status");
  await expect(
    fig
      .getByRole("rowheader", { name: "Başta saf etanol" })
      .locator("..")
      .getByRole("cell"),
  ).toHaveText(["30 mL", "30 mL"]);
  await act("200 mL");
  await expect(slider).toHaveValue("200");
  await expect(fig.getByRole("button", { name: "200 mL" })).toHaveAttribute("aria-pressed", "true");
  await expect(fig.getByRole("img").first()).toHaveAccessibleName(/B’ninki 200 mL/);
  await slider.press("Home");
  await act("Etiketi kontrol et");
  await expect(status).toContainText("daha derişik");
  await act("25 mL örnekleri karşılaştır");
  await expect(
    fig.getByRole("img", { name: /25 mL örnekte/ }),
  ).toHaveAccessibleName(/B’de 10 mL/);
  await slider.press("End");
  await expect(status).toBeEmpty();
  await expect(
    fig.getByRole("img", { name: /25 mL örnekte/ }),
  ).toHaveAccessibleName(/B’de 2,5 mL/);
  await act("Etiketi kontrol et");
  await expect(status).toContainText("daha seyreltik");
  await slider.press("ArrowLeft");
  await slider.press("ArrowLeft");
  await expect(slider).toHaveAttribute("aria-valuetext", "250 mL");
  await act("Etiketi kontrol et");
  await expect(status).toContainText("Doğru.");
  const audit = async () => {
    expect(
      await page
        .locator(".dilution-cylinder:visible")
        .first()
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    ).toBe(true);
    expect(
      (await page.evaluate(svgLayoutAudit, { scope: ".dilution-cylinder" }))
        .issues,
    ).toEqual([]);
    const axe = await new AxeBuilder({ page })
      .include(".dilution-cylinder")
      .analyze();
    expect(
      axe.violations.filter((x) =>
        ["critical", "serious"].includes(x.impact ?? ""),
      ),
    ).toEqual([]);
  };
  await audit();
  await act("Örnek karşılaştırmasını kapat");
  await expect(fig.getByRole("img")).toHaveCount(1);
  await page.goto("./#/cheatsheets?topic=detail-185");
  const sheet = page.locator('.dilution-cylinder[data-mode="solved"]');
  await expect(sheet.getByRole("img")).toHaveCount(2);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(
    sheet.getByRole("img", { name: /25 mL örnekte/ }),
  ).toHaveAccessibleName(/B’de 5 mL/);
  await expect(sheet.locator("input,button")).toHaveCount(0);
  await audit();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
