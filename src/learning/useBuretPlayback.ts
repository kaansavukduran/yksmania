import { useCallback, useEffect, useRef, useState } from "react";
import { BuretPlayback, demonstrationEnd, doseAtTime } from "./buretPlayback";

export function useBuretPlayback(reference: boolean) {
  const figure = useRef<HTMLElement>(null);
  const [clock] = useState(() => new BuretPlayback());
  const [dose, renderDose] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, showRate] = useState(1);
  const [motion, setMotion] = useState(false);
  const pause = useCallback(() => {
    clock.pause(performance.now());
    renderDose(doseAtTime(clock.time(performance.now())));
    setPlaying(false);
  }, [clock]);

  useEffect(() => {
    if (reference) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => {
      const enabled = !media.matches && document.documentElement.dataset.motion !== "off";
      setMotion(enabled);
      if (!enabled) pause();
    };
    const onVisibility = () => { if (document.hidden) pause(); };
    const settings = new MutationObserver(preference);
    settings.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
    const viewport = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) pause();
    });
    if (figure.current) viewport.observe(figure.current);
    preference();
    media.addEventListener("change", preference);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      settings.disconnect();
      viewport.disconnect();
      media.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [pause, reference]);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const draw = (now: number) => {
      const elapsed = clock.time(now);
      renderDose(doseAtTime(elapsed));
      if (elapsed === demonstrationEnd) pause();
      else frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [clock, playing, pause]);

  const seek = (value: number) => {
    clock.seek(value);
    renderDose(value);
    setPlaying(false);
  };
  const play = () => {
    if (!motion || document.hidden || dose === 500) return;
    clock.play(performance.now());
    setPlaying(true);
  };
  const changeRate = (value: number) => {
    clock.setRate(value, performance.now());
    showRate(value);
  };
  return { figure, dose, seek, playing, play, pause, motion, rate, changeRate };
}
