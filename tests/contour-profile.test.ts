import { expect, it } from "vitest";
import { altitude, initialA, initialB, levelPoint, levels, sectionDistance, sectionPoint } from "../src/learning/contourProfile";

it("keeps the same elevation on every contour vertex and preserves height when a section reverses",()=>{
  for(const level of levels){
    for(let degree=0;degree<360;degree+=3) expect(altitude(levelPoint(level,degree*Math.PI/180))).toBeCloseTo(level,9);
  }
  const width=(side:number)=>Math.abs(levelPoint(150,side).x-levelPoint(200,side).x);
  expect(width(Math.PI)).toBeLessThan(width(0));
  for(const b of [initialB,{x:1.1,y:-2.5},initialA]){
    for(let i=0;i<=100;i++){
      const t=i/100;
      expect(altitude(sectionPoint(initialA,b,t))).toBeCloseTo(altitude(sectionPoint(b,initialA,1-t)),9);
    }
  }
  expect(sectionDistance(initialA,initialB)).toBe(4);
  expect(altitude(initialA)).toBe(112.5);
  expect(altitude(initialB)).toBeCloseTo(143.75);
});
