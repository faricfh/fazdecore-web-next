export default function ProdukItemSkeleton() {
  return (
    <div className="relative aspect-[3/4] animate-pulse overflow-hidden rounded-2xl border border-[#ece1d2] bg-[#fbf7f0] p-4">
      <div className="absolute inset-0 flex flex-col justify-end p-4">
        <div className="mb-2 h-6 rounded-lg bg-[#ece2d1]" style={{ width: "70%" }} />
        <div className="h-4 rounded-lg bg-[#ece2d1]" style={{ width: "50%" }} />
      </div>
    </div>
  );
}
