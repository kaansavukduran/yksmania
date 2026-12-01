export const derivativeSignTitle = "Türev işaretinden artma ve ekstremumu oku";
export const derivativeFrom = -1.5;
export const derivativeTo = 2.5;

export const derivativeSignExamples = [
  {
    label: "Yerel tepe ve çukur",
    formula: "x³ − 3x",
    f: (x: number) => x ** 3 - 3 * x,
    slope: (x: number) => 3 * x ** 2 - 3,
    critical: [-1, 1],
  },
  {
    label: "İşaret değişmeyen yatay teğet",
    formula: "x³",
    f: (x: number) => x ** 3,
    slope: (x: number) => 3 * x ** 2,
    critical: [0],
  },
] as const;

export const derivativeExampleAt = (x: number, mode: number) => {
  const model = derivativeSignExamples[mode];
  return { value: model.f(x), slope: model.slope(x) };
};

const valueFormat = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 3 });
export const derivativeNumber = (value: number) => valueFormat.format(value === 0 ? 0 : value);
