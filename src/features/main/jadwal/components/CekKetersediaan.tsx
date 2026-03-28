"use client";

import { useState } from "react";
import type { Jadwal, JadwalStatus } from "@features/admin/jadwal/types";

type ResultState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "available" }
  | { status: "unavailable"; jadwal: Jadwal }
  | { status: "error"; message: string };

const STATUS_INFO: Record<JadwalStatus, { label: string; desc: string; bg: string; icon: string }> = {
  tersedia: {
    label: "Tersedia",
    desc: "Tanggal ini tersedia. Segera hubungi kami untuk konsultasi dan booking.",
    bg: "bg-green-50 border-green-200 text-green-800",
    icon: "✓",
  },
  terpesan: {
    label: "Terpesan",
    desc: "Tanggal ini sudah dipesan. Silakan pilih tanggal lain atau hubungi kami untuk informasi lebih lanjut.",
    bg: "bg-yellow-50 border-yellow-200 text-yellow-800",
    icon: "⚠",
  },
  blokir: {
    label: "Tidak Tersedia",
    desc: "Tanggal ini tidak bisa dipilih. Silakan pilih tanggal lain.",
    bg: "bg-red-50 border-red-200 text-red-800",
    icon: "✕",
  },
};

export default function CekKetersediaan() {
  const [tanggal, setTanggal] = useState("");
  const [result, setResult] = useState<ResultState>({ status: "idle" });

  const handleCek = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tanggal) return;

    setResult({ status: "loading" });
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/jadwal/cek-tanggal/${tanggal}`
      );
      const json = await res.json();

      if (!res.ok) {
        setResult({ status: "error", message: json.message ?? "Terjadi kesalahan." });
        return;
      }

      if (json.tersedia === true && json.data === null) {
        setResult({ status: "available" });
      } else {
        setResult({ status: "unavailable", jadwal: json.data });
      }
    } catch {
      setResult({ status: "error", message: "Gagal terhubung ke server. Coba lagi." });
    }
  };

  // Format tanggal Indonesia
  const formatTanggal = (tgl: string) =>
    new Date(tgl).toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div className="section-shell p-6 md:p-8">
      <div className="mx-auto max-w-xl">
        <p className="section-kicker mb-2 text-center">Cek Ketersediaan</p>
        <h2 className="section-title mb-2 text-center text-2xl md:text-3xl">
          Cek Tanggal Acara Anda
        </h2>
        <p className="mb-6 text-center text-sm text-[#786b5b] md:text-base">
          Masukkan tanggal acara Anda untuk mengecek ketersediaan jadwal dekorasi.
        </p>

        <form onSubmit={handleCek} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="date"
            value={tanggal}
            min={todayStr}
            onChange={(e) => {
              setTanggal(e.target.value);
              setResult({ status: "idle" });
            }}
            required
            className="input-clean flex-1"
            aria-label="Pilih tanggal acara"
          />
          <button
            type="submit"
            disabled={result.status === "loading" || !tanggal}
            className="btn-gold disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {result.status === "loading" ? (
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
                Mengecek…
              </span>
            ) : (
              "Cek Tanggal"
            )}
          </button>
        </form>

        {/* Hasil */}
        {result.status === "available" && (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-500 text-sm font-bold text-white">
              ✓
            </span>
            <div>
              <p className="font-semibold text-green-800">
                {tanggal ? formatTanggal(tanggal) : "Tanggal ini"} tersedia!
              </p>
              <p className="mt-0.5 text-sm text-green-700">
                Tanggal tersebut masih tersedia. Segera hubungi kami untuk konsultasi dan booking.
              </p>
            </div>
          </div>
        )}

        {result.status === "unavailable" && (() => {
          const s = result.jadwal?.status as JadwalStatus | undefined;
          const info = s ? STATUS_INFO[s] : STATUS_INFO["blokir"];
          return (
            <div className={`mt-5 flex items-start gap-3 rounded-xl border px-4 py-3 ${info.bg}`}>
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-current/20 text-sm font-bold">
                {info.icon}
              </span>
              <div>
                <p className="font-semibold">{info.label}</p>
                <p className="mt-0.5 text-sm">{info.desc}</p>
                {result.jadwal?.catatan && (
                  <p className="mt-1 text-xs opacity-80">Catatan: {result.jadwal.catatan}</p>
                )}
              </div>
            </div>
          );
        })()}

        {result.status === "error" && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {result.message}
          </div>
        )}
      </div>
    </div>
  );
}
