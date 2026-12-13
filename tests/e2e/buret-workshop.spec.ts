import { test, expect } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { buretWorkshopTitle } from "../../src/learning/buretWorkshop";

test.use({ storageState:{cookies:[],origins:[]} });
test("the meniscus and curve cross equivalence together, including weak-acid hydrolysis",async({page,context})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width:320,height:860});
  await prepare(page,true);
  const before=learning(await storage(page));
  await context.setOffline(true);
  await page.goto("./#/lesson?id=ayt-titrasyon");
  await page.getByText("Araçlar ve içindekiler",{exact:true}).press("Enter");
  const toc=page.locator(".guide-contents details");
  if(await toc.getAttribute("open")===null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button",{name:buretWorkshopTitle,exact:true}).press("Enter");
  const f=page.locator(".buret-workshop");
  await f.getByRole("button",{name:"24,9 mL’ye getir"}).press("Enter");
  for(const [ml,ph] of [["24,9","3,70"],["25,0","7,00"],["25,1","10,30"]]){
    if(ml!=="24,9") await f.getByRole("button",{name:"0,1 mL ekle"}).press("Enter");
    await expect(f.getByRole("img",{name:new RegExp("menisküsü "+ml)})).toBeVisible();
    await expect(f.getByRole("img",{name:new RegExp(ml+" mL, pH "+ph)})).toBeVisible();
    await expect(f.locator('[aria-live]')).toContainText("pH "+ph);
  }
  await f.getByRole("slider").press("ArrowLeft");
  await f.getByRole("button",{name:"Asetik asit"}).press("Enter");
  await expect(f.locator('[aria-live]')).toContainText("Asetat");
  await expect(f.getByRole("row",{name:/Eklenen baz/})).toContainText("2,500");
  expect(await f.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
  await page.goto("./#/cheatsheets?topic=detail-435");
  const sheet=page.locator(".cheat-section .buret-workshop");
  await expect(sheet.getByRole("img",{name:/25,0 mL, pH 7,00/})).toBeVisible();
  await expect(sheet.getByRole("button")).toHaveCount(0);
  await page.reload();
  await expect(sheet.getByRole("table")).toBeVisible();
  expect(learning(await storage(page))).toEqual(before);
});

test("the voluntary replay holds the same meniscus and pH on either side of equivalence", async ({page}) => {
  test.setTimeout(90000);
  await page.emulateMedia({reducedMotion:"no-preference"});
  await prepare(page);
  await page.goto("./#/lesson?id=ayt-titrasyon");
  await page.getByText("Araçlar ve içindekiler",{exact:true}).click();
  const toc=page.locator(".guide-contents details");
  if (await toc.getAttribute("open")===null) await toc.locator("summary").click();
  await toc.getByRole("button",{name:buretWorkshopTitle,exact:true}).click();
  const figure = page.locator(".buret-workshop");
  const play = figure.getByRole("button",{name:"Hacim değişimini oynat"});
  await expect(play).toBeVisible();
  await page.clock.install();
  await figure.getByRole("button",{name:"24,9 mL’ye getir"}).click();
  await play.click();
  await page.clock.fastForward(1800);
  await expect(figure.getByRole("img",{name:/25,0 mL, pH 7,00/})).toBeVisible();
  await figure.getByRole("button",{name:"Gösterimi duraklat"}).click();
  await page.clock.fastForward(5000);
  await expect(figure.getByRole("img",{name:/menisküsü 25,0 mL/})).toBeVisible();
  await figure.getByRole("combobox",{name:"Gösterim hızı"}).selectOption("2");
  await play.click();
  await page.clock.fastForward(1340);
  await expect(figure.getByRole("img",{name:/25,1 mL, pH 10,30/})).toBeVisible();
  await figure.getByRole("button",{name:"Eşdeğerlikte dur"}).click();
  await page.clock.fastForward(5000);
  await expect(figure.locator("[aria-live]")).toContainText("pH 7,00");
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(play).toHaveCount(0);
  await expect(figure.getByRole("button",{name:"0,1 mL ekle"})).toBeEnabled();
});
