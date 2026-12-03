import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const triangleLesson = "tyt-geo-ucgen-esitsizligi-031";
const prismLesson = "tyt-geo-dik-prizmalar-032";
const triangleTitle = "Yüksekliklerden üçgenin kurulup kurulmadığını denetle";
const prismTitle = "Köşe kesilince kaybolan ve açılan yüzleri say";

test("checks triangle existence and a removed solid corner offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [lesson, question, physical] of [[triangleLesson,32,34],[prismLesson,40,36]] as const) {
    await page.goto(`./#/lesson?id=${lesson}`);
    const panel = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?", exact: true });
    await expect(panel).toBeVisible();
    const more = panel.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.press("Enter");
    const item = panel.locator(".osym-pattern").filter({ hasText: `2024 AYT · Matematik · ${question}. soru` });
    await expect(item.getByRole("link", { name: /ÖSYM’de soru sayfasını aç/ })).toHaveAttribute("href", `https://dokuman.osym.gov.tr/pdfdokuman/2024/YKS/TSK/yks_ayt_2024_kitapcik_ts85k.pdf#page=${physical}`);
  }

  for (const [route, section] of [[`./#/lesson?id=${triangleLesson}`, ".guide-section"], [`./#/cheatsheets?topic=topic-${triangleLesson}`, ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${triangleTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure).toContainText("24 ≥ 17. Üçgen kurulamaz.");
    await figure.getByRole("button", { name: "6 cm", exact: true }).press("Enter");
    await expect(figure).toContainText("12 < 15. Üçgen kurulabilir.");
    await figure.getByRole("button", { name: "24 cm", exact: true }).press("Enter");
    await expect(figure).toContainText("12 ≥ 7,5. Üçgen kurulamaz.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  for (const [route, section] of [[`./#/lesson?id=${prismLesson}`, ".guide-section"], [`./#/cheatsheets?topic=topic-${prismLesson}`, ".cheat-section"]]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${prismTitle}"]`;
    const figure = page.locator(scope);
    await expect(figure).toContainText("Her yatay yüzün kaybı 12 cm².");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await next.press("Enter");
    await expect(figure).toContainText("Parça hacmi 96 cm³, parça yüzeyi 136 cm².");
    await next.press("Enter");
    await expect(figure).toContainText("Dış alan 24 cm² azalır, 360 cm² kalır.");
    await figure.getByRole("button", { name: "Derinlik 2 cm", exact: true }).press("Enter");
    await expect(figure).toContainText("Dış alan 12 cm² azalır, 372 cm² kalır.");
    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
