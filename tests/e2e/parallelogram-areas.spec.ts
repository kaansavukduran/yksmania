import { expect, test } from "@playwright/test";
import { squareFrameExampleTitle, squareFrameTitle } from "../../src/learning/parallelogramAreas";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("kare çerçeve dersi ve paralelkenarın görselli yardımı uygulamadan çevrimdışı açılır", async ({ page, context }, info) => {
  test.setTimeout(75_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  const lesson = "tyt-geo-paralelkenar-ozel-dortgenler-032";
  const topic = `topic-${lesson}`;
  const source = "https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/AYT_01072018.pdf#page=33";
  const lessonUrl = `./#/lesson?id=${lesson}`;
  const selector = `[data-section-figure="${squareFrameTitle}"]`;
  await page.goto(lessonUrl);
  const reference = page.getByRole("region", { name: "AYT’de bu ortak konu nasıl soruldu?" });
  const more = reference.getByRole("button", { name: /Tümünü göster/ });
  if (await more.isVisible()) await more.click();
  await expect(reference.locator(`a[href="${source}"]`)).toBeVisible();
  const contents = page.locator(".guide-contents details");
  if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
  await contents.getByRole("button", { name: squareFrameTitle, exact: true }).click();
  const model = page.locator(selector).first();
  await expect(model).toContainText("Alan kaybı 13 birim².");
  const drop = model.getByRole("slider", { name: "Düşey kayma", exact: true });
  await drop.press("Home");
  await expect(model).toContainText("Alan kaybı 0 birim².");
  await drop.press("End");
  await expect(model).toContainText("Alan kaybı 104 birim².");
  expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
  const diagram = model.getByRole("img");
  await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await diagram.screenshot({ path: info.outputPath("kare-cerceve-320.png") });

  await page.goto(`./#/cheatsheets?topic=${topic}`);
  const example = page.locator(".worked-example").filter({ hasText: squareFrameExampleTitle });
  await example.locator(":scope > summary").press("Enter");
  await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
  await expect(example.locator(selector).getByRole("img")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);

  await page.goto(lessonUrl);
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  const check = page.getByRole("button", { name: "Cevabı kontrol et", exact: true });
  const nextQuestion = page.getByRole("button", { name: "Sonraki soru", exact: true });
  for (let i = 0; i < 2; i++) {
    await page.locator(".answer-options .answer").first().click();
    await check.click();
    await nextQuestion.click();
  }
  const stem = page.getByRole("figure", { name: "Paralelkenarın tabanı ve dik yüksekliği", exact: true });
  const hint = page.getByRole("figure", { name: "Yüksekliği tabana dik olarak eşleştir", exact: true });
  const solved = page.getByRole("figure", { name: "Köşegen alanı ikiye ayırır", exact: true });
  await expect(stem.locator("svg text")).toHaveText(["12", "7"]);
  const bounds = await stem.locator("svg").evaluate((image: SVGSVGElement) => {
    const view = image.viewBox.baseVal;
    return [...image.querySelectorAll("text")].every((label) => {
      const b = label.getBBox();
      return b.x >= view.x && b.y >= view.y && b.x + b.width <= view.x + view.width && b.y + b.height <= view.y + view.height;
    });
  });
  expect(bounds).toBe(true);
  await stem.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await stem.screenshot({ path: info.outputPath("paralelkenar-sorusu-320.png") });
  await expect(hint).toHaveCount(0);
  await expect(solved).toHaveCount(0);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint.getByRole("img")).toHaveAccessibleDescription(/tabana dik ve 7 birim/);
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await expect(solved).toHaveCount(0);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const nextStep = page.getByRole("button", { name: "Sonraki adım", exact: true });
  for (let step = 2; step <= 4; step++) {
    await expect(page.locator(".help-rail button[aria-current='step']")).toHaveAccessibleName(`Adım ${step}`);
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(step);
    await nextStep.press("Enter");
  }
  await expect(solved.getByRole("img")).toHaveAccessibleDescription(/84 birimkare.*42 birimkare/);
  await solved.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
  await solved.screenshot({ path: info.outputPath("paralelkenar-cozumu-320.png") });
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  await page.locator(".answer-options .answer").getByText("84", { exact: true }).click();
  await check.click();
  await expect.poll(async () => (await storage(page)).draft?.responses[2]).toMatchObject({ correct: true, assisted: true });
  const after = await storage(page);
  expect(after.sessions).toEqual(before.sessions);
  expect(after.reviews).toEqual(before.reviews);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
