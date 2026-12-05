import { Component, useEffect, type ReactNode } from "react";
import { useApp } from "../store";
import { APP_VERSION } from "../version";

const retryKey = (lessonId: string) => `yksmania.labLoadRetry.${APP_VERSION}.${lessonId}`;

function LabLoadRecovery({ lessonId, error }: { lessonId: string; error: unknown }) {
  const { status, retry, t } = useApp();
  useEffect(() => {
    const message = error instanceof Error ? error.message : "";
    const interruptedImport = /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed/i.test(message);
    if (!interruptedImport || navigator.onLine || !navigator.serviceWorker?.controller || status !== "saved") return;

    // Allow any save started by the surrounding lesson to settle before retrying.
    const timer = setTimeout(() => {
      try {
        const key = retryKey(lessonId);
        if (sessionStorage.getItem(key)) return;
        sessionStorage.setItem(key, "1");
      } catch {
        return;
      }
      window.location.reload();
    }, 100);
    return () => clearTimeout(timer);
  }, [error, lessonId, status]);

  return (
    <section className="visual-lab" aria-label={t("labLoadRecovery")}>
      <p role="status">{t(status === "saving" ? "saving" : status === "error" ? "saveError" : "labLoadInterrupted")}</p>
      <button
        type="button"
        className="secondary"
        disabled={status === "saving"}
        onClick={status === "error" ? retry : () => window.location.reload()}
      >
        {t(status === "error" ? "retry" : "labReload")}
      </button>
    </section>
  );
}

export class LabLoadBoundary extends Component<{ lessonId: string; children: ReactNode }, { failed: boolean; error?: unknown }> {
  state: { failed: boolean; error?: unknown } = { failed: false };

  static getDerivedStateFromError(error: unknown) {
    return { failed: true, error };
  }

  render() {
    if (this.state.failed) return <LabLoadRecovery lessonId={this.props.lessonId} error={this.state.error} />;
    return this.props.children;
  }
}

export function LabLoadComplete({ lessonId }: { lessonId: string }) {
  useEffect(() => {
    try {
      sessionStorage.removeItem(retryKey(lessonId));
    } catch {
      // The visual remains usable when session storage is unavailable.
    }
  }, [lessonId]);
  return null;
}
