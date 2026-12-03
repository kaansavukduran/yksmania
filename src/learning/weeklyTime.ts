import type { GuideSection, WorkedExample } from "./guides/types";

export const weeklyScheduleTitle = "Tam haftayı ayır, kalan günleri izle";
export const weeklyThresholdTitle = "Birikimin hedefe ilk ulaştığı günü bul";
export const weeklyOffsetTitle = "Gece yarısı geçilince günü de değiştir";
export const overlapWindowTitle = "Aynı anda yürüyen işleri şeritte say";

export const weekDays = [
  { name: "Pazartesi", short: "Pzt", math: 2, science: 0, cards: 6 },
  { name: "Salı", short: "Sal", math: 0, science: 2, cards: 6 },
  { name: "Çarşamba", short: "Çar", math: 1, science: 0, cards: 6 },
  { name: "Perşembe", short: "Per", math: 0, science: 1, cards: 6 },
  { name: "Cuma", short: "Cum", math: 0, science: 1, cards: 6 },
  { name: "Cumartesi", short: "Cmt", math: 1, science: 0, cards: 9 },
  { name: "Pazar", short: "Paz", math: 0, science: 1, cards: 9 },
];

export const weeklyMath = weekDays.reduce((sum, day) => sum + day.math, 0);
export const weeklyScience = weekDays.reduce((sum, day) => sum + day.science, 0);

export function weekIndex(index: number) {
  return ((index % weekDays.length) + weekDays.length) % weekDays.length;
}

export function scheduleRemainder(start: number) {
  return Array.from({ length: 3 }, (_, i) => weekDays[weekIndex(start + i)]);
}

export function firstTargetDay(start: number, target: number) {
  const days = [];
  let total = 0;
  for (let elapsed = 0; total < target; elapsed++) {
    const day = weekDays[weekIndex(start + elapsed)];
    total += day.cards;
    days.push({ day, total, number: elapsed + 1 });
  }
  return days;
}

export const startClock = { day: 3, minutes: 8 * 60 + 20 };

export function clockBefore(hours: number) {
  const minutes = startClock.minutes - Math.round(hours * 60);
  const dayOffset = Math.floor(minutes / 1440);
  const local = minutes - dayOffset * 1440;
  const time = `${String(Math.floor(local / 60)).padStart(2, "0")}:${String(local % 60).padStart(2, "0")}`;
  return { day: weekDays[weekIndex(startClock.day + dayOffset)], dayOffset, localMinutes: local, time };
}

export const weeklyScheduleTable: NonNullable<GuideSection["table"]> = {
  layout: "table",
  headers: ["Gün", "Matematik oturumu", "Fen oturumu"],
  rows: weekDays.map(({ name, math, science }) => [name, String(math), String(science)]),
};

export const weeklyScheduleExample: WorkedExample = {
  title: "31 günlük çizelgede ilk günü bul",
  prompt: "Haftalık çizelgeyi kullanan atölye, 31 gün boyunca 18 Matematik ve 23 Fen oturumu yapıyor. Dönem hangi gün başlar?",
  strategy: "Dört tam hafta hangi gün başlarsa başlasın aynı toplamı verir. Kalan üç günü karşılaştır.",
  steps: [
    { label: "Tam haftaları ayır", explanation: "31 gün = 4 × 7 + 3. Haftada 4 Matematik ve 5 Fen var.", expression: "4 × 4 = 16, 4 × 5 = 20" },
    { label: "Üç günün hedefini bul", explanation: "Kalan üç gün 2 Matematik ve 3 Fen oturumu içermeli.", expression: "18 − 16 = 2, 23 − 20 = 3" },
    { label: "Üç ardışık günü birlikte dene", explanation: "Pazar, Pazartesi ve Salı sırasıyla (0,1), (2,0) ve (0,2) verir. Bu üç günün toplamı (2,3).", figureTitle: weeklyScheduleTitle },
  ],
  answer: "Dönem Pazar günü başlar.",
  check: "28 gün sonra haftanın günü yine Pazardır. Çizelgede diğer altı başlangıç (2,3) çiftini vermez.",
  pitfall: "Kalan üç takvim günü ardışıktır. Yalnız oturum olan günleri sayarsan araya giren boş günleri atlamış olursun.",
};

export const weeklyThresholdExample: WorkedExample = {
  title: "Hedefi ilk kez gördüğün günü seç",
  prompt: "Cuma günü kart biriktirmeye başlayan bir atölye, hafta içi 6, hafta sonu 9 kart biriktiriyor. İlk 63 karta hangi gün ulaşır?",
  strategy: "Yedi günlük toplamı çıkar, ardından günlük toplamı ilk kez hedefe ulaştığı anda durdur.",
  steps: [
    { label: "İlk haftayı hesapla", explanation: "İlk yedi günde beş iş günü ve iki hafta sonu günü vardır.", expression: "5 × 6 + 2 × 9 = 48" },
    { label: "Sekizinci günü ekle", explanation: "Sekizinci gün yine Cuma. 6 kart eklenince 54, hedefin altında.", expression: "48 + 6 = 54 < 63" },
    { label: "İlk ulaşılan eşiği kontrol et", explanation: "Dokuzuncu gün Cumartesi ve 9 kart eklenir. Hedefe ilk kez ulaşılır.", expression: "54 + 9 = 63", figureTitle: weeklyThresholdTitle },
  ],
  answer: "Dokuzuncu gün, Cumartesi.",
  check: "Önceki gün 54 kart vardır. Sonraki bir gün de hedefin üzerindedir, ilk gün dokuzuncu gündür.",
  pitfall: "Başlama günü de toplama dahildir. Günü başlangıç günüyle karıştırmamak için sırayı 1’den numaralandır.",
};

export const weeklyOffsetExample: WorkedExample = {
  title: "Saatten süre çıkarırken bir gün geri git",
  prompt: "Perşembe 08:20’den 10 saat 45 dakika önce haftanın hangi günü ve saat kaçtır?",
  strategy: "Saati dakika cinsinden yaz. Kalan negatifse önceki günün 1440 dakikasını kullan.",
  steps: [
    { label: "Aynı birime çevir", explanation: "Perşembe 00:00’dan 500 dakika geçmiştir. Çıkarılan süre 645 dakikadır.", expression: "8 × 60 + 20 = 500; 10 × 60 + 45 = 645" },
    { label: "Gün sınırını kontrol et", explanation: "500 − 645 = −145 dakika. Sonuç Perşembe 00:00’dan öncedir.", expression: "−145 + 1440 = 1295" },
    { label: "Önceki günün saatini oku", explanation: "1295 dakika, 21 saat 35 dakika eder.", expression: "1295 = 21 × 60 + 35", figureTitle: weeklyOffsetTitle },
  ],
  answer: "Çarşamba 21:35.",
  check: "Çarşamba 21:35’ten gece yarısına 2:25, ardından Perşembe 08:20’ye 8:20. Toplam 10:45.",
  pitfall: "Saat değerini uygun aralığa getirirken günün de değişmesi gerekir.",
};

export const overlapStarts = [-12, 16];

export function overlapWindow(lastStart: number) {
  const tasks = [
    { name: "A", start: 0, end: 28 },
    { name: "B", start: 8, end: 28 },
    { name: "C", start: lastStart, end: lastStart + 32 },
  ];
  const times = [...new Set(tasks.flatMap(({ start, end }) => [start, end]))].sort((a, b) => a - b);
  const spans = times.slice(1).map((end, i) => ({
    start: times[i], end,
    active: tasks.filter(task => task.start <= times[i] && task.end >= end).length,
  }));
  const alone = spans.filter(span => span.active === 1).reduce((sum, span) => sum + span.end - span.start, 0);
  const all = spans.filter(span => span.active === tasks.length).reduce((sum, span) => sum + span.end - span.start, 0);
  return { tasks, spans, alone, all, elapsed: times[times.length - 1] - times[0] };
}

export const overlapWindowExample: WorkedExample = {
  title: "Ortak süreyi kullanan iki başlangıcı ayır",
  prompt: "A işi 0–28 dakika, B işi 8–28 dakika sürüyor. C, 32 dakika sürüyor. Üç iş 12 dakika birlikte çalışıyor. Yalnız bir işin sürdüğü toplam süre de 12 dakika. İlk başlayan işle son biten iş arasında kaç dakika var?",
  strategy: "A ve B’nin ortak şeridini bul. C şeridini ortak süreyi koruyacak iki konuma yerleştir. Tek iş koşulunu hesapla.",
  steps: [
    { label: "Sabit ortak aralığı yaz", explanation: "A ve B 8 ile 28 arasında birlikte çalışır. Bu aralık 20 dakikadır.", expression: "28 − 8 = 20" },
    { label: "C için iki konumu dene", explanation: "C ortak aralıktan önce başlarsa 20’de biter ve −12’de başlar. Ortak aralığın içinde başlarsa 16’da başlar ve 48’de biter.", expression: "20 − 8 = 12; 28 − 16 = 12", figureTitle: overlapWindowTitle },
    { label: "Tek iş süresiyle ele", explanation: "Erken durumda −12 ile 0 arasında yalnız C çalışır. Geç durumda 0–8 arasında yalnız A, 28–48 arasında yalnız C çalışır. Koşulu erken konum sağlar.", expression: "Erken: 12 dakika. Geç: 8 + 20 = 28 dakika." },
  ],
  answer: "İlk başlangıç −12, son bitiş 28. Arada 40 dakika var.",
  check: "Erken durumda üç iş 8–20 aralığında birlikte çalışır. Tek iş süresi −12–0 aralığındaki 12 dakikadır.",
  pitfall: "Üç işin ortak süresini bulmak C’nin konumunu tek başına belirlemez. İkinci koşulu da sınamak gerekir.",
};
