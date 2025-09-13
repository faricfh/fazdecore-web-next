export default function ProdukItemSkeleton() {
  return (
    <div className="relative p-4 border border-white/10 rounded-xl bg-dark-gray-300/40 animate-pulse aspect-[3/4]">
      {/* Teks skeleton */}
      <div className="absolute inset-0 flex flex-col justify-end p-4">
        <div
          className="h-6 bg-dark-gray-400 rounded-lg mb-2"
          style={{ width: "70%" }}
        ></div>
        <div
          className="h-4 bg-dark-gray-400 rounded-lg"
          style={{ width: "50%" }}
        ></div>
      </div>
    </div>
  );
}
