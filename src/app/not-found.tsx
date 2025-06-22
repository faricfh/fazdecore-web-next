'use client';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white text-center px-6">
      <h1 className="text-4xl font-extrabold tracking-tight mb-4">
        404 - Halaman Tidak Ditemukan
      </h1>
      <p className="text-lg text-gray-300 mb-6 max-w-md">
        Maaf, halaman yang kamu cari tidak tersedia atau sudah dipindahkan.
      </p>
      <button
        onClick={() => window.location.href = '/'}
        className="border border-white px-5 py-2 rounded-full text-white hover:bg-white hover:text-black transition duration-200 cursor-pointer"
      >
        Kembali ke Beranda
      </button>
    </div>
  );
}
