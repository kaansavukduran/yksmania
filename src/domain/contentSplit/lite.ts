/*
 * F7b · Hafif nesneler ve yerinde yükseltme.
 *
 * Hafif bir nesne, tam nesnenin alanlarını özgün sırasıyla taşır. Hafif
 * alanlar gerçek değerdir; ağır alanlar tam içerik gelene dek yer tutucu
 * döndüren erişimcilerdir ve okunmaları kaydedilir (`liteAccesses`). Tam
 * içerik gelince aynı nesne yerinde yükseltilir: kimlik değişmez, önceden
 * yakalanmış başvurular da tam veriyi görür.
 */

import { LITE_STRICT } from "./mode";

const accesses: string[] = [];
let upgraded = false;

/** Tam içerik gelmeden okunan ağır alanlar (tanılama ve tarayıcı testleri için). */
export function liteAccesses(): readonly string[] {
  return accesses;
}

export function markUpgraded() {
  upgraded = true;
}

function report(owner: string, key: string) {
  if (upgraded) return;
  const label = `${owner}.${key}`;
  if (accesses.length < 200 && !accesses.includes(label)) {
    accesses.push(label);
    console.warn(`[içerik] Tam içerik yüklenmeden ağır alan okundu: ${label}`);
  }
  if (LITE_STRICT) throw Error(`LITE_CONTENT_ACCESS ${label}`);
}

/** Metin yer tutucusu: `.tr` ve `.en` boştur, okunmaları kaydedilir. */
function placeholderText(owner: string, key: string) {
  const text = {};
  for (const lang of ["tr", "en"]) {
    Object.defineProperty(text, lang, {
      get() {
        report(owner, key);
        return lang === "tr" ? "" : undefined;
      },
      enumerable: lang === "tr",
      configurable: true,
    });
  }
  return text;
}

export type Placeholder = (owner: string, key: string) => unknown;

/** Hafif nesneyi şekil sırasıyla kurar. */
export function liteObject<T extends object>(
  owner: string,
  shape: readonly string[],
  light: Record<string, unknown>,
  placeholder: Placeholder,
): T {
  const target: Record<string, unknown> = {};
  for (const key of shape) {
    if (Object.hasOwn(light, key)) {
      target[key] = light[key];
      continue;
    }
    let cached: unknown;
    Object.defineProperty(target, key, {
      get() {
        report(owner, key);
        return (cached ??= placeholder(owner, key));
      },
      set(value) {
        Object.defineProperty(target, key, { value, writable: true, enumerable: true, configurable: true });
      },
      enumerable: true,
      configurable: true,
    });
  }
  return target as T;
}

/** Ders ve soru alanları için yer tutucu değerler. */
export const contentPlaceholder: Placeholder = (owner, key) => {
  if (key === "objectives" || key === "body") return [];
  if (key === "guidance" || key === "passage") return undefined;
  return placeholderText(owner, key);
};

/** Şık dizisi: uzunluk doğru, metinler yer tutucu. */
export function placeholderOptions(owner: string, count: number) {
  return Array.from({ length: count }, () => placeholderText(owner, "options"));
}

/**
 * Hafif nesneyi tam nesnenin alanlarıyla yerinde yükseltir. Alan sırası ve
 * tanımları tam nesneninkiyle aynı olur; `keep` içindeki alanlar hafif
 * nesnenin kendi değerini korur (ör. yerinde yükseltilmiş soru dizisi).
 */
export function upgradeInPlace(lite: object, full: object, keep: Record<string, unknown> = {}) {
  for (const key of Reflect.ownKeys(lite)) delete (lite as Record<PropertyKey, unknown>)[key];
  for (const key of Reflect.ownKeys(full)) {
    const descriptor = Object.getOwnPropertyDescriptor(full, key)!;
    if (typeof key === "string" && Object.hasOwn(keep, key))
      Object.defineProperty(lite, key, {
        value: keep[key],
        writable: descriptor.writable ?? true,
        enumerable: descriptor.enumerable,
        configurable: descriptor.configurable,
      });
    else Object.defineProperty(lite, key, descriptor);
  }
}
