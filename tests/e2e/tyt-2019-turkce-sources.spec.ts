import { expect, test } from "@playwright/test";
import { flowSection227 } from "../../src/learning/depth227";
import { learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

test("Türkçe arşivinden doğru sayfaya ulaşır ve bağları çevrimdışı inceler", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  await openCourse(page, {
    lesson: "akisi-bozan-cumle",
    search: "akışı bozan cümle",
    title: "Akışı bozan cümle: çıkar ve bağı denetle",
  });
  const archive = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
  const more = archive.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.click();
  const record = archive.getByRole("listitem").filter({ hasText: /2019 TYT · Türkçe · 21[.] soru/ });
  await expect(record.getByRole("link", { name: "ÖSYM’de soru sayfasını aç (internet)" }))
    .toHaveAttribute("href", "https://dokuman.osym.gov.tr/pdfdokuman/2019/YKS/TSK/tyt_yks_2019_web.pdf#page=8");
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").press("Enter");
  await contents.getByRole("button", { name: flowSection227.title, exact: true }).press("Enter");
  const selector = `[data-section-figure="${flowSection227.title}"]`;
  const model = page.locator(selector).first();
  await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(model).toContainText("öncülsüz söz kalmaz");
  await model.getByRole("button", { name: "İleri", exact: true }).press("Enter");
  await expect(model).toContainText("öncülsüz kalır");
  await page.goto("./#/cheatsheets?topic=detail-273");
  await expect(page.locator(selector).first().getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
