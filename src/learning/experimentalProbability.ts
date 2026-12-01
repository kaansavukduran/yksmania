const seeds = [1, 76] as const;

export const trialSeries = seeds.map((seed) => {
  let state: number = seed;
  let heads = 0;
  return Array.from({ length: 100 }, (_, index) => {
    state = (Math.imul(state, 1_664_525) + 1_013_904_223) >>> 0;
    heads += state >>> 31;
    return { throws: index + 1, heads };
  });
});

export const experimentalProbabilityTitle = "Deneysel oran ile teorik olasılığı karşılaştır";
export const percentOfThrows = ({ throws, heads }: { throws: number; heads: number }) => 100 * heads / throws;
const format = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 1 });
export const trialPercent = (row: { throws: number; heads: number }) => format.format(percentOfThrows(row));
