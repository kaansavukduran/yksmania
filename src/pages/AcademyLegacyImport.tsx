import { useEffect, useRef, useState } from "react";
import {
  archivedLegacyCount,
  mergeLegacyMarks,
  parseLegacyBackup,
  pendingLegacyMarks,
  type LegacyPreview,
} from "../learning/academyLegacy";
import { useApp } from "../store";

const maxBackupBytes = 1024 * 1024;

export function AcademyLegacyImport() {
  const { state, commit, t } = useApp();
  const [preview, setPreview] = useState<LegacyPreview>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const running = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const notice = useRef<HTMLParagraphElement>(null);
  const archived = archivedLegacyCount(state);
  const pending = preview ? pendingLegacyMarks(state, preview.marks) : [];

  useEffect(() => {
    if (message) notice.current?.focus();
  }, [message]);

  async function read(file: File) {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setPreview(undefined);
    setMessage("");
    setError("");
    try {
      if (file.size > maxBackupBytes) {
        setError("En fazla 1 MB boyutunda bir yedek seç.");
        return;
      }
      setPreview(parseLegacyBackup(await file.text()));
    } catch {
      setError(
        "Yedek açılamadı. Eski Absürd Akademi’den indirilen JSON dosyasını seç.",
      );
    } finally {
      setBusy(false);
      running.current = false;
    }
  }

  function closePreview() {
    setPreview(undefined);
    input.current?.focus();
  }

  async function save() {
    if (running.current || !preview || !pending.length) return;
    running.current = true;
    setBusy(true);
    setError("");
    try {
      await commit((current) => mergeLegacyMarks(current, preview.marks));
      setMessage("Eski bölüm kayıtları arşive eklendi.");
      setPreview(undefined);
    } catch {
      setError(t("saveError"));
    } finally {
      setBusy(false);
      running.current = false;
    }
  }

  return (
    <details className="panel academy-import">
      <summary>Eski Absürd Akademi yedeğini ekle</summary>
      <p>
        Eski uygulamadan indirdiğin JSON dosyasındaki tamamlanmış bölümler ve
        tarihleri bu cihazda arşivlenir. Buradaki çalışma, puan ve tekrar
        kayıtların korunur.
      </p>
      <p>{archived} eski bölüm arşivde</p>
      <label htmlFor="academy-legacy-backup">Absürd Akademi JSON yedeği</label>
      <input
        ref={input}
        id="academy-legacy-backup"
        type="file"
        accept=".json,application/json"
        disabled={busy}
        onChange={(event) => {
          const file = event.currentTarget.files?.[0];
          event.currentTarget.value = "";
          if (file) void read(file);
        }}
      />
      {preview && (
        <>
          <p role="status">
            {pending.length} yeni bölüm kaydı eklenecek.
            {preview.marks.length > pending.length &&
              ` ${preview.marks.length - pending.length} kayıt zaten arşivde.`}
            {preview.ignored > 0 &&
              ` ${preview.ignored} bölüm kaydı doğrulanamadı.`}
          </p>
          <div className="academy-actions">
            <button
              className="primary"
              type="button"
              onClick={() => void save()}
              disabled={busy || !pending.length}
            >
              Arşive ekle
            </button>
            <button
              className="text-button"
              type="button"
              onClick={closePreview}
              disabled={busy}
            >
              Vazgeç
            </button>
          </div>
        </>
      )}
      {busy && <p role="status">Yedek işleniyor…</p>}
      {message && (
        <p ref={notice} role="status" tabIndex={-1}>
          {message}
        </p>
      )}
      {error && <p role="alert">{error}</p>}
    </details>
  );
}
