import { expect, type Page } from "@playwright/test";
import { captureStudyDiagram } from "./revisedCourse";
import { svgLayoutAudit } from "./svgAudit";

export async function verifyQuickSheetFigure(page: Page, topic: string, title: string, screenshot: string) {
  await page.goto(`./#/cheatsheets?topic=${topic}`);
  const selector = `[data-section-figure="${title}"]`;
  const figure = page.locator(`.cheat-section ${selector}`);
  const graphic = figure.getByRole("img");
  await expect(graphic).toBeVisible();
  const previous = await figure.innerText();
  const next = figure.getByRole("button", { name: "İleri", exact: true });
  const pick = figure.locator("button.sf-pick").first();
  if (await next.isVisible()) await next.press("Enter");
  else if (await pick.isVisible()) await pick.press("Enter");
  else {
    const slider = figure.getByRole("slider");
    const atMaximum = Number(await slider.inputValue()) === Number(await slider.getAttribute("max"));
    await slider.press(atMaximum ? "ArrowLeft" : "ArrowRight");
  }
  await expect.poll(() => figure.innerText()).not.toBe(previous);
  await captureStudyDiagram(page, graphic, screenshot);
  expect.soft((await page.evaluate(svgLayoutAudit, { scope: selector })).issues).toEqual([]);
}
