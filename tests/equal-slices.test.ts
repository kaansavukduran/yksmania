import {it, expect} from "vitest";
import {horizontalSlice} from "../src/learning/equalSlices";

it("disk, koni boşluğu ve silindir aynı yükseklikte tabanı tamamlar",()=>{
  for (const [h,n] of [25,24,21,16,9,0].entries()) {
    const s=horizontalSlice(h);
    expect(s.diskRadius**2).toBeCloseTo(n,11);
    expect(Math.hypot(s.diskRadius,h)).toBeCloseTo(5,11);
    expect(s.bore).toBe(h);
    expect(s.ringAreaFactor).toBe(n);
    expect(s.area).toBe(n===0 ? "0" : n+"π");
  }
  for(const bad of [-1,3.5,6,NaN,Infinity]) expect(()=>horizontalSlice(bad)).toThrow(RangeError);
});
