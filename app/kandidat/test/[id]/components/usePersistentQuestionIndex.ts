import { useEffect, useRef } from "react";

// Simpan nomor soal terakhir di localStorage agar setelah error / muat ulang
// kandidat kembali ke soal yang sama, bukan ke soal nomor 1.
export function usePersistentQuestionIndex(
  storageKey: string | null,
  total: number,
  index: number,
  setIndex: (i: number) => void
) {
  const restoredKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!storageKey || total === 0 || restoredKeyRef.current === storageKey) return;
    restoredKeyRef.current = storageKey;
    try {
      const saved = parseInt(localStorage.getItem(storageKey) || "", 10);
      if (saved > 0 && saved < total) setIndex(saved);
    } catch {}
  }, [storageKey, total]);

  useEffect(() => {
    if (!storageKey || restoredKeyRef.current !== storageKey) return;
    try { localStorage.setItem(storageKey, String(index)); } catch {}
  }, [storageKey, index]);
}

// Error dengan penanda bahwa server menyatakan sesi memang tidak ada (bukan gangguan jaringan)
export function sessionError(status: number) {
  const err: Error & { sessionInvalid?: boolean } = new Error(
    status === 404
      ? "Sesi tes tidak ditemukan."
      : 'Server sedang sibuk. Silakan klik "Coba Lagi".'
  );
  err.sessionInvalid = status === 404;
  return err;
}

export function toFriendlyLoadError(error: any) {
  if (error instanceof TypeError) {
    return new Error('Koneksi internet terputus. Periksa koneksi Anda lalu klik "Coba Lagi". Jawaban Anda tetap tersimpan.');
  }
  return error;
}
