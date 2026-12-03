import { once } from "node:events";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { expect, test } from "@playwright/test";

test("shows one update action in Settings and preserves a saved note after a real worker update", async ({ page, context, baseURL }) => {
  test.setTimeout(100_000);
  if (!baseURL) throw new Error("A built preview is required");
  let newWorker = false;
  const preview = new URL(baseURL);
  const server = createServer(async (request, response) => {
    try {
      const path = new URL(request.url ?? "/", preview).pathname;
      const original = await fetch(new URL(path, preview), { cache: "no-store" });
      const type = original.headers.get("content-type");
      if (type) response.setHeader("content-type", type);
      response.setHeader("cache-control", "no-store");
      response.statusCode = original.status;
      const body = Buffer.from(await original.arrayBuffer());
      // Install a byte-distinct copy of the actual compiled worker. Its caching
      // and skip-waiting behavior are the same as the production build.
      if (newWorker && path === "/sw.js") {
        response.write(body);
        response.end("\n/* Settings update regression fixture */\n");
      } else {
        response.end(body);
      }
    } catch (error) {
      response.statusCode = 502;
      response.end(String(error));
    }
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const root = `http://127.0.0.1:${(server.address() as AddressInfo).port}/`;
  try {
    await page.setViewportSize({ width: 320, height: 850 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(root + "#/lesson?id=sayi-basamaklari");
    await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated", undefined, { timeout: 60_000 });
    const note = "Basamak ve rakam değeri ayrı.";
    await page.locator(".study-notes").getByRole("textbox", { name: "Notun", exact: true }).fill(note);
    await expect(page.locator(".save-status")).toHaveText(/Bu cihazda kaydedildi/);

    newWorker = true;
    await page.evaluate(async () => (await navigator.serviceWorker.getRegistration())?.update());
    const banner = page.locator(".update-banner");
    const update = page.getByRole("button", { name: "Güncelle ve yeniden aç", exact: true });
    await expect(banner.getByRole("button", { name: "Güncelle ve yeniden aç", exact: true })).toBeVisible({ timeout: 30_000 });
    await expect(update).toHaveCount(1);
    await banner.getByRole("button", { name: "Güncellemeler ve hakkında", exact: true }).press("Enter");

    const section = page.getByRole("region", { name: "Güncellemeler ve hakkında", exact: true });
    await expect(section.getByRole("heading", { name: "Güncellemeler ve hakkında", exact: true })).toBeFocused();
    await expect(section.getByRole("status")).toContainText("Yeni sürüm hazır.");
    await expect(update).toHaveCount(1);
    await expect(banner).toHaveCount(0);
    await expect(update).toBeEnabled();
    await Promise.all([page.waitForEvent("load", { timeout: 45_000 }), update.press("Enter")]);
    await page.waitForFunction(async () => !(await navigator.serviceWorker.getRegistration())?.waiting);
    await expect(update).toHaveCount(0);
    await context.setOffline(true);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await page.goto(root + "#/lesson?id=sayi-basamaklari");
    await expect(page.locator(".study-notes").getByRole("textbox", { name: "Notun", exact: true })).toHaveValue(note);
  } finally {
    server.closeAllConnections();
    await new Promise<void>(resolve => server.close(() => resolve()));
  }
});
