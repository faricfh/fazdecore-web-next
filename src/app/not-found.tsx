"use client";

export default function NotFound() {
  return (
    <div className="main-surface min-h-screen px-6">
      <div className="container-section flex min-h-screen items-center justify-center py-16">
        <div className="section-shell max-w-xl p-8 text-center sm:p-10">
          <p className="section-kicker mb-2">404</p>
          <h1 className="text-3xl font-semibold text-[#4e3a23] sm:text-4xl">Halaman Tidak Ditemukan</h1>
          <p className="mt-4 text-sm leading-relaxed text-[#766a5a] sm:text-base">
            Halaman yang Anda cari tidak tersedia atau sudah dipindahkan. Silakan kembali ke beranda untuk
            melanjutkan pencarian dekorasi.
          </p>
          <button
            onClick={() => (window.location.href = "/")}
            className="btn-gold mt-7"
            type="button"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
}
