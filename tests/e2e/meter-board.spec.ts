import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { meterBoardTitle } from "../../src/learning/meterBoard";
import { xp } from "../../src/domain/scheduler";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({storageState:{cookies:[],origins:[]}});
test("rewires the same two resistors, moves both meters and reads the worked circuit offline", async ({page,context}) => {
  test.setTimeout(120000);
  await page.setViewportSize({width:320,height:900});
  await prepare(page,true);
  const before = await storage(page);
  await context.setOffline(true);
  await page.goto("./#/lesson?id=elektrik-akimi");
  await page.getByText("Araçlar ve içindekiler",{exact:true}).press("Enter");
  const toc = page.locator(".guide-contents details");
  if (await toc.getAttribute("open")===null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button",{name:meterBoardTitle,exact:true}).press("Enter");
  const figure = page.locator(".meter-board");
  const reading = figure.getByRole("status").locator("strong");
  async function choose(name: string) {
    const button = figure.getByRole("button",{name,exact:true});
    await button.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed","true");
  }
  const configurations = [
    {name:"Seri",current:["10 mA","10 mA","10 mA"],voltage:["4,5 V","1,5 V","3 V"]},
    {name:"Paralel",current:["45 mA","30 mA","15 mA"],voltage:["4,5 V","4,5 V","4,5 V"]},
  ];
  for (const config of configurations) {
    await choose(config.name);
    for (const meter of ["current","voltage"] as const) {
      await choose(meter==="current" ? "Ampermetre" : "Voltmetre");
      const names = [meter==="current" ? "Ana kol" : "Kaynak uçları","R₁ · 150 Ω","R₂ · 300 Ω"];
      for (const [i,target] of names.entries()) {
        await choose(target);
        await expect(reading).toHaveText(config[meter][i]);
        await expect(figure.locator(`[data-measurement="${meter}"]`)).toHaveCount(1);
        expect(await page.evaluate(svgLayoutAudit,{scope:".meter-board"})).toMatchObject({issues:[]});
      }
    }
  }
  async function audit() {
    expect(await figure.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
    const report = await new AxeBuilder({page}).include(".meter-board").analyze();
    expect(report.violations.filter(v=>v.impact==="serious" || v.impact==="critical")).toEqual([]);
  }
  await audit();
  await page.goto("./#/cheatsheets?topic=detail-123");
  await expect(page.locator(".cheat-section .meter-board")).toBeVisible();
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(figure.getByRole("button")).toHaveCount(0);
  await expect(figure.getByRole("img",{name:/Seri bağlantı.*3 V/})).toBeVisible();
  await expect(figure.getByRole("img",{name:/Paralel bağlantı.*15 mA/})).toBeVisible();
  await expect(figure).toContainText("Ana akım 30 + 15 = 45 mA");
  await audit();
  const after = await storage(page);
  expect(learning(after)).toEqual(learning(before));
  expect(xp(after)).toBe(xp(before));
});
