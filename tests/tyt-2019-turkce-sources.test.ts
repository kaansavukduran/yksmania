import { expect, it } from "vitest";
import { osymRows } from "../src/learning/osym";

it("matches the 2019 Turkish records to the physical pages and official key", () => {
  const keyByPage = ["BAC", "BEAE", "EBCD", "EBBB", "CABE", "BAA", "DC", "CEA", "CD", "ED", "EC", "DCE", "AD", "DA"];
  const rows = osymRows.filter(({ y, e, test }) => y === 2019 && e === "TYT" && test === "Türkçe");
  expect(rows.map(({ q }) => q)).toEqual(Array.from({ length: 40 }, (_, index) => index + 1));
  expect(rows.map(({ a, physicalPage }) => [a, physicalPage])).toEqual(
    keyByPage.flatMap((key, index) => [...key].map((answer) => [answer, index + 3])),
  );
  expect(rows[20]).toMatchObject({ q: 21, topic: "detail-273", a: "A" });
});
