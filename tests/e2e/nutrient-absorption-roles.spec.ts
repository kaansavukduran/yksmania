import { expect, test } from "@playwright/test";
import {
  absorptionVesselTitle,
  chylomicronAssemblyTitle,
} from "../../src/learning/nutrientAbsorptionEvidence";
import {
  captureStudyDiagram,
  learning,
  prepare,
  storage,
} from "./helpers/revisedCourse";
import { svgLayoutAudit } from "./helpers/svgAudit";

test("traces digestive products, capillary routes and chylomicron assembly offline", async ({
  page,
  context,
}, info) => {
  test.setTimeout(130_000);
  await page.setViewportSize({ width: 320, height: 850 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await prepare(page, true);
  const before = learning(await storage(page));
  await context.setOffline(true);

  for (const [surface, enzymesRoute, intestineRoute, pancreasRoute] of [
    [
      ".guide-section",
      "lesson?id=sindirim-enzimler-hormonlar",
      "lesson?id=sindirim-bagirsaklar",
      "lesson?id=sindirim-pankreas",
    ],
    [
      ".cheat-section",
      "cheatsheets?topic=detail-308",
      "cheatsheets?topic=detail-307",
      "cheatsheets?topic=detail-310",
    ],
  ]) {
    const selector = (title: string) =>
      `${surface} figure[data-section-figure="${title}"]`;
    const diagram = (title: string) => page.locator(selector(title));
    const audit = (title: string) =>
      page.evaluate(svgLayoutAudit, {
        scope: selector(title),
        figuresOnly: true,
      });
    const open = async (route: string) => {
      await page.goto(`./#/${route}`);
      expect((await page.reload())?.fromServiceWorker()).toBe(true);
    };

    await open(enzymesRoute);
    const reader = page.locator(surface);
    const carbs = reader
      .getByRole("table")
      .filter({
        has: page.getByRole("columnheader", { name: "Su eklenen besin" }),
      });
    const proteins = reader
      .getByRole("table")
      .filter({ has: page.getByRole("columnheader", { name: "Bağın yeri" }) });
    await expect(carbs.getByRole("row", { name: /Laktoz/ })).toContainText(
      "Glikoz ve galaktoz",
    );
    await expect(carbs.getByRole("row", { name: /Sükroz/ })).toContainText(
      "Glikoz ve fruktoz",
    );
    await expect(
      proteins.getByRole("row", { name: /Protein zincirinde/ }),
    ).toContainText("Pepsin");
    await expect(
      proteins.getByRole("row", { name: /İki amino asit arasında/ }),
    ).toContainText("Dipeptidazlar");

    await open(intestineRoute);
    const route = diagram(absorptionVesselTitle);
    await expect(route.getByRole("img")).toContainText("Kapı toplardamarı");
    await expect(route.getByRole("img")).toContainText("Alt ana toplardamar");
    expect(await audit(absorptionVesselTitle)).toMatchObject({ issues: [] });
    await route
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(route.getByRole("img")).toContainText("Göğüs kanalı");
    await expect(route.getByRole("img")).toContainText("Üst ana toplardamar");
    await expect(route.getByRole("img")).toContainText("Sağ kulakçık");
    expect(await audit(absorptionVesselTitle)).toMatchObject({ issues: [] });

    const assembly = diagram(chylomicronAssemblyTitle);
    await expect(
      assembly.getByRole("img").getByText("Misel", { exact: true }),
    ).toBeVisible();
    expect(await audit(chylomicronAssemblyTitle)).toMatchObject({ issues: [] });
    await assembly
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(
      assembly.getByRole("img").getByText("Şilomikron", { exact: true }),
    ).toBeVisible();
    await expect(assembly).toContainText("apolipoproteinle");
    expect(await audit(chylomicronAssemblyTitle)).toMatchObject({ issues: [] });
    await assembly
      .getByRole("button", { name: "İleri", exact: true })
      .press("Enter");
    await expect(assembly).toContainText("epitelin alt yüzünden çıkar");
    expect(await audit(chylomicronAssemblyTitle)).toMatchObject({ issues: [] });
    if (surface === ".guide-section") {
      await captureStudyDiagram(
        page,
        assembly.getByRole("img"),
        info.outputPath("silomikron-lenf-320.png"),
      );
    }

    await open(pancreasRoute);
    await expect(
      diagram("Nükleazdan son parçalama basamaklarına").getByRole("img"),
    ).toContainText("nükleotit");
  }
  expect(learning(await storage(page))).toEqual(before);
});
