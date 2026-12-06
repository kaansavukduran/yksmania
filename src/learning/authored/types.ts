/*
 * Yazılmış ders etkileşimleri (F5b). Rehber dosyalarına dokunmadan, rehber
 * kimliği ve bölüm başlığı / örnek başlığıyla eşlenen isteğe bağlı ek veri.
 * Kayıt şemasına girmez: tahmin ve adım seçimi öğrenme kanıtı değildir, XP ya
 * da ustalık üretmez, IndexedDB'ye yazılmaz. Anahtarların güncelliği
 * `tests/authored-interactions-f5b.test.ts` ile denetlenir.
 */

/** Bölüm okunmadan önce sorulan şıklı tahmin. */
export interface AuthoredPrediction {
  /** Rehberdeki bölüm başlığı, birebir. */
  section: string;
  question: string;
  /** 2–4 şık. */
  options: string[];
  /** Doğru şıkkın dizini. */
  answer: number;
  /** Her şık için bir satırlık gerekçe, şıklarla aynı sırada. */
  why: string[];
}

/** “Sıradaki adım hangisi?” için yazılmış yanlış aday. */
export interface AuthoredDistractor {
  text: string;
  /** Bu adımın neden şimdi yanlış olduğu, bir cümle. */
  why: string;
}

export interface AuthoredStep {
  /** Örnekteki adım dizini (0'dan). İlk adım açık örnek olduğundan en az 1. */
  step: number;
  distractors: AuthoredDistractor[];
}

export interface AuthoredExample {
  /** Rehberdeki örnek başlığı, birebir. */
  example: string;
  /** Adım başına anlamlı ad; verilirse uzunluğu adım sayısına eşittir. */
  labels?: string[];
  steps?: AuthoredStep[];
}

export interface AuthoredLesson {
  predictions?: AuthoredPrediction[];
  examples?: AuthoredExample[];
}

/** Rehber kimliği → yazılmış etkileşimler. */
export type AuthoredSet = Readonly<Record<string, AuthoredLesson>>;
