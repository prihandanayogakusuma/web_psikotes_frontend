"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCw } from "lucide-react";
import { tryAutoRecover, describeError } from "../../../error-recovery";

export default function TestError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[TestError] Kesalahan saat mengerjakan tes:", error);
    // Di halaman tes, error jenis apa pun langsung dicoba dipulihkan agar kandidat tetap di soalnya
    tryAutoRecover(error, reset, true);
  }, [error, reset]);

  return (
    <div translate="no" className="notranslate min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full text-center border-t-4 border-red-500">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-5">
          <AlertTriangle className="w-8 h-8 text-red-600" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Terjadi Kesalahan Teknis</h2>
        <p className="text-gray-600 text-sm leading-relaxed mb-2">
          Mohon maaf, aplikasi mengalami gangguan. Jawaban Anda yang sudah tersimpan tidak hilang.
        </p>
        <p className="text-gray-400 text-xs mb-6">
          Klik tombol di bawah untuk melanjutkan tes dari soal terakhir yang Anda kerjakan.
        </p>

        <button
          onClick={() => window.location.reload()}
          className="w-full bg-[#242467] hover:bg-[#1a1a52] text-white font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-center"
        >
          <RotateCw className="w-4 h-4 mr-2" />
          Lanjutkan Tes
        </button>

        <p className="text-[10px] text-gray-300 mt-6 break-words font-mono">{describeError(error)}</p>
      </div>
    </div>
  );
}
