import { test, expect } from "@playwright/test";
import { equalSlicesTitle } from "../../src/learning/equalSlices";
import { workshopLink } from "../../src/learning/player/workshops";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test.use({storageState:{cookies:[],origins:[]}});
test("kesit alanlarını üstten görünüş ve kağıtla çevrimdışı karşılaştır",async({page,context})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width:320,height:840});
  await prepare(page,true);
  const initial=learning(await storage(page));
  await context.setOffline(true);
  const id="tyt-geo-silindir-koni-kure-040";
  await page.goto("./"+workshopLink(id,equalSlicesTitle));
  const fig=page.locator(".equal-slices");
  const slider=fig.getByRole("slider");
  await expect(slider).toHaveValue("3");
  await slider.press("Home");
  for (const [h,n] of [25,24,21,16,9,0].entries()) {
    if(h) await slider.press("ArrowRight");
    const area=n?n+"π":"0";
    await expect(fig.getByRole("img")).toHaveAccessibleName(new RegExp("İki alan da "+area+" cm²"));
    await expect(fig.getByRole("status")).toContainText("π × (25 − "+h+"²) = "+area+" cm²");
    const r=await fig.locator('svg circle[cx="78"]').last().getAttribute("r");
    expect(Number(r)).toBeCloseTo(n?11*Math.sqrt(n):1,6);
    // Check the actual painted ring, independent of the legend and model.
    const ring=fig.locator(h===5 ? 'svg circle[cx="242"][fill="none"]' : 'svg path[fill-rule="evenodd"]');
    if (h===5) {
      await expect(ring).toHaveAttribute("fill","none");
      await expect(ring).toHaveAttribute("r","55");
    } else {
      await expect(ring).toHaveAttribute("fill-rule","evenodd");
      const visible = await ring.evaluate(el => Array.from({length:56},(_,i)=>
        (el as SVGGeometryElement).isPointInFill(new DOMPoint(242+i+0.5,197))));
      expect(visible).toEqual(Array.from({length:56},(_,i)=> i>=11*h && i<55));
    }
    expect(await page.evaluate(svgLayoutAudit,{scope:".equal-slices"})).toMatchObject({issues:[]});
  }
  await fig.getByRole("button",{name:"4 cm"}).press("Enter");
  await expect(slider).toHaveValue("4");
  await fig.locator("summary").press("Enter");
  await expect(fig).toContainText("Cavalieri");
  await page.goto("./#/cheatsheets?topic=topic-"+id);
  expect((await page.reload())?.fromServiceWorker()).toBe(true);
  await expect(fig).toContainText("250π/3");
  await expect(slider).toHaveCount(0);
  expect(learning(await storage(page))).toEqual(initial);
});
