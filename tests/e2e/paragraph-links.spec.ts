import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { paragraphLinkTitle } from "../../src/learning/paragraphLinks";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test.use({ storageState: { cookies: [], origins: [] } });

test("moves sentences and tests reference evidence in the offline lesson and its worked sheet", async ({
  page,
  context,
}) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  await page.goto("./#/lesson?id=paragrafta-siralama");
  await page
    .getByText("Araçlar ve içindekiler", { exact: true })
    .press("Enter");
  const contents = page.locator(".guide-contents details");
  if ((await contents.getAttribute("open")) === null)
    await contents.locator("summary").press("Enter");
  await contents
    .getByRole("button", { name: paragraphLinkTitle, exact: true })
    .press("Enter");
  const figure = page
    .locator(`figure[data-section-figure="${paragraphLinkTitle}"]`)
    .first();
  const press = (name: string) =>
    figure.getByRole("button", { name, exact: true }).press("Enter");
  const result = figure.getByRole("status");
  await expect(result).toBeEmpty();
  await press("bir okuma köşesi");
  await press("Seçtiğim bağı kontrol et");
  await expect(result).toContainText("Seçtiğin söz bu gönderimi açıklamıyor");
  await press("kapanış saatini sekizden ona aldı");
  await press("Seçtiğim bağı kontrol et");
  await expect(result).toContainText("2 tanesi kendi dayanağından sonra");
  await press("B cümlesini önceye taşı");
  await expect(result).toContainText("Gönderim önce geldi");
  await expect(figure.getByRole("img")).toHaveAccessibleName(
    /Seçilen söz 2. sırada, gönderim 1. sırada/,
  );
  await press("Son taşımayı geri al");
  await expect(result).toContainText(
    "Tanıtılan söz 1. sırada, gönderim 2. sırada",
  );
  await press("C cümlesini önceye taşı");
  await press("C cümlesini önceye taşı");
  await expect(result).toContainText("2 tanesi kendi dayanağından sonra");
  await expect(figure.getByRole("img")).toHaveAccessibleName(/C, A, B, D/);
  await page
    .getByRole("button", { name: "Bahçede yağmur", exact: true })
    .press("Enter");
  await expect(result).toBeEmpty();
  await press("bir depoya");
  await press("Seçtiğim bağı kontrol et");
  await expect(result).toContainText("oluğun bağlandığı depodur");
  expect(
    await figure.evaluate((node) => node.scrollWidth <= node.clientWidth + 1),
  ).toBe(true);

  const audit = await new AxeBuilder({ page })
    .include(`figure[data-section-figure="${paragraphLinkTitle}"]`)
    .analyze();
  expect(
    audit.violations.filter((issue) =>
      ["serious", "critical"].includes(issue.impact ?? ""),
    ),
  ).toEqual([]);

  await page.goto("./#/cheatsheets?topic=detail-274");
  const sheet = page.locator(
    `.cheat-section figure[data-section-figure="${paragraphLinkTitle}"]`,
  );
  await expect(sheet.getByRole("status")).toContainText(
    "kapanış saatinin sekizden ona alınmasıdır",
  );
  await expect(sheet.getByRole("button")).toHaveCount(0);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(sheet.getByRole("table")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
