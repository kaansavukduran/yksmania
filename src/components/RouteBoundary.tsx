import { Component, useEffect, useState, type ReactNode } from "react";

/*
 * F7b · Ekran yükleme sınırı. Tam içerik ve ekran kodu henüz gelmediyse kısa,
 * sabit yükseklikli bir durum satırı gösterir (yerleşim kaymaz, hareket
 * yok). Yükleme başarısız olursa yeniden deneme sunar. Uzun süren bir
 * çevrimdışı yeniden yüklemede, oturum başına bir kez, sayfayı servis işçisi
 * önbelleğinden yeniden açar.
 */
const RELOAD_KEY = "yksmania.routeRetry";
const SLOW_MS = 12_000;

export function RouteLoading() {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      let tried = true;
      try {
        tried = sessionStorage.getItem(RELOAD_KEY) === "1";
        if (!tried) sessionStorage.setItem(RELOAD_KEY, "1");
      } catch {
        // Depolama yoksa otomatik yeniden yükleme yapılmaz; düğme kalır.
      }
      if (!tried) location.reload();
      else setSlow(true);
    }, SLOW_MS);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <div className="route-loading" role="status" aria-live="polite">
      <p>{slow ? "İçerik hâlâ yükleniyor." : "İçerik yükleniyor…"}</p>
      {slow && (
        <button type="button" className="secondary" onClick={() => location.reload()}>
          Sayfayı yeniden yükle
        </button>
      )}
    </div>
  );
}

/** Bir ekran yüklendiğinde oturumluk yeniden yükleme hakkı geri verilir. */
export function clearRouteRetry() {
  try {
    sessionStorage.removeItem(RELOAD_KEY);
  } catch {
    // Depolama yoksa sayaç da yoktur.
  }
}

const interruptedImport = (error: unknown) =>
  /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Unable to preload CSS|CONTENT_LOAD/i.test(
    error instanceof Error ? error.message : String(error),
  );

function RouteLoadFailed({ retry }: { retry: () => void }) {
  useEffect(() => {
    // Çevrimdışı yeniden yüklemede kesilen bir parça isteği: bir kez önbellekten yeniden aç.
    if (navigator.onLine || !navigator.serviceWorker?.controller) return;
    try {
      if (sessionStorage.getItem(RELOAD_KEY) === "1") return;
      sessionStorage.setItem(RELOAD_KEY, "1");
    } catch {
      return;
    }
    location.reload();
  }, []);
  return (
    <div className="route-loading" role="alert">
      <p>Bu ekranın içeriği yüklenemedi.</p>
      <button type="button" className="secondary" onClick={retry}>
        Yeniden dene
      </button>
    </div>
  );
}

type State = { error?: unknown };

export class RouteBoundary extends Component<{ children: ReactNode; resetKey: string }, State> {
  state: State = {};
  static getDerivedStateFromError(error: unknown): State {
    return { error: error ?? Error("CONTENT_LOAD") };
  }
  componentDidUpdate(previous: { resetKey: string }) {
    if (previous.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: undefined });
  }
  render() {
    const { error } = this.state;
    // Yalnız yükleme hataları burada karşılanır; ekran hataları eskisi gibi yukarı iletilir.
    if (error && !interruptedImport(error)) throw error;
    if (error) return <RouteLoadFailed retry={() => this.setState({ error: undefined })} />;
    return this.props.children;
  }
}
