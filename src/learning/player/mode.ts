/*
 * Okuma biçimi cihaz tercihidir, öğrenme kaydı değildir. Yalnız açık seçim
 * saklanır: "page" (sayfa sayfa ders oynatıcısı) ya da "all" (tümünü gör).
 * Seçim yapılmamışsa varsayılan DEFAULT_GUIDE_MODE'dur. Depolama okunamıyorsa
 * (sunucu tarafı çizim, kapalı depolama) eskisi gibi "tümünü gör" açılır.
 */
export type GuideMode = "all" | "page";

export const GUIDE_MODE_KEY = "yksmania.guide.mode";

/** Varsayılan okuma biçimi tek yerden değişir. */
export const DEFAULT_GUIDE_MODE: GuideMode = "page";

export function parseGuideMode(stored: string | null | undefined): GuideMode {
  return stored === "page" || stored === "all" ? stored : DEFAULT_GUIDE_MODE;
}

export function readGuideMode(): GuideMode {
  try {
    return parseGuideMode(localStorage.getItem(GUIDE_MODE_KEY));
  } catch {
    return "all";
  }
}

export function writeGuideMode(mode: GuideMode) {
  try {
    localStorage.setItem(GUIDE_MODE_KEY, mode);
  } catch {
    /* tercih yalnız bu oturumda geçerli */
  }
}
