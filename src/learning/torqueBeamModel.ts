export const beamSpan = 4;
export const beamWeight = 40;
export const beamLoad = 60;
export const exampleLoadPosition = 3;

export function torqueBeamAt(loadPosition: number) {
  const weightPosition = beamSpan / 2;
  const weightMoment = beamWeight * weightPosition;
  const loadMoment = beamLoad * loadPosition;
  const clockwiseMoment = weightMoment + loadMoment;
  const reactionB = clockwiseMoment / beamSpan;
  const totalWeight = beamWeight + beamLoad;
  const reactionA = totalWeight - reactionB;
  return { weightPosition, loadPosition, weightMoment, loadMoment, clockwiseMoment, reactionA, reactionB, totalWeight };
}
