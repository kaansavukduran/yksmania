import { expect, test } from "@playwright/test";
import { bondFamiliesExampleTitle, bondFamiliesTitle, comparableTransportExampleTitle, comparableTransportTitle } from "../../src/learning/bondsAndMembrane";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const cases = [
  { lesson: "kovalent-bag-polar-apolar", topic: "detail-155", question: 10, sourcePage: 37, title: bondFamiliesTitle, example: bondFamiliesExampleTitle,
    initial: "Zıt yüklü iyonlar birbirini çeker.", changed: "Aynı tür atomlar ortak çifti eşit çeker." },
  { lesson: "hucre-zarinda-madde-alisverisleri", topic: "detail-12", question: 16, sourcePage: 39, title: comparableTransportTitle, example: comparableTransportExampleTitle,
    initial: "Kanal üstten alta 6 → 2.", changed: "Kanal üstten alta 8 → 2." },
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
    if (item.title === bondFamiliesTitle) {
      const table = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: "Ayırt et", exact: true }) });
      await expect(table.getByRole("row", { name: /HF.*Polar kovalent/ })).toBeVisible();
      const forward = model.getByRole("button", { name: "İleri", exact: true });
      await forward.press("Enter");
      await expect(model.getByRole("img")).toContainText("δ⁻");
      await forward.press("Enter");
      await expect(model.getByRole("img")).not.toContainText("δ");
    } else {
      await model.getByRole("slider", { name: "Yoğun taraftaki tanecik sayısı", exact: true }).press("End");
      await expect(model).toContainText("Pompa üstten alta 2 → 8. Bu pompa ATP kullanır.");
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
