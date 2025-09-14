export const metadata = { title: "Daftar Event Acara" };

export default function Page() {
  return (
    <div className="flex flex-col p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Event Acara</h2>
          <p className="text-muted-foreground">Kelola event acara dari pesanan.</p>
        </div>
      </div>
      <div className="text-muted-foreground">Segera hadir.</div>
    </div>
  );
}

