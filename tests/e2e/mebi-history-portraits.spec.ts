import { expect, test } from "@playwright/test";
import { chemistryHistoryPortraits } from "../../src/learning/chemistryHistoryPortraits";
import { learning, prepare, storage } from "./helpers/revisedCourse";

const expectedFileHashes = [
  "fd4648235e1bb0ac945f8e21c720213af96b8ca1a74a81903dd4a1b31b00ea35",
  "1e0538a86dfaaf4f65911b15e419aa5ec2d511a1e250d30a72c14929f7be385f",
  "7f857f2f5d227f8b4a9cb75bbb14a0cc5ab887854a6f0696af6af2593f3c9223",
  "0969acc639f24e6cfb74c5a2ef34420b79598f0231a071d13e19280302365b5c",
  "fca3cafe776aba12700f215dfc3bd2248842d18e98a351e90426c593d6c3bc98",
  "db78151c1d40104e39ef5c1ca03d4a2179ac53ea568a80abd0f13f36d9ffb518",
  "5921539680fe71319fa63ff2f83d1357dbaf29a0da3b4357f2a3908b8b4dc198",
];

test("opens all attributed chemistry portraits and their evidence offline", async ({ page, context }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);

  for (const [route, section] of [
    ["./#/lesson?id=simyadan-kimyaya", ".guide-section"],
    ["./#/cheatsheets?topic=detail-139", ".cheat-section"],
  ]) {
    await page.goto(route);
    for (const [index, portrait] of chemistryHistoryPortraits.entries()) {
      const part = page.locator(section).filter({ has: page.getByRole("heading", { name: portrait.name, exact: true }) });
      const figure = part.getByRole("figure", { name: portrait.name, exact: true });
      const picture = figure.getByRole("img", { name: portrait.description });
      await expect.poll(() => picture.evaluate((img: HTMLImageElement) => img.naturalHeight)).toBe(500);
      const sha = await picture.evaluate(async (img: HTMLImageElement) => {
        const response = await fetch(img.currentSrc);
        if (!response.ok) throw new Error("Could not read offline portrait");
        const digest = await crypto.subtle.digest("SHA-256", await response.arrayBuffer());
        return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
      });
      expect(sha).toBe(expectedFileHashes[index]);
      await expect(part.getByRole("link", { name: portrait.credit + " · Boyutlandırılmış WebP", exact: true })).toHaveAttribute("href", portrait.source);
      await expect(part.getByRole("link", { name: portrait.licence.label, exact: true })).toHaveAttribute("href", portrait.licence.url);
      await expect(part).toContainText(portrait.teaching);
    }

    const portrait = chemistryHistoryPortraits[4];
    const open = page.locator(section).getByRole("button", { name: `${portrait.name}: görseli büyüt`, exact: true });
    await open.press("Enter");
    const dialog = page.getByRole("dialog", { name: portrait.name, exact: true });
    await expect(dialog.getByRole("img", { name: portrait.description })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(open).toBeFocused();
  }
  expect(learning(await storage(page))).toEqual(before);
});
