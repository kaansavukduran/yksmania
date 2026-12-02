import { expect, test } from "@playwright/test";
import { equalShadowsExampleTitle, equalShadowsTitle, layeredFoldExampleTitle, layeredFoldTitle } from "../../src/learning/shadowsAndFolds";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cases = [
  { lesson: "tyt-geo-eslik-benzerlik-031", topic: "topic-tyt-geo-eslik-benzerlik-031", question: 31, sourcePage: 30, title: equalShadowsTitle, example: equalShadowsExampleTitle,
    initial: "Gölge boyları eşit.", changed: "Sol ışık: sağa 8 m. Sağ ışık: sola 2 m." },
  { lesson: "tyt-geo-paralelkenar-ozel-dortgenler-032", topic: "topic-tyt-geo-paralelkenar-ozel-dortgenler-032", question: 34, sourcePage: 31, title: layeredFoldTitle, example: layeredFoldExampleTitle,
    initial: "Önce soldan 3 birim", changed: "Görünen alan 42 birim². Toplam kâğıt alanı 88 birim²." },
];

for (const item of cases) {
  test(`${item.title} çevrimdışı ders ve Kopya Kağıdı’na bağlı`, async ({ page, context }, info) => {
    await page.setViewportSize({ width: 320, height: 850 });
    await prepare(page, true);
    await context.setOffline(true);
    const before = learning(await storage(page));
    await page.goto(`./#/lesson?id=${item.lesson}`);
    const patterns = page.getByRole("region", { name: "ÖSYM bu konuyu nasıl sordu?" });
    const more = patterns.getByRole("button", { name: /Tümünü göster/ });
    if (await more.isVisible()) await more.click();
    const record = patterns.getByRole("listitem").filter({ hasText: new RegExp(`2018 TYT · .* · ${item.question}[.] soru`) });
    await expect(record.locator(`a[href="https://dokuman.osym.gov.tr/pdfdokuman/2018/YKS/TYT_01072018.pdf#page=${item.sourcePage}"]`)).toBeVisible();
    const contents = page.locator(".guide-contents details");
    if (await contents.getAttribute("open") === null) await contents.locator("summary").click();
    await contents.getByRole("button", { name: item.title, exact: true }).click();
    const selector = `[data-section-figure="${item.title}"]`;
    const model = page.locator(selector).first();
    await expect(model).toContainText(item.initial);
    if (item.title === layeredFoldTitle) {
      const forward = model.getByRole("button", { name: "İleri", exact: true });
      await forward.press("Enter");
      await expect(model).toContainText("Sol 3 birimlik şerit iki kat.");
      await forward.press("Enter");
      await expect(model).toContainText("Görünen alan 48 birim².");
      await expect(model.getByRole("img")).toContainText("C · 4 kat");
      await model.getByRole("slider", { name: "Sol katın genişliği (birim)", exact: true }).press("End");
    } else {
      await model.getByRole("slider", { name: "Çubuğun sol lambaya uzaklığı (m)", exact: true }).press("End");
      await expect(model).toContainText("Gölge boyları farklı.");
    }
    await expect(model).toContainText(item.changed);
    expect((await page.evaluate(svgLayoutAudit, { scope: selector, explore: true })).issues).toEqual([]);
    const diagram = model.getByRole("img");
    await diagram.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
    await diagram.screenshot({ path: info.outputPath("model-320.png") });
    await page.goto(`./#/cheatsheets?topic=${item.topic}`);
    const example = page.locator(".worked-example").filter({ hasText: item.example });
    await example.locator(":scope > summary").press("Enter");
    await example.getByText("Çözümü adım adım gör", { exact: true }).press("Enter");
    await expect(example.locator(selector).getByRole("img")).toBeVisible();
    expect(learning(await storage(page))).toEqual(before);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  });
}
