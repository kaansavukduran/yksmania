// The demonstration slows down near equivalence so the learner can read three
// separate measurements. Times are presentation milliseconds, not reaction times.
const leadIn = 4980;
const equivalence = 6500;
const justAfter = 9000;
const resumeFlow = 10500;
export const demonstrationEnd = resumeFlow + 249 * 20;

export function doseAtTime(ms: number) {
  if (ms < leadIn) return Math.max(0, Math.floor(ms / 20));
  if (ms < equivalence) return 249;
  if (ms < justAfter) return 250;
  if (ms < resumeFlow) return 251;
  return Math.min(500, 251 + Math.floor((ms - resumeFlow) / 20));
}

export function timeAtDose(tenths: number) {
  if (tenths <= 249) return tenths * 20;
  if (tenths === 250) return equivalence;
  if (tenths === 251) return justAfter;
  return resumeFlow + (tenths - 251) * 20;
}

// A reading depends on elapsed monotonic time, not the number of rendered frames.
export class BuretPlayback {
  private elapsed = 0;
  private anchor: number | null = null;
  rate = 1;
  time(now: number) {
    const delta = this.anchor === null ? 0 : Math.max(0, now - this.anchor) * this.rate;
    return Math.min(demonstrationEnd, this.elapsed + delta);
  }
  play(now: number) {
    if (this.anchor === null && this.elapsed < demonstrationEnd) this.anchor = now;
  }
  pause(now: number) {
    this.elapsed = this.time(now);
    this.anchor = null;
  }
  setRate(rate: number, now: number) {
    this.elapsed = this.time(now);
    if (this.anchor !== null) this.anchor = now;
    this.rate = rate;
  }
  seek(tenths: number) {
    this.elapsed = timeAtDose(tenths);
    this.anchor = null;
  }
}
