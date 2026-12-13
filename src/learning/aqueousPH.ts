export const ionicProduct25 = 1e-14;
export const aceticKa25 = 1.8e-5;

/**
 * Yük denkliği: [H⁺] + [Na⁺] = [A⁻] + [OH⁻], [A⁻] = Ca·Ka/(Ka + [H⁺]).
 * ka = Infinity kuvvetli asit demektir. log[H⁺] üzerinde ikiye bölme.
 */
export function solvePH(Ca: number, Na: number, ka: number) {
  let lo = -15;
  let hi = 1;
  for (let i = 0; i < 100; i++) {
    const m = (lo + hi) / 2;
    const h = 10 ** m;
    const a = Number.isFinite(ka) ? (Ca * ka) / (ka + h) : Ca;
    const f = h + Na - a - ionicProduct25 / h;
    if (f > 0) hi = m;
    else lo = m;
  }
  return -(lo + hi) / 2;
}
