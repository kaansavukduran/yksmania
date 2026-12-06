/*
 * Hikâye yolu (F6). Saf veri ve hesap: 535 bölümü bölgelere ayırır, her
 * bölgeye kısa bir çerçeve (yer, dert, yanılgı) verir ve bölge sınavının
 * sorularını mevcut bölüm görevlerinden belirlenimci seçer. Hiçbir şey
 * kaydetmez; bölüm metinleri değişmez. Çerçeve cümleleri konu bilgisi
 * söylemez, yalnız hikâyeyi bağlar.
 */
import type { AppState } from "../domain/model";
import { lessonById, subjectById } from "../domain/content";
import { seedFrom, shuffle, shuffleNotIdentity } from "../ui/interactive/core";
import { academyRecordKey, orderedAcademyEpisodes } from "./academyJourney";

export type RoadEpisode = (typeof orderedAcademyEpisodes)[number];
export type RoadExam = "foundation" | "TYT" | "AYT";

export type RegionFrame = {
  /** Bölgenin hikâyedeki yeri. */
  place: string;
  /** Tek cümlelik dert: bölgede ne karışmış. */
  stake: string;
  /** Bölge boyunca dönen yanılgı karakteri. */
  rival: string;
};

/** Bölge çerçeveleri. Anahtar: "temel-insa" ya da ders kimliği. */
export const regionFrames: Record<string, RegionFrame> = {
  "temel-insa": {
    place: "Temel Şantiyesi",
    stake: "Şantiyede temel taşları yer değiştirmiş; üstüne kat çıkmadan önce her taşı yerine oturtmamız gerekiyor.",
    rival: "Çatlak Usta",
  },
  "tyt-turkce": {
    place: "Sözcük Çarşısı",
    stake: "Çarşıda tabelalar birbirine karışmış; her sözün kendi yerini bulması gerekiyor.",
    rival: "Laf Ebesi",
  },
  "tyt-matematik": {
    place: "Sayı Limanı",
    stake: "Limandaki yük listeleri karışmış; her hesabı adım adım yeniden kurmamız gerekiyor.",
    rival: "Kestirme Kaptan",
  },
  "tyt-geometri": {
    place: "Pergel Köprüsü",
    stake: "Köprünün çizimlerinde ölçüler kaymış; her şekli verilenlerden yeniden okumamız gerekiyor.",
    rival: "Göz Kararı",
  },
  "tyt-fizik": {
    place: "Kuvvet Atölyesi",
    stake: "Atölyedeki makineler yanlış ayarlanmış; her ölçümü sakin sakin yeniden yapmamız gerekiyor.",
    rival: "Aceleci Ayarcı",
  },
  "tyt-kimya": {
    place: "Kimya Atölyesi",
    stake: "Kimya Atölyesi'nde ölçüler ve etiketler karışmış; her şişeyi kanıtıyla yeniden adlandırmamız gerekiyor.",
    rival: "Etiket Karıştırıcı",
  },
  "tyt-biyoloji": {
    place: "Canlılar Serası",
    stake: "Serada gözlem notları birbirine karışmış; her notu kendi canlısıyla eşleştirmemiz gerekiyor.",
    rival: "Yarım Gözlemci",
  },
  "tyt-tarih": {
    place: "Zaman Arşivi",
    stake: "Arşivde belgelerin sırası bozulmuş; her olayı kanıtıyla yerine koymamız gerekiyor.",
    rival: "Sıra Bozan",
  },
  "tyt-cografya": {
    place: "Harita Kulesi",
    stake: "Kuledeki haritalar yanlış katlanmış; her işareti yeniden okumamız gerekiyor.",
    rival: "Yön Şaşıran",
  },
  "tyt-felsefe": {
    place: "Soru Bahçesi",
    stake: "Bahçede sorular cevaplarla yer değiştirmiş; her düşünceyi gerekçesiyle izlememiz gerekiyor.",
    rival: "Hazır Cevap",
  },
  "tyt-din": {
    place: "Kavram Kütüphanesi",
    stake: "Kütüphanede kavram kartları dağılmış; her kartı doğru rafa koymamız gerekiyor.",
    rival: "Kart Dağıtan",
  },
  "ayt-matematik": {
    place: "Fonksiyon Gözlemevi",
    stake: "Gözlemevinin hesap defteri yarım kalmış; her adımı kontrol ederek tamamlamamız gerekiyor.",
    rival: "Adım Atlatan",
  },
  "ayt-geometri": {
    place: "Koordinat Kulesi",
    stake: "Kulenin eksenleri kaymış; her noktayı yeniden yerine oturtmamız gerekiyor.",
    rival: "Eksen Kaydıran",
  },
  "ayt-fizik": {
    place: "Alan Laboratuvarı",
    stake: "Laboratuvarın deney kayıtları karışmış; her sonucu kendi deneyine bağlamamız gerekiyor.",
    rival: "Kısa Devre",
  },
  "ayt-kimya": {
    place: "Denge Fabrikası",
    stake: "Fabrikanın kayıt defteri dağılmış; her tepkime kaydını kanıtla yeniden düzenlememiz gerekiyor.",
    rival: "Ters Terazi",
  },
  "ayt-biyoloji": {
    place: "Yaşam Kalesi",
    stake: "Kalenin odaları arasında haberler karışmış; her mesajı doğru odaya ulaştırmamız gerekiyor.",
    rival: "Yanlış Kurye",
  },
};

const fallbackFrame: RegionFrame = {
  place: "Yan Yol",
  stake: "Bu yolda da karışan bir şeyler var; birlikte bakmamız gerekiyor.",
  rival: "Yanılgı",
};

export type RoadRegion = RegionFrame & {
  id: string;
  /** "Temel İnşa", "TYT Kimya" gibi. */
  title: string;
  exam: RoadExam;
  /** Durakların bölüm kimlikleri, yolculuk sırasıyla. */
  episodes: RoadEpisode[];
};

function regionKey(episode: RoadEpisode): { id: string; title: string; exam: RoadExam } {
  if (episode.foundation) return { id: "temel-insa", title: "Temel İnşa", exam: "foundation" };
  const subject = subjectById(lessonById(episode.lessonId)?.subjectId ?? "");
  if (!subject) return { id: "diger", title: "Diğer", exam: "TYT" };
  return { id: subject.id, title: `${subject.exam} ${subject.name.tr}`, exam: subject.exam === "AYT" ? "AYT" : "TYT" };
}

const examRank: Record<RoadExam, number> = { foundation: 0, TYT: 1, AYT: 2 };

/** Bölgeleri kurar: önce Temel İnşa, sonra TYT, sonra AYT dersleri; her
 *  grupta ders yolculukta ilk göründüğü sırayla gelir. Bölge içindeki duraklar
 *  yolculuk sırasını korur. */
export function buildRoad(episodes: readonly RoadEpisode[]): RoadRegion[] {
  const regions = new Map<string, RoadRegion>();
  for (const episode of episodes) {
    const key = regionKey(episode);
    let region = regions.get(key.id);
    if (!region) {
      region = { ...key, ...(regionFrames[key.id] ?? fallbackFrame), episodes: [] };
      regions.set(key.id, region);
    }
    region.episodes.push(episode);
  }
  return [...regions.values()].sort((a, b) => examRank[a.exam] - examRank[b.exam]);
}

export const academyRoad: RoadRegion[] = buildRoad(orderedAcademyEpisodes);

const regionByEpisode = new Map(
  academyRoad.flatMap((region) => region.episodes.map((episode) => [episode.id, region] as const)),
);

export function roadRegionOf(episodeId: string | undefined): RoadRegion | undefined {
  return episodeId ? regionByEpisode.get(episodeId) : undefined;
}

export type StopState = "done" | "current" | "started" | "new";

/** Durak durumu: bitti, sıradaki (Aion orada), başlandı ya da henüz değil. */
export function stopState(
  explorations: AppState["explorations"],
  episodeId: string,
  currentId: string | undefined,
): StopState {
  const record = explorations[academyRecordKey(episodeId)];
  if (record?.completed === true) return "done";
  if (episodeId === currentId) return "current";
  return record ? "started" : "new";
}

export function regionProgress(region: RoadRegion, explorations: AppState["explorations"]) {
  const done = region.episodes.filter(
    ({ id }) => explorations[academyRecordKey(id)]?.completed === true,
  ).length;
  return { done, total: region.episodes.length, complete: done === region.episodes.length };
}

/** Kıvrımlı yol: durağın yatay konumu 0 (sol) ile 1 (sağ) arasında. */
export function stopOffset(index: number): number {
  return Math.round((0.5 + 0.5 * Math.sin(index * 0.9)) * 100) / 100;
}

/* ---------- Bölge sınavı ---------- */

export const finalePrefix = "bolge-sinavi-";
export const finaleId = (regionId: string) => `${finalePrefix}${regionId}`;
export function regionOfFinale(id: string | null | undefined): RoadRegion | undefined {
  if (!id?.startsWith(finalePrefix)) return undefined;
  const regionId = id.slice(finalePrefix.length);
  return academyRoad.find((region) => region.id === regionId);
}

export type FinaleQuestion = {
  episode: RoadEpisode;
  prompt: string;
  options: string[];
  answer: number;
  reasons: string[];
};

/** Tek doğru şıkkı olan her görev bölge sınavına girebilir; görseli ya da
 *  tablosu varsa sınavda da sorunun yanında gösterilir. */
function answerable(episode: RoadEpisode): boolean {
  return episode.challenge.answers.filter((answer) => answer.correct).length === 1;
}

/**
 * Bölge sınavı: bölgenin kendi bölüm görevlerinden en çok `count` soru,
 * bölge kimliğinden türeyen tohumla seçilir; şıklar da tohumla karışır.
 * Aynı bölge her zaman aynı soruları aynı sırayla verir.
 */
export function finaleQuestions(region: RoadRegion, count = 5): FinaleQuestion[] {
  const pool = region.episodes.filter(answerable);
  const chosen = shuffle(pool, seedFrom(`bolge:${region.id}`)).slice(0, count);
  return chosen.map((episode) => {
    const order = shuffle(episode.challenge.answers, seedFrom(`bolge:${region.id}:${episode.id}`));
    return {
      episode,
      prompt: episode.challenge.question,
      options: order.map((answer) => answer.label),
      answer: order.findIndex((answer) => answer.correct === true),
      reasons: order.map((answer) => answer.feedback),
    };
  });
}

/* ---------- Bölüm görevi ---------- */

/**
 * Yanlış denemeden sonra şıklar yeniden dizilir. Sıra tur sayısından ve
 * bölüm kimliğinden türer; her tur bir öncekinden farklıdır, sayfa yenilenince
 * ilk sıraya döner.
 */
export function retryOrder<T>(base: readonly T[], seedText: string, round: number): T[] {
  let order = base.slice();
  for (let turn = 1; turn <= round; turn++) {
    order = shuffleNotIdentity(order, seedFrom(`${seedText}:${turn}`));
  }
  return order;
}

/* ---------- Aion'un sözleri ---------- */

const introLines = [
  (f: RegionFrame) => `Yeni durak, ${f.place}. ${f.rival} buradan da geçmiş; izini birlikte sürelim.`,
  (f: RegionFrame) => `${f.rival} yine ortalığı karıştırmış. Acele etmeden, adım adım bakalım.`,
  (f: RegionFrame) => `Bu durakta ${f.rival} iz bırakmış. Önce olanı dinleyelim.`,
];
const outroLines = [
  (f: RegionFrame) => `${f.rival} bu duraktan çekildi. Yol devam ediyor.`,
  (f: RegionFrame) => `Bir durak daha yerine oturdu. ${f.rival} geri adım attı.`,
  (f: RegionFrame) => `Güzel iş. ${f.place} biraz daha toparlandı.`,
];

/** Bölümün başına ve sonuna Aion'un tek satırlık bölge sözü. Bölüm metni değişmez. */
export function chapterFrame(episodeId: string) {
  const region = roadRegionOf(episodeId);
  if (!region) return undefined;
  const index = region.episodes.findIndex(({ id }) => id === episodeId);
  return {
    region,
    index,
    intro: introLines[index % introLines.length](region),
    outro: outroLines[index % outroLines.length](region),
  };
}

export type GreetingState = "new" | "going" | "regionDone" | "allDone";

const greetings: Record<GreetingState, string[]> = {
  new: [
    "Merhaba! Yol burada başlıyor; ilk durağa birlikte gidelim.",
    "Hoş geldin. İlk durak seni bekliyor, acele yok.",
    "Haritayı açtım. İstersen ilk durakla başlayalım.",
  ],
  going: [
    "Tekrar hoş geldin. Kaldığımız durak hemen aşağıda.",
    "Bugün tek bir durak bile yolu ilerletir. Hazırsan buradayım.",
    "Yol yerinde duruyor. İstediğin durağa dönebilirsin.",
    "Ben işaretli durakta bekliyorum. Nereden başlamak istersin?",
  ],
  regionDone: [
    "Bir bölge toparlandı. Bölge sınavı istersen hazır, istersen yola devam.",
    "Arkamızda toparlanmış bir bölge var. Sıradaki durak da yakında.",
  ],
  allDone: [
    "Bütün duraklar yerinde. İstediğin bölümü yeniden izleyebilirsin.",
    "Yolun tamamını yürüdük. Bölge sınavları istersen hâlâ açık.",
  ],
};

/** Yolun selamı: aynı gün ve aynı durumda hep aynı söz. Puan ya da suçluluk yok. */
export function roadGreeting(day: string, state: GreetingState): string {
  const pool = greetings[state];
  return pool[seedFrom(`${day}:${state}`) % pool.length];
}

export function greetingState(explorations: AppState["explorations"]): GreetingState {
  const progress = academyRoad.map((region) => regionProgress(region, explorations));
  const done = progress.reduce((sum, item) => sum + item.done, 0);
  if (done === 0) return "new";
  if (progress.every((item) => item.complete)) return "allDone";
  if (progress.some((item) => item.complete)) return "regionDone";
  return "going";
}

/** Yerel takvim günü (YYYY-AA-GG). */
export function localDay(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
