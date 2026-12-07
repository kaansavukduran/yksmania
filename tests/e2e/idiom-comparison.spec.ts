import { expect, test } from "@playwright/test";
import { learning, prepare, storage } from "./helpers/revisedCourse";
import { idiomComparisonTitle, passages } from "../../src/learning/idiomComparison";

test.use({ storageState: { cookies: [], origins: [] } });

test("substituting each phrase updates the sentence, participants and consequence offline", async ({page, context}) => {
  test.setTimeout(90000);
  await page.setViewportSize({width:320, height:900});
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);
  await page.goto("./#/lesson?id=deyimler-ve-atasozleri");
  await page.getByText("Araçlar ve içindekiler",{exact:true}).press("Enter");
  const toc=page.locator(".guide-contents details");
  if (await toc.getAttribute("open")===null) await toc.locator("summary").press("Enter");
  await toc.getByRole("button",{name:idiomComparisonTitle,exact:true}).press("Enter");
  const workshop=page.locator(".idiom-comparison");
  for(const p of passages){
    await workshop.getByRole("button",{name:p.title,exact:true}).press("Enter");
    await expect(workshop.getByRole("status")).toContainText(p.kind);
    await workshop.getByRole("button",{name:"Yalın karşılık",exact:true}).press("Enter");
    await expect(workshop.locator(".idiom-readings mark").last()).toHaveText(p.plain);
    await expect(workshop.getByRole("row",{name:/^Seçimin/})).toContainText(p.outcome);
    await expect(workshop.getByRole("status")).toContainText("Olay korundu");
    await workshop.getByRole("button",{name:"Başka bir ifade",exact:true}).press("Enter");
    await expect(workshop.getByRole("row",{name:/^Seçimin/})).toContainText(p.otherOutcome);
    await expect(workshop.getByRole("status")).toContainText(p.difference);
  }
  expect(await workshop.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBe(true);
  await page.goto("./#/cheatsheets?topic=detail-267");
  const sheet=page.locator(".cheat-section .idiom-comparison");
  await page.reload();
  await expect(sheet.getByRole("table")).toBeVisible();
  for(const p of passages) await expect(sheet.getByRole("row",{name:new RegExp(p.idiom)})).toContainText(p.meaning);
  await expect(sheet.getByRole("button")).toHaveCount(0);
  expect(learning(await storage(page))).toEqual(before);
});
