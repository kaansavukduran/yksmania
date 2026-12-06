/*
 * Akademi yolunun oturum belleği. Hiçbir şey kalıcı kayda yazılmaz: sayfa
 * yenilenince ya da uygulama kapanınca sıfırlanır. Görünüm tercihi
 * (Yol/Liste) diğer cihaz içi görünüm tercihleri gibi localStorage'dadır.
 */
export const roadMemory: {
  /** Kullanıcının açıp kapattığı bölgeler (bölge kimliği → açık mı). */
  open: Map<string, boolean>;
  /** En son açılan bölüm: yola dönünce o durağa dönülür. */
  lastChapter?: string;
  /** Aion işaretinin en son durduğu durak. */
  markerAt?: string;
  /** Son görülen tamamlanmış bölgeler; yeni biten bölgede Aion el sallar. */
  doneRegions?: ReadonlySet<string>;
  /** Bu oturumda ilk denemede bitirilen bölümler. */
  firstTry: Set<string>;
} = { open: new Map(), firstTry: new Set() };

export type AcademyView = "road" | "list";
const VIEW_KEY = "yksmania.academyView";

export function readAcademyView(): AcademyView {
  try {
    return localStorage.getItem(VIEW_KEY) === "list" ? "list" : "road";
  } catch {
    return "road";
  }
}

export function writeAcademyView(view: AcademyView) {
  try {
    localStorage.setItem(VIEW_KEY, view);
  } catch {
    /* Tercih yalnız bu oturumda kalır. */
  }
}
