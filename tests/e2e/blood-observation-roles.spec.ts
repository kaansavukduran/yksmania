import { expect, test } from "@playwright/test";
import {
  erythrocyteProfileTitle,
  lymphocyteBloodSmearTitle,
  neutrophilBloodSmearTitle,
  plasmaSerumTitle,
} from "../../src/learning/bloodObservationEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("reads blood smear evidence and compares both red-cell views offline", async ({
  page,
  context,
}, info) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [reader, route] of [
    [".guide-section", "lesson?id=dolasim-kan-doku"],
    [".cheat-section", "cheatsheets?topic=detail-313"],
  ]) {
    await page.goto(`./#/${route}`);
    expect((await page.reload())?.fromServiceWorker()).toBe(true);
    const figure = (title: string) =>
      page.locator(reader).getByRole("figure", { name: title, exact: true });
    const table = figure(plasmaSerumTitle).getByRole("table");
    await expect(
      table.getByRole("row", {
        name: "Plazma Pıhtı oluşması önlenen kan ayrılır. Var",
        exact: true,
      }),
    ).toBeVisible();
    await expect(
      table.getByRole("row", {
        name: "Serum Kan pıhtılaştıktan sonra sıvı alınır. Yok",
        exact: true,
      }),
    ).toBeVisible();
    const fractions = page.locator(reader).getByRole("group", {
      name: "Fibrinojenin nerede kaldığını incele",
    });
    const plasma = fractions.getByRole("button", { name: "Plazma", exact: true });
    const serum = fractions.getByRole("button", { name: "Serum", exact: true });
    await expect(plasma).toHaveAttribute("aria-pressed", "false");
    await plasma.press("Enter");
    await expect(plasma).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText("Örnekte pıhtılaşma önlendiğinde fibrinojen sıvı plazmada kalır.", { exact: true })).toBeVisible();
    await serum.press("Enter");
    await expect(plasma).toHaveAttribute("aria-pressed", "false");
    await expect(serum).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText(/Pıhtı ayrılınca serumda fibrinojen kalmaz/)).toBeVisible();

    for (const [title, sourceID] of [
      [lymphocyteBloodSmearTitle, "18862"],
      [neutrophilBloodSmearTitle, "18910"],
    ]) {
      const node = figure(title).getByRole("img");
      await expect(node).toBeVisible();
      await expect
        .poll(() =>
          node.evaluate((img: HTMLImageElement) => [
            img.naturalWidth,
            img.naturalHeight,
          ]),
        )
        .toEqual([700, 460]);
      await expect(
        page
          .locator(reader)
          .getByRole("link", {
            name: new RegExp(`Public Health Image Library ${sourceID}`),
          }),
      ).toHaveAttribute(
        "href",
        `https://wwwn.cdc.gov/phil/Details.aspx?pid=${sourceID}`,
      );
    }

    const scope = `${reader} figure[data-section-figure="${erythrocyteProfileTitle}"]`;
    const redCell = page.locator(scope);
    const diagram = redCell.getByRole("img");
    await expect(
      diagram.getByText("Açık merkez", { exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
    ).toMatchObject({ issues: [] });
    await redCell
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(
      diagram.getByText("İnce bölge", { exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(svgLayoutAudit, { scope, figuresOnly: true }),
    ).toMatchObject({ issues: [] });
    if (reader === ".guide-section")
      await captureStudyDiagram(
        page,
        diagram,
        info.outputPath("alyuvar-kesiti-320.png"),
      );
  }
  expect(learning(await storage(page))).toEqual(before);
});
