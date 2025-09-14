export const metadata = { title: "Daftar Komentar" };

export default function Page() {
  return (
    <div className="flex flex-col p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Komentar</h2>
          <p className="text-muted-foreground">Kelola komentar pada konten.</p>
        </div>
      </div>
      <div className="text-muted-foreground">Segera hadir.</div>
    </div>
  );
}

