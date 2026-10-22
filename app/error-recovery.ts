// Logika pemulihan otomatis yang dipakai bersama oleh error.tsx & global-error.tsx
const RECOVERY_KEY = "app_error_recovery_at";

export function tryAutoRecover(error: Error | undefined, reset: () => void, reloadOnUnknown = false) {
  // Maks. 1x per 10 detik agar tidak looping
  let lastAttempt = 0;
  try { lastAttempt = Number(sessionStorage.getItem(RECOVERY_KEY) || 0); } catch {}
  if (Date.now() - lastAttempt < 10000) return;
  try { sessionStorage.setItem(RECOVERY_KEY, Date.now().toString()); } catch {}

  const msg = `${error?.name || ""} ${error?.message || ""}`;
  if (/ChunkLoadError|Loading chunk|Loading CSS chunk|Failed to fetch dynamically imported module/i.test(msg)) {
    // Versi aplikasi baru saja di-deploy: muat ulang untuk mengambil file terbaru
    window.location.reload();
  } else if (/removeChild|insertBefore|NotFoundError|not a child of this node/i.test(msg)) {
    // DOM diubah oleh Google Translate / ekstensi browser: render ulang komponen
    reset();
  } else if (reloadOnUnknown) {
    window.location.reload();
  }
}

export function describeError(error: (Error & { digest?: string }) | undefined) {
  if (!error) return "";
  return [error.name, error.message, error.digest && `digest: ${error.digest}`]
    .filter(Boolean)
    .join(" | ")
    .slice(0, 300);
}
