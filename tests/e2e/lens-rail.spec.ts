import { test, expect } from "@playwright/test";
import { prepare,storage,learning } from "./helpers/revisedCourse";
import { lensRailTitle } from "../../src/learning/lensRail";
test.use({storageState:{cookies:[],origins:[]}});
test("object at 2F, at F and inside F has one consistent ray geometry offline",async({page,context})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width:320,height:840});
  await prepare(page,true);
  const before=learning(await storage(page));
  await context.setOffline(true);
  await page.goto("./#/lesson?id=mercekler");
  await page.getByText("Araçlar ve içindekiler",{exact:true}).press("Enter");
  const toc=page.locator(".guide-contents details");
  if(await toc.getAttribute("open")===null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button",{name:lensRailTitle,exact:true}).press("Enter");
  const f=page.locator(".lens-rail");
  for(const [name,result,arrows] of [["20 cm",/Gerçek, ters.*20 cm uzakta.*oranı 1/,1],["10 cm",/paralel.*Sonlu uzaklıkta/,0],["5 cm",/Sanal, düz.*10 cm uzakta.*oranı 2/,1]] as const){
    await f.getByRole("button",{name,exact:true}).press("Enter");
    await expect(f.getByRole("img")).toHaveAccessibleName(result);
    await expect(f.locator('[aria-live]')).toHaveText(result);
    await expect(f.locator("[data-image-arrow]")).toHaveCount(arrows);
  }
  expect(await f.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
  await page.goto("./#/cheatsheets?topic=detail-136");
  const sheet=page.locator(".cheat-section .lens-rail");
  await expect(sheet.getByRole("img")).toHaveAccessibleName(/Sanal, düz/);
  await expect(sheet.getByRole("slider")).toHaveCount(0);
  await page.reload();
  await expect(sheet.getByRole("table")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});
