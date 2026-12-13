export const contourProfileTitle = "Aynı tepeyi haritada, kabartmada ve kesitte oku";
export type TerrainPoint = { x: number; y: number };
export const initialA = { x: -1.5, y: 0 };
export const initialB = { x: 2.5, y: 0 };
export const levels = [50, 100, 150, 200, 250] as const;
/** x and y in km, altitude in m. West and east flanks have different gradients. */
export function altitude({x,y}: TerrainPoint) {
  return Math.max(0, 300 - 75 * Math.hypot(x / (x < 0 ? 0.6 : 1.2), y / 0.8));
}
export function levelPoint(z: number, angle: number): TerrainPoint {
  const r=(300-z)/75;
  const direction=Math.cos(angle);
  return { x:r*direction*(direction<0?0.6:1.2), y:r*Math.sin(angle)*0.8 };
}
export function sectionPoint(a: TerrainPoint,b: TerrainPoint,t: number) {
  return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};
}
export function sectionDistance(a:TerrainPoint,b:TerrainPoint) {
  return Math.hypot(b.x-a.x,b.y-a.y);
}
