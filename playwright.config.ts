import { defineConfig } from "@playwright/test";

const baseURL = process.env.BASE_URL || "http://127.0.0.1:4173";
/*
 * Ders oynatıcısı (sayfa sayfa) artık varsayılan okuma biçimidir. Bu tarihten
 * önce yazılmış tarayıcı testleri bölüm metnini “Tümünü gör” düzeninde okur.
 * Okuma biçimi yalnız cihaz tercihidir (localStorage, öğrenme kaydı değildir);
 * her test bu tercihi “all” olarak açık bir seçim gibi başlar. Varsayılanı
 * deneyen testler `test.use({ storageState: { cookies: [], origins: [] } })`
 * ile temiz profil açar (tests/e2e/lesson-player-f3.spec.ts).
 */
const origin = new URL(baseURL).origin;
const origins = [origin, origin.replace("127.0.0.1", "localhost"), origin.replace("localhost", "127.0.0.1")];
const legacyReading = {
  cookies: [],
  origins: [...new Set(origins)].map((o) => ({
    origin: o,
    localStorage: [{ name: "yksmania.guide.mode", value: "all" }],
  })),
};

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL,
    headless: true,
    storageState: legacyReading,
    // Figür geçişleri ölçümün ortasına denk gelmesin: denetimler azaltılmış
    // hareketle koşar. Hareketi sınayan testler emulateMedia ile kendisi açar.
    contextOptions: { reducedMotion: "reduce" },
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
    },
  },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "npm run preview -- --port 4173 --strictPort",
        url: "http://127.0.0.1:4173",
        // An unrelated old preview must never count as this build's QA.
        // Use BASE_URL explicitly when testing an already running server.
        reuseExistingServer: false,
      },
  reporter: [["list"], ["html", { open: "never" }]],
});
