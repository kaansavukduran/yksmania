import { expect, test } from "@playwright/test";
import { prepare, storage } from "./helpers/revisedCourse";
import { setThemePreference } from "./helpers/theme";

for (const theme of ["light", "dark", "matrix"] as const) test(`${theme} temada hücre sorusunun verilenlerini, ipucunu ve çözümünü ayrı açar`, async ({ page, context }, info) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await setThemePreference(page, theme);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=hucre-zarinda-madde-alisverisleri");
  await page.getByRole("button", { name: "Sorulara geç", exact: true }).click();
  await page.locator(".answer-options .answer").getByText("Dıştan içe basit difüzyon", { exact: true }).click();
  await page.getByRole("button", { name: "Cevabı kontrol et", exact: true }).click();
  await page.getByRole("button", { name: "Sonraki soru", exact: true }).click();
  const before = await storage(page);
  const stem = page.getByRole("figure", { name: "Zarın iki yanındaki glikoz", exact: true });
  const hint = page.getByRole("figure", { name: "Glikoz için yönü ve yolu ayrı düşün", exact: true });
  const data = page.getByRole("figure", { name: "Glikoz için verilen koşullar", exact: true });
  await expect(data.getByRole("cell", { name: "Glikoza uygun taşıyıcı", exact: true })).toBeVisible();
  const arrows = page.getByRole("figure", { name: "Glikozun gözlenen net yönü", exact: true });
  const conclusion = page.getByRole("figure", { name: "Glikoz için gözlem ve yorum", exact: true });
  await expect(stem.locator("svg text")).toHaveText(["Dış · 6", "İç · 2", "Taşıyıcı"]);
  await expect(stem.locator("circle")).toHaveCount(8);
  await stem.getByRole("img").screenshot({ path: info.outputPath("glikoz-verilen.png") });
  const labelLayoutIssues = await stem.locator("svg").evaluate((element) => {
    const svg = element as SVGSVGElement;
    const { width, height } = svg.viewBox.baseVal;
    const marks = [...svg.querySelectorAll<SVGGraphicsElement>("circle, line")].map((mark) => mark.getBBox());
    const labels = [...svg.querySelectorAll("text")].map((label) => ({ text: label.textContent, box: label.getBBox() }));
    return labels.flatMap(({ text, box }, index) => {
      const description = `${text} (${box.x}, ${box.y}, ${box.width}, ${box.height})`;
      if (box.x < 2 || box.y < 2 || box.x + box.width > width - 2 || box.y + box.height > height - 2) return [`${description} çizimin dışına taşıyor`];
      const overlap = [...marks, ...labels.slice(index + 1).map(({ box }) => box)].some((other) =>
        box.x + box.width + 2 > other.x && other.x + other.width + 2 > box.x &&
        box.y + box.height + 2 > other.y && other.y + other.height + 2 > box.y,
      );
      return overlap ? [`${description} başka bir işaretle kesişiyor`] : [];
    });
  });
  expect(labelLayoutIssues).toEqual([]);
  await expect(hint).toHaveCount(0);
  await expect(conclusion).toHaveCount(0);
  await page.getByRole("button", { name: "İpucu al", exact: true }).press("Enter");
  await expect(hint.getByRole("table")).toBeVisible();
  await expect(hint).not.toContainText("Kolaylaştırılmış difüzyon");
  await expect(conclusion).toHaveCount(0);
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(1);
  await page.getByRole("button", { name: "Adım adım çözüm", exact: true }).press("Enter");
  const next = page.getByRole("button", { name: "Sonraki adım", exact: true });
  for (const step of [2, 3, 4]) {
    await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(step);
    await next.press("Enter");
  }
  await expect(conclusion.getByRole("cell", { name: "Başka bir gradyana eşlenme" })).toBeVisible();
  await expect(arrows.getByRole("img")).toHaveAccessibleDescription(/dıştaki 6 birimden içteki 2 birime/);
  await expect(conclusion.getByRole("table")).toContainText("Başka bir gradyana eşlenme");
  await expect.poll(async () => (await storage(page)).draft?.helpLevel).toBe(5);
  const saved = await storage(page);
  expect(saved.sessions).toEqual(before.sessions);
  expect(saved.reviews).toEqual(before.reviews);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(stem).toBeVisible();
  expect((await storage(page)).draft).toEqual(saved.draft);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});
