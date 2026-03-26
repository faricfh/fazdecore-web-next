export default function ProdukItemSkeleton() {
  return (
    <div className="skeleton-bg relative aspect-[3/4] animate-pulse overflow-hidden rounded-2xl border border-[#ece1d2] p-4">
      <div className="absolute inset-0 flex flex-col justify-end p-4">
        <div className="skeleton-shimmer mb-2 h-6 rounded-lg" style={{ width: "70%" }} />
        <div className="skeleton-shimmer h-4 rounded-lg" style={{ width: "50%" }} />
      </div>
    </div>
  );
}
