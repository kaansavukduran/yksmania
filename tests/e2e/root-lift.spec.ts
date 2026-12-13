import { expect, test } from "@playwright/test";
import { xp } from "../../src/domain/scheduler";
import { rootLiftTitle, shiftLiftTitle } from "../../src/learning/rootLift";
import { workshopLink } from "../../src/learning/player/workshops";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({ storageState: { cookies: [], origins: [] } });
test("moves the vertex, keeps exact intercepts and compares both sheets offline", async ({page,context}) => {
  test.setTimeout(90_000);
  await page.setViewportSize({width:320, height:900});
  await page.emulateMedia({reducedMotion:"reduce"});
  await prepare(page,true);
  const before = await storage(page);
  await context.setOffline(true);
  for (const [id, title, topic] of [
    ["ayt-ikinci-dereceden-denklemler",rootLiftTitle,"detail-465"],
    ["ayt-parabol",shiftLiftTitle,"detail-468"],
  ]) {
    await page.goto("./" + workshopLink(id,title));
    const figure = page.locator(".root-lift");
    const svg = figure.getByRole("img");
    const rings = svg.locator("circle");
    const slider = figure.getByRole("slider");
    await expect(rings).toHaveCount(2);
    await figure.getByRole("button", { name:"h = 1", exact:true }).press("Enter");
    await expect(rings.first()).toHaveAttribute("cx","148");
    await expect(rings.last()).toHaveAttribute("cx","276");
    await expect(figure.getByRole("status")).toContainText("x = −1 veya x = 3");
    await slider.press("ArrowRight");
    await expect(svg).toHaveAccessibleName(/1 ± √3/);
    await slider.press("ArrowRight");
    await slider.press("ArrowRight");
    await slider.press("ArrowRight");
    await expect(rings).toHaveCount(1);
    await expect(rings).toHaveAttribute("cx","212");
    await expect(rings).toHaveAttribute("cy","184");
    await expect(figure).toContainText("Çift katlı");
    await slider.press("ArrowRight");
    await expect(rings).toHaveCount(0);
    await expect(figure).toContainText("Gerçek kök yok");
    expect((await page.evaluate(svgLayoutAudit, {scope:".root-lift", explore:false})).issues).toEqual([]);
    expect(await figure.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    await page.goto("./#/cheatsheets?topic=" + topic);
    await expect(figure.getByRole("img")).toHaveCount(2);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    await expect(figure.getByRole("img")).toHaveCount(2);
    await expect(rings).toHaveCount(topic === "detail-465" ? 3 : 4);
    await expect(slider).toHaveCount(0);
  }
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
