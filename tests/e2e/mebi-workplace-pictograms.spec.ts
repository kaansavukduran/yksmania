import { expect, test } from "@playwright/test";
import { workplacePictograms, workplacePictogramsSource, workplacePictogramsTitle } from "../../src/learning/workplacePictograms";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

const expectedSha = {
  GHS01: "503f88baf171ada077f931eb2b4198aa11cc9fdae91ad3a679ad7d20d0a532c7",
  GHS02: "19337cb13bf80461b433e850b3d4beff801d683fc824099f9cfd246a29fc762a",
  GHS03: "54d3d85a232cc39be8ecd1d9374db1d03292d916a4c4372e7bd71d6573d448ca",
  GHS04: "91d206592d9450aaec2fa70966e94702203ecf622a80807f8c69de99b10770db",
  GHS05: "1a5c56594f1850569ad97791b6d0ba964ede7d7756782aaccc707e2b6997aede",
  GHS06: "093a5ffea3df0e5743829e1fec5f0b25dc8cfb5ce94b2f87426d0d1acf1390af",
  GHS07: "0067142bd6f826d09674456bf1a57522292661cf7b0fdf4dc24e44533a36c093",
  GHS08: "fb47afaf9fee915d0399bf1180a12cbaeb15c55e4579c566f75d38fd8c0f5737",
  GHS09: "b6fd7ee5db052a65c25120de80da3e2d9b656e305014e157727f0ade051f1184",
} as const;

test("shows the nine public-domain pictograms with their warning context offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=kimya-guvenlik", ".guide-section"],
    ["./#/cheatsheets?topic=detail-142", ".cheat-section"],
  ]) {
    await page.goto(route);
    const scope = `${section} figure[data-section-figure="${workplacePictogramsTitle}"]`;
    const figure = page.locator(scope);
    const rows = page.locator(section).filter({ has: page.getByRole("heading", { name: workplacePictogramsTitle, exact: true }) }).getByRole("row");
    await expect(rows).toHaveCount(10);
    await expect(figure.getByRole("link", { name: "OSHA · Kamu malı piktogramlar", exact: true })).toHaveAttribute("href", workplacePictogramsSource);

    for (const [index, sign] of workplacePictograms.entries()) {
      if (index > 0) await figure.getByRole("button", { name: "İleri", exact: true }).press("Enter");
      const svg = figure.getByRole("img");
      await expect(svg.getByText(sign.code, { exact: true })).toBeVisible();
      await expect(figure).toContainText(sign.meaning);
      await expect(figure).toContainText(sign.shape);
      const image = svg.locator("image");
      await expect(image).toBeVisible();
      const { sha, width, height, black, white, red } = await image.evaluate(async (el) => {
        const href = el.getAttribute("href");
        if (!href) throw new Error("Pictogram has no local image source");
        const response = await fetch(href);
        if (!response.ok) throw new Error("Pictogram could not be loaded offline");
        const body = await response.blob();
        const digest = await crypto.subtle.digest("SHA-256", await body.arrayBuffer());
        const sha = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
        const bitmap = await createImageBitmap(body);
        const { width, height } = bitmap;
        const ctx = new OffscreenCanvas(width, height).getContext("2d")!;
        ctx.drawImage(bitmap, 0, 0);
        const { data } = ctx.getImageData(0, 0, width, height);
        let black = 0;
        let white = 0;
        let red = 0;
        for (let i = 0; i < data.length; i += 4) {
          const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
          if (r < 65 && g < 65 && b < 65) black += 1;
          if (r > 240 && g > 240 && b > 240) white += 1;
          if (r > 180 && g < 110 && b < 110) red += 1;
        }
        bitmap.close();
        return { sha, width, height, black, white, red };
      });
      expect(sha).toBe(expectedSha[sign.code]);
      expect([width, height]).toEqual([240, 240]);
      expect(black).toBeGreaterThan(300);
      expect(white).toBeGreaterThan(25_000);
      expect(red).toBeGreaterThan(2_000);
    }

    expect(await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true, explore: true })).toMatchObject({ issues: [] });
  }
  expect(learning(await storage(page))).toEqual(before);
});
