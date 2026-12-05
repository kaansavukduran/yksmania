import { expect, test } from "@playwright/test";
import { fixedReach2024Reference } from "../../src/learning/rightTriangleFixedReachOfficial";
import { learning, prepare, storage } from "./helpers/revisedCourse";

test("uses two drawings for TYT 2024 question 33 and opens the original teaching answer in stages", async ({ page, context }) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  await page.goto("./#/topic?id=topic-tyt-geo-dik-ucgen-031&mode=questions");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  const sourceCard = page.locator(".past-exam-reference").filter({
    has: page.getByRole("heading", { name: fixedReach2024Reference.title, exact: true }),
  });
  const givenFirst = sourceCard.getByRole("figure", { name: "İlk direk ve eğik ölçüm", exact: true });
  const givenSecond = sourceCard.getByRole("figure", { name: "Yükselen direk ve ikinci ölçüm", exact: true });
  const hint = sourceCard.getByRole("figure", { name: "Değişmeyen yatay kenarı belirle", exact: true });
  const stepOne = sourceCard.getByRole("figure", { name: "İlk üçgende açıklığı hesapla", exact: true });
  const stepTwo = sourceCard.getByRole("figure", { name: "Sabit açıklıkla yeni düşey farkı bul", exact: true });
  await expect(givenFirst.getByRole("img")).toHaveAccessibleDescription(/33 cm.*24 cm.*15 cm/);
  await expect(givenSecond.getByRole("img")).toHaveAccessibleDescription(/24 cm.*20 cm/);
  await expect(hint).toHaveCount(0);
  await expect(stepOne).toHaveCount(0);
  await expect(stepTwo).toHaveCount(0);
  await sourceCard.getByText("İpucu", { exact: true }).press("Enter");
  await expect(hint.getByRole("img")).toHaveAccessibleDescription(/Zemindeki parça a/);
  await expect(hint).not.toContainText("12 cm");
  await expect(stepOne).toHaveCount(0);

  await sourceCard.getByRole("button", { name: "Çözümü adım adım aç", exact: true }).press("Enter");
  await expect(stepOne.getByRole("img")).toHaveAccessibleDescription(/9 cm.*15 cm.*12 cm/);
  await expect(stepTwo).toHaveCount(0);
  const next = sourceCard.getByRole("button", { name: "Sonraki çözüm adımı", exact: true });
  await next.press("Enter");
  await expect(stepTwo.getByRole("img")).toHaveAccessibleDescription(/12 cm.*20 cm.*16 cm/);
  await expect(sourceCard.getByRole("math", { name: /uzama 7 santimetredir/ })).toHaveCount(0);
  await next.press("Enter");
  await expect(sourceCard.getByRole("math", { name: /uzama 7 santimetredir/ })).toBeVisible();
  await expect(sourceCard.locator(".worked-conclusion")).toContainText("Direk 7 cm uzadı.");
  await sourceCard.getByRole("button", { name: "Yeniden düşün", exact: true }).press("Enter");
  await expect(stepOne).toHaveCount(0);

  await sourceCard.getByText("Doğrulanmış sınav kaydı", { exact: true }).press("Enter");
  const officialFirst = sourceCard.getByRole("figure", { name: "Resmî kaynak ölçüleri · İlk konum", exact: true });
  const officialSecond = sourceCard.getByRole("figure", { name: "Resmî kaynak ölçüleri · İkinci konum", exact: true });
  await expect(officialFirst.getByRole("img")).toHaveAccessibleDescription(/60 cm.*46 cm.*50 cm.*askı koluna ve yere dik/);
  await expect(officialSecond.getByRole("img")).toHaveAccessibleDescription(/46 cm.*80 cm.*askı koluna ve yere dik/);
  const booklet = "https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_tyt_2024_kitapcik_T24kt.pdf";
  await expect(sourceCard.getByRole("link", { name: "Resmî kaynak kaydı (internet)", exact: true }))
    .toHaveAttribute("href", `${booklet}#page=34`);
  await expect(sourceCard.getByRole("link", { name: "Resmî cevap anahtarı (internet)", exact: true }))
    .toHaveAttribute("href", `${booklet}#page=43`);
  await expect(sourceCard.getByText(/Resmî cevap: C/)).toBeVisible();
  await expect(sourceCard.getByText(/İlk direk 60 cm ve ip 46 cm/)).toBeHidden();
  await sourceCard.getByText("Resmî sorunun çözümü", { exact: true }).press("Enter");
  await expect(sourceCard.getByText(/yatay açıklık 48 cm/)).toBeVisible();
  await expect(sourceCard.getByText(/direk 110 cm.*Uzama 50 cm/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  expect(learning(await storage(page))).toEqual(before);
});
