import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { inspectionCartTitle } from "../../src/learning/inspectionCart";
import { xp } from "../../src/domain/scheduler";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({storageState:{cookies:[],origins:[]}});
async function openCart(page: Page) {
  await page.goto("./#/lesson?id=dogrusal-hareket");
  await page.getByText("Araçlar ve içindekiler",{exact:true}).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open")===null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button",{name:inspectionCartTitle,exact:true}).press("Enter");
  return page.locator(".inspection-cart");
}

test("compares the two crossings from the same instant offline with reduced motion", async ({page,context}) => {
  test.setTimeout(120000);
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.setViewportSize({width:320,height:900});
  await prepare(page,true);
  const before = await storage(page);
  await context.setOffline(true);
  const figure = await openCart(page);
  const button = (name: string) => figure.getByRole("button",{name,exact:true});
  const time = figure.getByRole("slider",{name:"Kaydın zamanı (s)"});
  await expect(button("Kaydı oynat")).toBeDisabled();
  await expect(button("Doğuya geçiş")).toHaveAttribute("aria-pressed","true");
  await button("0,5 s ileri").press("Enter");
  await expect(time).toHaveValue("0.5");
  await time.fill("3");
  const position = figure.getByRole("img",{name:/Konum–zaman grafiği/});
  const velocity = figure.getByRole("img",{name:/Hız–zaman grafiği/});
  await expect(position).toHaveAccessibleName(/t = 3 s, konum = 0 m/);
  await expect(velocity).toHaveAccessibleName(/hız = \+2 m\/s/);
  await button("Batıya geçiş").press("Enter");
  await expect(time).toHaveValue("3");
  await expect(figure.locator("[data-cart-position]")).toHaveAttribute("data-cart-position","0");
  await expect(position).toHaveAccessibleName(/konum = 0 m/);
  await expect(velocity).toHaveAccessibleName(/hız = −2 m\/s/);
  await expect(figure).toContainText("yer değiştirme −6 m, alınan yol 6 m");
  await button("Park hâli").press("Enter");
  await expect(figure).toContainText("t = 3 s · x = +4 m · v = 0 m/s");
  await time.press("End");
  await expect(button("0,5 s ileri")).toBeDisabled();
  await expect(figure).toContainText("t = 6 s · x = +4 m · v = 0 m/s");
  async function audit() {
    expect(await figure.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    expect(await page.evaluate(svgLayoutAudit,{scope:".inspection-cart"})).toMatchObject({issues:[]});
    const report = await new AxeBuilder({page}).include(".inspection-cart").analyze();
    expect(report.violations.filter(v=>v.impact==="serious" || v.impact==="critical")).toEqual([]);
  }
  await audit();

  await page.goto("./#/cheatsheets?topic=detail-116");
  await expect(page.locator(".cheat-section .inspection-cart")).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(figure.getByRole("img")).toHaveCount(3);
  await expect(figure.getByRole("button")).toHaveCount(0);
  await expect(figure.getByRole("slider")).toHaveCount(0);
  await expect(velocity).toHaveAccessibleName(/t = 3 s, hız = −2 m\/s/);
  await expect(figure).toContainText("Yer değiştirme (−2) × 2 = −4 m, alınan yol 4 m");
  await audit();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});

test("plays on request and pauses on a motion preference change, including the last frame", async ({page})=>{
  test.setTimeout(90000);
  await page.emulateMedia({reducedMotion:"no-preference"});
  await prepare(page);
  const f = await openCart(page);
  const time = f.getByRole("slider");
  const play = f.getByRole("button",{name:"Kaydı oynat",exact:true});
  await expect(play).toBeEnabled();
  const epoch = new Date("2026-10-15T12:00:00Z");
  await page.clock.install({time: epoch});
  // Freeze wall time too so browser load cannot advance the film between actions.
  await page.clock.pauseAt(new Date(epoch.getTime()+10000));
  await page.clock.fastForward(1200);
  await expect(time).toHaveValue("0");
  await play.click();
  await page.clock.fastForward(1100);
  await expect(time).toHaveValue("1");
  const speed = f.getByRole("button",{name:"2×",exact:true});
  await speed.click();
  await expect(speed).toHaveAttribute("aria-pressed","true");
  await page.clock.fastForward(1000);
  await expect(time).toHaveValue("3");
  await expect(f.locator("[data-cart-position]")).toHaveAttribute("data-cart-position","0");
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(play).toBeDisabled();
  const frozen = await time.inputValue();
  await page.clock.fastForward(1500);
  await expect(time).toHaveValue(frozen);
  await page.emulateMedia({reducedMotion:"no-preference"});
  await time.fill("5.5");
  await play.click();
  await page.clock.fastForward(900);
  await expect(time).toHaveValue("6");
  await expect(f.getByRole("button",{name:"Baştan oynat",exact:true})).toBeEnabled();
  await page.clock.fastForward(1200);
  await expect(time).toHaveValue("6");
});
