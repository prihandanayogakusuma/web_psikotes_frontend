"use client";

import { useEffect } from "react";
import { tryAutoRecover, describeError } from "./error-recovery";

// Menangkap error di root layout (pengganti layar "Application error" bawaan Next.js)
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[GlobalError] Kesalahan aplikasi:", error);
    tryAutoRecover(error, reset);
  }, [error, reset]);

  return (
    <html lang="id" translate="no" className="notranslate">
      <head>
        <meta name="google" content="notranslate" />
      </head>
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#f9fafb" }}>
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ background: "#fff", padding: 32, borderRadius: 16, maxWidth: 420, width: "100%", textAlign: "center", borderTop: "4px solid #ef4444", boxShadow: "0 20px 40px rgba(0,0,0,0.12)" }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", margin: "0 0 8px" }}>Terjadi Kesalahan</h2>
            <p style={{ fontSize: 14, color: "#4b5563", margin: "0 0 24px", lineHeight: 1.5 }}>
              Mohon maaf, aplikasi mengalami gangguan. Silakan muat ulang halaman.
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{ width: "100%", background: "#242467", color: "#fff", fontWeight: 700, padding: "12px 16px", border: 0, borderRadius: 12, cursor: "pointer", marginBottom: 12 }}
            >
              Muat Ulang Halaman
            </button>
            <button
              onClick={() => (window.location.href = "/")}
              style={{ width: "100%", background: "#f3f4f6", color: "#374151", fontWeight: 700, padding: "12px 16px", border: 0, borderRadius: 12, cursor: "pointer" }}
            >
              Kembali ke Beranda
            </button>
            <p style={{ fontSize: 10, color: "#d1d5db", marginTop: 24, wordBreak: "break-word", fontFamily: "monospace" }}>{describeError(error)}</p>
          </div>
        </div>
      </body>
    </html>
  );
}
