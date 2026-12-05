import { expect, test, type Page } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const lesson = "yazim-kurallari";
const lab = `[data-forge016="${lesson}"]`;
const note = "Yazım kuralını öğrendikten sonra bu nota döneceğim.";

async function interruptLabChunk(page: Page, keepFailing: boolean) {
  const session = await page.context().newCDPSession(page);
  const chunks = new Map<string, string>();
  const failedDocuments = new Set<string>();
  let unblocked: Promise<unknown> = Promise.resolve();
  const restore = () => session.send("Network.setBlockedURLs", { urls: [] });
  session.on("Network.requestWillBeSent", ({ requestId, request, loaderId }) => {
    if (/\/Forge016TurkishLab-[\w-]+\.js$/.test(request.url)) chunks.set(requestId, loaderId);
  });
  session.on("Network.loadingFailed", ({ requestId }) => {
    const document = chunks.get(requestId);
    if (document === undefined) return;
    chunks.delete(requestId);
    failedDocuments.add(document);
    if (!keepFailing && failedDocuments.size === 1) unblocked = restore();
  });
  await session.send("Network.enable");
  await session.send("Network.emulateNetworkConditions", { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
  await expect.poll(() => page.evaluate(() => navigator.onLine)).toBe(false);
  await session.send("Network.setBlockedURLs", { urls: ["*Forge016TurkishLab-*.js"] });
  return {
    failures: () => failedDocuments.size,
    restore: async () => {
      await unblocked;
      await restore();
    },
  };
}

async function openedLesson(page: Page) {
  await prepare(page);
  await page.goto(`./#/lesson?id=${lesson}`);
  await expect(page.locator(lab).locator("[data-model-result]")).toBeVisible();
  await page.getByRole("textbox", { name: "Notun", exact: true }).fill(note);
  await expect(page.locator(".save-status")).toContainText("Bu cihazda kaydedildi");
  return learning(await storage(page));
}

test("önbellekteki modül bir kez kesilirse çevrimdışı ders ve not aynı sayfaya döner", async ({ page, context }) => {
  test.setTimeout(60_000);
  const before = await openedLesson(page);
  await context.setOffline(true);
  const interruption = await interruptLabChunk(page, false);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect.poll(interruption.failures).toBe(1);
  await expect(page.locator(lab).locator("[data-model-result]")).toBeVisible({ timeout: 12000 });
  await expect(page.getByRole("textbox", { name: "Notun", exact: true })).toHaveValue(note);
  expect(learning(await storage(page))).toEqual(before);
  expect(await page.evaluate(() => navigator.onLine)).toBe(false);
  await interruption.restore();
});

test("kesinti sürerse ders görünür kalır ve öğrenci görseli yeniden açabilir", async ({ page, context }) => {
  test.setTimeout(60_000);
  const before = await openedLesson(page);
  await context.setOffline(true);
  const interruption = await interruptLabChunk(page, true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect.poll(interruption.failures).toBe(2);
  await expect(page.getByRole("button", { name: "Görseli yeniden aç", exact: true })).toBeEnabled();
  await expect(page.getByRole("textbox", { name: "Notun", exact: true })).toHaveValue(note);
  expect(await page.evaluate(() => navigator.onLine)).toBe(false);
  expect(await page.evaluate(() => Object.keys(sessionStorage).filter((key) => key.startsWith("yksmania.labLoadRetry.")))).toHaveLength(1);
  await interruption.restore();
  await page.getByRole("button", { name: "Görseli yeniden aç", exact: true }).click();
  await expect(page.locator(lab).locator("[data-model-result]")).toBeVisible({ timeout: 12000 });
  await expect(page.getByRole("textbox", { name: "Notun", exact: true })).toHaveValue(note);
  expect(learning(await storage(page))).toEqual(before);
});
