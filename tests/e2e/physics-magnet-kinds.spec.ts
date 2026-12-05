import { expect, test } from "@playwright/test";
import { magnetiteLicenceURL, magnetiteTitle, magnetiteURL, magnetKindsExampleTitle, magnetKindsTitle } from "../../src/learning/magnetKinds";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("gerçek mineral fotoğrafı ve bobin kutup çizimi iki okuyucuda çevrimdışı açılır", async ({ page, context }, info) => {
  test.setTimeout(100_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));
  for (const [surface, route] of [
    [".guide-section", "lesson?id=miknatislar-ve-manyetik-alan"],
    [".cheat-section", "cheatsheets?topic=detail-124"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const photoSection = page.locator(surface).filter({ has: page.getByRole("heading", { name: magnetiteTitle, exact: true }) });
    const photo = photoSection.getByRole("figure", { name: magnetiteTitle, exact: true });
    await expect.poll(() => photo.getByRole("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(686);
    await expect(photoSection.getByRole("link", { name: /Rob Lavinsky/ })).toHaveAttribute("href", magnetiteURL);
    await expect(photoSection.getByRole("link", { name: "CC BY-SA 3.0", exact: true })).toHaveAttribute("href", magnetiteLicenceURL);
    const zoom = photo.getByRole("button", { name: `${magnetiteTitle}: görseli büyüt`, exact: true });
    await zoom.press("Enter");
    await expect(page.getByRole("dialog", { name: magnetiteTitle, exact: true }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(zoom).toBeFocused();
    const scope = `${surface} figure[data-section-figure="${magnetKindsTitle}"]`;
    const figure = page.locator(scope);
    const graphic = figure.getByRole("img");
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(graphic.getByText("Çubuk", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, graphic, info.outputPath("kalici-tipler.png"));
    await next.press("Enter");
    await expect(figure.getByText("Bobinin sol ucu S, sağ ucu N.", { exact: true })).toBeVisible();
    await next.press("Enter");
    await expect(figure.getByText("Bobinin sol ucu N, sağ ucu S.", { exact: true })).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, graphic, info.outputPath("bobin-kutup.png"));
    await next.press("Enter");
    await expect(graphic.getByText("Akım kesik", { exact: true })).toBeVisible();
    expect((await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).issues).toEqual([]);
    const example = page.locator(".worked-example").filter({ hasText: magnetKindsExampleTitle });
    await example.locator(":scope > summary").press("Enter");
    const solution = example.locator(`figure[data-section-figure="${magnetKindsExampleTitle}"]`);
    await expect(solution.getByRole("img")).toBeHidden();
    if (surface === ".cheat-section") await example.locator(".cheat-solution summary").press("Enter");
    else await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    await expect(solution.getByText("Bobinin sol ucu S, sağ ucu N.", { exact: true })).toBeVisible();
    await solution.getByRole("button", { name: "İleri", exact: true }).press("Enter");
    await expect(solution.getByText("Akım kesik. İdeal bobinin akımdan doğan alanı sıfır.", { exact: true })).toBeVisible();
  }
  expect(learning(await storage(page))).toEqual(before);
});
