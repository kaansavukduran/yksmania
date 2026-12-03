import { expect, it } from "vitest";
import { clockBefore, firstTargetDay, overlapWindow, scheduleRemainder, weeklyMath, weeklyScience } from "../src/learning/weeklyTime";

it("tests all seven consecutive three-day windows against the 31-day totals", () => {
  expect([weeklyMath, weeklyScience]).toEqual([4, 5]);
  const totals = Array.from({ length: 7 }, (_, index) => {
    const days = scheduleRemainder(index);
    return [days.reduce((sum, day) => sum + day.math, 16), days.reduce((sum, day) => sum + day.science, 20)];
  });
  expect(totals).toEqual([[19,22], [17,23], [17,22], [17,22], [17,22], [19,21], [18,23]]);
});

it("checks equality and overshoot on the first target day", () => {
  const friday = firstTargetDay(4, 63);
  const monday = firstTargetDay(0, 63);
  expect(friday.slice(-2).map(({ day, total }) => [day.name, total])).toEqual([["Cuma", 54], ["Cumartesi", 63]]);
  expect(monday.slice(-2).map(({ day, total }) => [day.name, total])).toEqual([["Salı", 60], ["Çarşamba", 66]]);
});

it("keeps the correct day at midnight and after a full week", () => {
  expect(clockBefore(0)).toMatchObject({ day: { name: "Perşembe" }, dayOffset: 0, time: "08:20" });
  expect(clockBefore(10.75)).toMatchObject({ day: { name: "Çarşamba" }, dayOffset: -1, time: "21:35" });
  expect(clockBefore(168)).toMatchObject({ day: { name: "Perşembe" }, dayOffset: -7, time: "08:20" });
});

it("distinguishes equal overlaps using the time a task runs alone", () => {
  expect(overlapWindow(-12)).toMatchObject({ alone: 12, all: 12, elapsed: 40 });
  expect(overlapWindow(16)).toMatchObject({ alone: 28, all: 12, elapsed: 48 });
});
