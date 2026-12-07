import { expect, it } from "vitest";
import { buretReading } from "../src/learning/buretWorkshop";

it("relates each measured dose to the flask volume, mole balance and pH at 25 °C", ()=>{
  for (const [v,ph] of [[0,1],[249,3.6981],[250,7],[251,10.3002]]) {
    const r=buretReading(v,"strong");
    expect(r.volume).toBeCloseTo(25+v/10,9);
    expect(r.baseMmol+r.difference).toBeCloseTo(2.5,12);
    expect(r.pH).toBeCloseTo(ph,2);
  }
  const weak=buretReading(250,"weak");
  expect(weak.difference).toBe(0);
  expect(weak.pH).toBeCloseTo(8.72,1);
  expect(buretReading(125,"weak").pH).toBeCloseTo(-Math.log10(1.8e-5),2);
  for(const acid of ["weak","strong"] as const) {
    let previous=-1;
    for(let n=0;n<=500;n++){
      const pH=buretReading(n,acid).pH;
      expect(pH).toBeGreaterThan(previous);
      previous=pH;
    }
  }
  for(const invalid of [-1,501,24.5,NaN]) expect(()=>buretReading(invalid,"strong")).toThrow(RangeError);
});
