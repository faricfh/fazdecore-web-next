"use client";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-center px-6">
      <h1 className="text-4xl font-extrabold tracking-tight text-gray-800 mb-4">
        404 - Halaman Tidak Ditemukan
      </h1>
      <p className="text-lg text-gray-600 mb-6 max-w-md">
        Maaf, halaman yang kamu cari tidak tersedia atau sudah dipindahkan.
      </p>
      <button
        onClick={() => (window.location.href = "/")}
        className="border border-gray-800 px-5 py-2 rounded-full text-gray-800 hover:bg-gray-800 hover:text-white transition duration-200 cursor-pointer"
      >
        Kembali ke Beranda
      </button>
    </div>
  );
}
