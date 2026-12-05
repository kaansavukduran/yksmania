import { expect, test, type Locator } from "@playwright/test";
import { enderunLibraryPhoto } from "../../src/learning/ottomanEnderunPhoto";
import { expectWholeWords, learning, openCourse, prepare, storage } from "./helpers/revisedCourse";

test("reads the licensed library photo and the education record in both offline readers", async ({ page, context }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  await openCourse(page, { lesson: "sultan-osmanli-merkez-teskilati", search: "Sultan ve Osmanlı Merkez Teşkilatı" });
  const before = learning(await storage(page));
  await context.setOffline(true);

  const photo = enderunLibraryPhoto;
  const checkPhoto = async (scope: Locator) => {
    const control = scope.getByRole("button", { name: `${photo.figure.title}: görseli büyüt`, exact: true });
    await control.scrollIntoViewIfNeeded();
    const image = control.getByRole("img");
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => [element.naturalWidth, element.naturalHeight]))
      .toEqual([photo.figure.width, photo.figure.height]);
    await expect(image).toHaveAttribute("alt", photo.figure.alt);
    const credit = scope.getByRole("link", { name: photo.credit, exact: true });
    await expect(credit).toHaveAttribute("href", photo.url);
    const licence = credit.locator("xpath=following-sibling::a[1]");
    await expect(licence).toHaveText(photo.licence.label);
    await expect(licence).toHaveAttribute("href", photo.licence.url);
    return control;
  };

  for (const [reader, route] of [
    [".guide-section", "lesson?id=sultan-osmanli-merkez-teskilati"],
    [".cheat-section", "cheatsheets?topic=detail-237"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const imageButton = page.getByRole("button", { name: `${photo.figure.title}: görseli büyüt`, exact: true });
    const section = page.locator(reader).filter({ has: imageButton });
    const control = await checkPhoto(section);
    await control.press("Enter");
    await expect(page.getByRole("dialog", { name: photo.figure.title, exact: true }).getByRole("img")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(control).toBeFocused();
    const table = section.getByRole("table");
    await expect(table.getByRole("row", { name: /Enderun İç hizmet ve yönetici eğitimi/ })).toBeVisible();
    await expect(table.getByRole("row", { name: /Kitaplık Kitapların tutulduğu ayrı yapı/ })).toBeVisible();
    await expectWholeWords(table);

    const example = page.locator(".worked-example").filter({ hasText: "Fotoğrafın gösterdiği ile kurum kaydını ayır" });
    await example.locator(":scope > summary").press("Enter");
    await expect(example.getByRole("button", { name: `${photo.figure.title}: görseli büyüt`, exact: true })).not.toBeVisible();
    if (reader === ".cheat-section") {
      await example.locator(".cheat-solution summary").press("Enter");
    } else {
      await example.getByRole("button", { name: "Çözümün tamamını göster", exact: true }).press("Enter");
    }
    await checkPhoto(example);
    await expect(example.locator(".worked-conclusion, .cheat-solution")).toContainText("Kemerler ve giriş fotoğraf kanıtıdır");
  }
  expect(learning(await storage(page))).toEqual(before);
});
