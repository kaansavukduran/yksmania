export const plateTransitLength = 0.8;
export const plateTransitGap = 0.2;
export const plateTransitSpeed = 4;

export function plateTransit(ay: number) {
  const exitTime = plateTransitLength / plateTransitSpeed;
  const contactTime = ay === 0 ? Infinity : Math.sqrt(plateTransitGap / Math.abs(ay));
  const atCorner = Math.abs(contactTime - exitTime) < 1e-9;
  const event = atCorner ? "corner" : contactTime < exitTime ? "contact" : "exit";
  const time = Math.min(exitTime, contactTime);
  return {
    event, time, exitTime, contactTime,
    x: plateTransitSpeed * time,
    y: 0.5 * ay * time ** 2,
    boundary: ay < 0 ? "alt" : "üst",
  };
}
