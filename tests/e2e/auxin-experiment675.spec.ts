import { expect, test } from "@playwright/test";
import { blueberryAuxinTitle, blueberryControlTitle, blueberryResultsTitle, hormoneExamplesTitle } from "../../src/learning/auxinExperimentEvidence";
import { captureStudyDiagram, learning, prepare, storage } from "./helpers/revisedCourse";

test("compares real auxin treated and control specimens without treating rooting as elongation", async ({ page, context }, info) => {
  test.setTimeout(110_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await context.setOffline(true);
  const before = learning(await storage(page));

  for (const [route, surface] of [
    ["lesson?id=bitki-hormonlari", ".guide-section"],
    ["cheatsheets?topic=detail-351", ".cheat-section"],
  ]) {
    await page.goto(`./#/${route}`);
    for (const [title, key] of [[blueberryControlTitle, "kontrol"], [blueberryAuxinTitle, "iba"]]) {
      const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      const open = section.getByRole("button", { name: `${title}: görseli büyüt`, exact: true });
      await expect.poll(() => open.getByRole("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(900);
      await open.press("Enter");
      const dialog = page.getByRole("dialog", { name: title, exact: true });
      await expect(dialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
      if (surface === ".guide-section") await dialog.screenshot({ path: info.outputPath(`oksin-${key}-320.png`) });
      await page.keyboard.press("Escape");
      await expect(open).toBeFocused();
    }
    const figure = page.locator(`${surface} figure[data-section-figure="${hormoneExamplesTitle}"]`);
    const next = figure.getByRole("button", { name: "İleri", exact: true });
    await expect(figure.getByText(/çeliğinde yeni köklerin oluşmasına/)).toBeVisible();
    for (let step = 0; step < 4; step++) await next.press("Enter");
    await expect(figure.getByText(/etilen bazı meyvelerin olgunlaşmasına/)).toBeVisible();
    if (surface === ".guide-section") await captureStudyDiagram(page, figure.locator("svg"), info.outputPath("hormon-etilen-320.png"));

    const section = page.locator(surface).filter({ has: page.getByRole("heading", { name: blueberryResultsTitle, exact: true }) });
    const table = section.getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(4);
    const rowHeading = page.getByRole("rowheader", { name: "Ortalama kök uzunluğu", exact: true });
    const lengthResult = table.getByRole("row").filter({ has: rowHeading }).getByRole("cell", { name: /anlamlı bir fark gösterilemedi/ });
    await expect(lengthResult).toBeVisible();
    expect((await lengthResult.getAttribute("headers"))?.split(" ")).toContain(await rowHeading.getAttribute("id"));
  }

  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  expect(learning(await storage(page))).toEqual(before);
});

test("closing one photograph leaves keyboard focus on the next photograph", async ({ page, context }) => {
  await prepare(page, true);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=bitki-hormonlari");
  const first = page.getByRole("button", { name: `${blueberryControlTitle}: görseli büyüt`, exact: true });
  const next = page.getByRole("button", { name: `${blueberryAuxinTitle}: görseli büyüt`, exact: true });
  await first.press("Enter");
  const firstDialog = page.getByRole("dialog", { name: blueberryControlTitle, exact: true });
  await expect(firstDialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();

  const nextRetainedFocus = await next.evaluate((button, previousTitle) => {
    const dialog = [...document.querySelectorAll<HTMLDialogElement>("dialog[open]")]
      .find((element) => element.getAttribute("aria-label") === previousTitle);
    if (!dialog) throw new Error("The first photograph is not open");
    return new Promise<boolean>((resolve) => {
      dialog.addEventListener("close", () => {
        queueMicrotask(() => resolve(document.activeElement === button));
      }, { once: true });
      dialog.close();
      (button as HTMLButtonElement).focus({ preventScroll: true });
    });
  }, blueberryControlTitle);
  expect(nextRetainedFocus).toBe(true);

  await page.keyboard.press("Enter");
  const secondDialog = page.getByRole("dialog", { name: blueberryAuxinTitle, exact: true });
  await expect(secondDialog.getByRole("button", { name: "Kapat", exact: true })).toBeFocused();
  await expect(firstDialog).toHaveCount(0);
  await secondDialog.getByRole("button", { name: "Görseli büyüt", exact: true }).press("Enter");
  await expect(secondDialog.getByLabel("Görsel yakınlaştırması")).toHaveText("%150");
  await page.keyboard.press("Escape");
  await expect(next).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(secondDialog.getByLabel("Görsel yakınlaştırması")).toHaveText("%100");
});
