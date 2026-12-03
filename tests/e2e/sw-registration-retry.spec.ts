import { expect, test, type Page } from "@playwright/test";
import { storage } from "./helpers/revisedCourse";
import { setThemePreference } from "./helpers/theme";

async function rejectInitialRegistrations(page: Page, failures: number) {
  await page.addInitScript((count) => {
    const state = window as Window & { workerRegistrationAttempts?: number };
    const worker = navigator.serviceWorker;
    const register = worker.register.bind(worker);
    state.workerRegistrationAttempts = 0;
    worker.register = (...args) => {
      const attempt = ++state.workerRegistrationAttempts!;
      return attempt <= count
        ? Promise.reject(new TypeError("Temporary failure fetching sw.js"))
        : register(...args);
    };
  }, failures);
}

const registrationAttempts = (page: Page) => page.evaluate(
  () => (window as Window & { workerRegistrationAttempts?: number }).workerRegistrationAttempts,
);

test("Today reports offline readiness only after the first worker takes control", async ({ page, context }) => {
  const stylesheet = Promise.withResolvers<void>();
  const install = Promise.withResolvers<void>();
  await context.route(/\/assets\/index-[^/]+\.css$/, async (route) => {
    if (route.request().serviceWorker()) {
      install.resolve();
      await stylesheet.promise;
    }
    await route.continue();
  });

  const footer = page.locator(".hero-foot");
  const connection = page.locator(".connection");
  try {
    await page.goto("./#/today");
    await install.promise;
    expect(await page.evaluate(() => navigator.serviceWorker.controller)).toBeNull();
    await expect(footer).toContainText("Çevrimdışı hazırlık tamamlanmadı");
    await expect(connection).toHaveText("Bağlantı var");
    await context.setOffline(true);
    await expect(connection).toHaveText("Bağlantı yok");
    await context.setOffline(false);

    await page.goto("./#/settings");
    await setThemePreference(page, "light");
    await page.getByRole("button", { name: "Bugün", exact: true }).click();
    await expect(footer).toContainText("Çevrimdışı hazırlık tamamlanmadı");
  } finally {
    stylesheet.resolve();
  }

  await expect(footer).toHaveText(/ · Çevrimdışı hazır$/, { timeout: 15_000 });
  expect(await page.evaluate(() => navigator.serviceWorker.controller?.state)).toBe("activated");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(footer).toHaveText(/ · Çevrimdışı hazır$/);
  await expect(connection).toHaveText("Çevrimdışı çalışıyor");
  expect((await storage(page)).settings.theme).toBe("light");
});

test("a failed initial worker registration recovers without reloading the app", async ({ page, context }) => {
  await rejectInitialRegistrations(page, 1);
  const originalNavigation = await page.goto("./#/settings");
  expect(originalNavigation?.fromServiceWorker()).toBe(false);
  await setThemePreference(page, "light");
  await expect.poll(() => registrationAttempts(page)).toBe(2);
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  const before = await storage(page);
  expect(before.settings.theme).toBe("light");
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.getByText("ÖSYM Mania bir Fragaria Interactive projesidir.", { exact: true })).toBeVisible();
  expect((await storage(page)).settings.theme).toBe("light");
});

test("persistent worker registration failure ends after two retries", async ({ page }) => {
  await rejectInitialRegistrations(page, 99);
  await page.goto("./#/settings");
  await expect.poll(() => registrationAttempts(page)).toBe(3);
  await page.waitForTimeout(1500);
  expect(await registrationAttempts(page)).toBe(3);
  expect(await page.evaluate(() => navigator.serviceWorker.controller)).toBeNull();
  await setThemePreference(page, "light");
  expect((await storage(page)).settings.theme).toBe("light");
});

// Bir önbellek dosyası ilk kurulumda kalıcı hata verirse işçi "redundant" olur ve
// register() başarılı göründüğü için kayıt hatası tetiklenmez. Sayfa yenilenmeden
// aynı oturumda yeniden kurulum denenmeli.
test("a failed first install recovers on the same page without reloading", async ({ page, context }) => {
  let failures = 0;
  await context.route(/\/assets\/index-[^/]+\.css$/, async (route) => {
    const fromWorker = route.request().serviceWorker() !== null;
    if (fromWorker && failures < 1) {
      failures++;
      await route.fulfill({ status: 404, body: "" });
      return;
    }
    await route.continue();
  });
  const originalNavigation = await page.goto("./#/settings");
  expect(originalNavigation?.fromServiceWorker()).toBe(false);
  await setThemePreference(page, "light");
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  expect(failures).toBe(1);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.getByText("ÖSYM Mania bir Fragaria Interactive projesidir.", { exact: true })).toBeVisible();
  expect((await storage(page)).settings.theme).toBe("light");
});

test("a persistently failing install stops after two same-page retries and the app keeps saving", async ({ page, context }) => {
  test.setTimeout(90_000);
  let installs = 0;
  await context.route(/\/assets\/index-[^/]+\.css$/, async (route) => {
    if (route.request().serviceWorker() === null) return route.continue();
    installs++;
    await route.fulfill({ status: 404, body: "" });
  });
  await page.goto("./#/settings");
  // Each attempt starts a full precache install before the missing stylesheet
  // fails; on shared CI runners three attempts can take longer than 5 s.
  await expect.poll(() => installs, { timeout: 30_000 }).toBe(3);
  await page.waitForTimeout(2500);
  expect(installs).toBe(3);
  expect(await page.evaluate(() => navigator.serviceWorker.controller)).toBeNull();
  await setThemePreference(page, "light");
  expect((await storage(page)).settings.theme).toBe("light");
});

test("the first install recovers if it fails before registration is reported", async ({ page, context }) => {
  test.setTimeout(45_000);
  let failures = 0;
  await context.route(/\/assets\/index-[^/]+\.css$/, async (route) => {
    if (route.request().serviceWorker() && failures === 0) {
      failures++;
      await route.fulfill({ status: 404, body: "" });
    } else {
      await route.continue();
    }
  });
  await page.addInitScript(() => {
    const state = window as Window & { workerRegistrationAttempts?: number };
    const workers = navigator.serviceWorker;
    const register = workers.register.bind(workers);
    state.workerRegistrationAttempts = 0;
    workers.register = async (...args) => {
      const first = ++state.workerRegistrationAttempts! === 1;
      const registration = await register(...args);
      const installing = registration.installing;
      if (first && installing) {
        await new Promise<void>((resolve) => {
          const finish = () => {
            if (installing.state === "redundant" || installing.state === "activated") {
              installing.removeEventListener("statechange", finish);
              resolve();
            }
          };
          installing.addEventListener("statechange", finish);
          finish();
        });
      }
      return registration;
    };
  });
  await page.goto("./#/settings");
  await expect.poll(() => registrationAttempts(page), { timeout: 20_000 }).toBe(2);
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === "activated");
  expect(failures).toBe(1);
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(page.getByRole("heading", { name: "Ayarlar", exact: true })).toBeVisible();
});
