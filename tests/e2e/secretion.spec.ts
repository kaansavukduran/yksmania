import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { xp } from "../../src/domain/scheduler";
import { secretionTitle } from "../../src/learning/secretion";
test("Salgı proteini · son kaynaşmayı durdur, yeniden başlat, kağıdı aç", async ({
  page,
  context,
}, info) => {
  test.setTimeout(100000);
  await page.setViewportSize({ width: 320, height: 850 });
  await prepare(page);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto(
    "./#/lesson?id=hucre-organelleri&workshop=" +
      encodeURIComponent(secretionTitle),
  );
  const fig = page.locator(".protein-journey");
  const step = fig.getByRole("status");
  const advance = fig.getByRole("button", { name: "İleri", exact: true });
  const star = fig.locator("[data-protein]");
  for (const [i, label] of [
    "Granüllü ER",
    "Taşıma keseciği",
    "Golgi aygıtı",
    "Salgı keseciği",
    "Hücre dışı",
  ].entries()) {
    if (i) await advance.press("Enter");
    await expect(step).toContainText(i + 1 + "/5 · " + label);
    await expect(fig.getByRole("img")).toHaveAccessibleName(new RegExp(label));
    await expect(star).toHaveAttribute(
      "transform",
      [
        "translate(66 62)",
        "translate(145 90)",
        "translate(226 126)",
        "translate(128 192)",
        "translate(128 265)",
      ][i],
    );
  }
  await fig.evaluate((el) =>
    el.scrollIntoView({ block: "start", behavior: "instant" }),
  );
  const heading = fig.locator("figcaption");
  expect(
    await heading.evaluate((el) => {
      const box = el.getBoundingClientRect();
      return el.contains(
        document.elementFromPoint(box.left + 12, box.top + box.height / 2),
      );
    }),
  ).toBe(true);
  await fig.screenshot({ path: info.outputPath("exported.png") });
  const gate = fig.getByRole("button", { name: "Son kaynaşmayı engelle" });
  await gate.press("Space");
  await expect(gate).toHaveAttribute("aria-pressed", "true");
  await expect(step).toContainText("kapalı kaldı");
  await expect(star).toHaveAttribute("transform", "translate(128 192)");
  await fig.screenshot({ path: info.outputPath("blocked.png") });
  await fig.getByRole("button", { name: "Geri", exact: true }).press("Enter");
  await expect(step).toContainText("4/5");
  await advance.press("Enter");
  await expect(gate).toHaveAttribute("aria-pressed", "true");
  await expect(step).toContainText("kapalı kaldı");
  await gate.press("Space");
  await expect(gate).toHaveAttribute("aria-pressed", "false");
  await expect(step).toContainText("ekzositoz");
  await fig.getByRole("button", { name: "Başa dön" }).press("Enter");
  await expect(step).toContainText("1/5");
  const audit = await new AxeBuilder({ page })
    .include(".protein-journey")
    .analyze();
  expect(
    audit.violations.filter((v) =>
      ["serious", "critical"].includes(v.impact ?? ""),
    ),
  ).toEqual([]);
  await page.addStyleTag({ content: "html { font-size:200% !important; }" });
  expect(
    await fig.evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
  await page.goto("./#/cheatsheets?topic=detail-11");
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(fig).toContainText("kapalı kesecikte");
  await expect(fig.locator("button,input")).toHaveCount(0);
  await expect(page.locator(".cell-section")).toBeVisible();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
