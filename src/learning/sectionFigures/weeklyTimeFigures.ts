import { clockBefore, firstTargetDay, overlapStarts, overlapWindow, scheduleRemainder, startClock, weekDays, weekIndex, weeklyMath, weeklyScience } from "../weeklyTime";
import { poly, seg, txt, v, vec, type El, type FigureDef, type Tone } from "./figureKit";

const rect = (left: number, right: number, bottom: number, top: number, tone: Tone) =>
  poly([v(left, top), v(right, top), v(right, bottom), v(left, bottom)], { tone, fill: tone, thin: true });

export const weeklyScheduleFigure: FigureDef = {
  caption: "Başlangıç gününü değiştir. Yeşille işaretlenen üç ardışık gün, dört tam haftadan artan kısmı gösterir. M Matematik, F Fen oturumudur.",
  alt: "Bir haftanın yedi günü yan yana. Her kutuda günün Matematik ve Fen oturumu sayısı var. Üç ardışık gün vurgulanır. Pazar seçilirse Pazartesi ve Salı da vurgulanır.",
  picks: weekDays.map(({ name }, index) => ({ label: name, title: `${name} başlangıcı`, detail: [`İlk üç gün: ${scheduleRemainder(index).map(day => day.short).join(", ")}.`] })),
  draw: (_value, _step, pick = -1) => {
    const start = pick < 0 ? 6 : pick;
    const days = scheduleRemainder(start);
    const chosen = days.map(day => day.short);
    const math = days.reduce((sum, day) => sum + day.math, 0);
    const science = days.reduce((sum, day) => sum + day.science, 0);
    const els: El[] = [];
    weekDays.forEach(({ short, math, science }, index) => {
      const x = index * 1.12;
      const on = chosen.includes(short);
      const tone = on ? "c" : "muted";
      els.push(rect(x, x + 1, -0.97, 0.72, tone));
      els.push(txt(v(x + 0.5, 1.12), short, "c", { small: true, bold: on, pick: index }));
      els.push(txt(v(x + 0.5, 0.34), `M ${math}`, "c", { small: true, bold: on }));
      els.push(txt(v(x + 0.5, -0.36), `F ${science}`, "c", { small: true, bold: on }));
    });
    els.push(txt(v(-0.25, 1.53), " ", "c"), txt(v(8.05, -1.25), " ", "c"));
    return { els, readout: [`Artan günler: ${days.map(({ name }) => name).join(", ")}.`, `Artan günlerde ${math} Matematik ve ${science} Fen. 31 günde ${4 * weeklyMath + math} Matematik ve ${4 * weeklyScience + science} Fen.`] };
  },
};

export const weeklyThresholdFigure: FigureDef = {
  caption: "Başlangıç gününü ve hedefi değiştir. Başlangıç günü ilk kartı getirir. Kesikli çizgi hedefi, çubuklar son dört güne ait birikimi gösterir.",
  alt: "Dört günlük birikim çubukları, ortak ölçek ve hedef çizgisi. En son gün, seçilen hedefin ilk kez karşılandığı gündür.",
  param: { label: "Hedef", min: 30, max: 85, step: 1, init: 63, plain: true, unit: "kart" },
  picks: weekDays.map(({ name, short }) => ({ label: name, title: `${name} başlangıcı`, detail: [`İlk kartlar ${short} günü gelir.`] })),
  draw: (target, _step, pick = -1) => {
    const start = pick < 0 ? 4 : pick;
    const days = firstTargetDay(start, target);
    const last = days.at(-1)!;
    const previous = days.at(-2)?.total ?? 0;
    const els: El[] = [seg(v(0, 0), v(7.75, 0), { thin: true, tone: "ink" })];
    const scale = 3.25 / 96;
    const targetY = target * scale;
    els.push(seg(v(0, targetY), v(7.75, targetY), { dash: true, tone: "c", bold: true }));
    els.push(txt(v(0, 4.02), `Hedef ${target}`, "e", { tone: "c", bold: true }));
    days.slice(-4).forEach(({ total, day, number }, index) => {
      const x = 0.57 + index * 1.89;
      els.push(rect(x, x + 0.87, 0, total * scale, number === last.number ? "a" : "b"));
      els.push(txt(v(x + 0.44, total * scale + 0.36), String(total), "c", { small: true, bold: number === last.number }));
      els.push(txt(v(x + 0.44, -0.47), `${number} · ${day.short}`, "c", { small: true }));
    });
    weekDays.forEach(({ short }, index) => els.push(txt(v(0.58 + index * 1.07, -1.3), short, "c", { small: true, bold: start === index, pick: index })));
    els.push(txt(v(-0.3, 4.42), " ", "c"), txt(v(8.2, -1.7), " ", "c"));
    return { els, readout: [`Önceki gün ${previous} kart, ${last.number}. gün ${last.total} kart.`, `İlk hedef günü: ${last.day.name}.`] };
  },
};

export const weeklyOffsetFigure: FigureDef = {
  caption: "Perşembe 08:20’den geriye giden süreyi değiştir. Zaman çizgisinde gece yarısının hangi tarafına geçildiğini ve yeni haftalık günü bul.",
  alt: "Üst sırada varılan günün kısaltması, alt sırada 0–24 saat çizgisi ve o güne ait saat işareti. Başlangıç Perşembe 08:20.",
  param: { label: "Geriye alınan saat", min: 0, max: 168, step: 0.25, init: 10.75, unit: "saat" },
  draw: (hours) => {
    const { day, dayOffset, localMinutes, time } = clockBefore(hours);
    const x = (localMinutes / 1440) * 7.4;
    const els: El[] = [vec(v(0, 0), v(7.73, 0), { tone: "ink", thin: true })];
    [0, 6, 12, 18, 24].forEach(hour => {
      const x = hour / 24 * 7.4;
      els.push(seg(v(x, -0.11), v(x, 0.11), { tone: "ink", thin: true }));
      els.push(txt(v(x, -0.49), `${hour}:00`, "c", { small: true }));
    });
    els.push(seg(v(x, -0.11), v(x, 0.6), { tone: "a", bold: true }));
    els.push(txt(v(3.7, 1.05), `${day.name} ${time}`, "c", { bold: true, tone: "a" }));
    els.push(txt(v(3.7, 1.84), "Başlangıç: Perşembe 08:20", "c", { small: true }));
    weekDays.forEach(({ short }, index) => {
      const on = index === weekIndex(startClock.day + dayOffset);
      els.push(txt(v(0.2 + index * 1.16, 2.62), short, "c", { small: true, bold: on, tone: on ? "a" : "muted" }));
    });
    els.push(txt(v(-0.55, 3.02), " ", "c"), txt(v(8.08, -0.94), " ", "c"));
    const total = Math.round(hours * 60);
    return { els, readout: [`${Math.floor(total / 60)} saat ${total % 60} dakika önce: ${day.name} ${time}.`, dayOffset === 0 ? "Gece yarısı geçilmedi." : `${-dayOffset} gün sınırı geçildi.`] };
  },
};

export const overlapWindowFigure: FigureDef = {
  caption: "İleri ile C işinin erken ve geç konumunu karşılaştır. Her satırın uzunluğu dakika cinsinden iş süresidir. Alttaki şerit aynı anda kaç iş yapıldığını gösterir.",
  alt: "Dakika eksenindeki A, B ve C iş şeritleri. C sol veya sağ konuma geçer. Alt şeritte aynı andaki iş adedi, bir ve üç iş süreleri okunur.",
  steps: ["C erken başlar", "C geç başlar"],
  draw: (_value, step) => {
    const { tasks, spans, alone, all, elapsed } = overlapWindow(overlapStarts[step]);
    const x = (minute: number) => (minute + 12) / 8;
    const tones: Tone[] = ["a", "b", "c"];
    const els: El[] = [vec(v(x(-12), -1.1), v(x(50), -1.1), { thin: true, tone: "ink" })];
    [-12, 0, 12, 24, 36, 48].forEach(minute => {
      els.push(seg(v(x(minute), -1.02), v(x(minute), -1.18), { thin: true, tone: "ink" }));
      els.push(txt(v(x(minute), -1.52), String(minute).replace("-", "−"), "c", { small: true }));
    });
    tasks.forEach(({ name, start, end }, index) => {
      const y = 2.45 - index * 0.78;
      els.push(txt(v(-0.59, y), name, "c", { bold: true }));
      els.push(rect(x(start), x(end), y - 0.25, y + 0.25, tones[index]));
    });
    spans.forEach(({ start, end, active }) => {
      if (!active) return;
      els.push(rect(x(start), x(end), -0.65, -0.17, tones[active - 1]));
      els.push(txt(v((x(start) + x(end)) / 2, -0.41), String(active), "c", { small: true }));
    });
    els.push(txt(v(x(50), -1.9), "dakika", "w", { small: true }));
    els.push(txt(v(-0.9, 2.92), " ", "c"), txt(v(x(51), -2.17), " ", "c"));
    return { els, readout: [`Üç iş birlikte ${all} dakika. Yalnız bir iş ${alone} dakika.`, `İlk başlangıçtan son bitişe ${elapsed} dakika.`] };
  },
};
