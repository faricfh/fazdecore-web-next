import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Pencil } from "lucide-react";
import type { Paket } from "@features/admin/paket/types";

type Props = {
  paket: Paket;
};

function formatRupiah(amount: number | null | undefined) {
  if (amount == null) return "-";
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);
}

export default function PaketReadCard({ paket }: Props) {
  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="pt-6 space-y-6">
          <div className="flex flex-col sm:flex-row gap-6">
            {paket.url_gambar ? (
              <div className="w-full sm:w-[200px] h-[160px] overflow-hidden rounded-lg border bg-gray-100 shrink-0">
                <Image
                  src={paket.url_gambar}
                  alt={paket.nama ?? "gambar"}
                  width={200}
                  height={160}
                  className="object-cover w-full h-full"
                />
              </div>
            ) : (
              <div className="w-full sm:w-[200px] h-[160px] rounded-lg border bg-gray-100 flex items-center justify-center shrink-0">
                <span className="text-xs text-muted-foreground italic">Tidak ada gambar</span>
              </div>
            )}

            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Nama</p>
                  <p className="text-sm font-medium">{paket.nama ?? "-"}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Slug</p>
                  <p className="text-sm font-mono">{paket.slug ?? "-"}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Harga</p>
                  <p className="text-sm">
                    {formatRupiah(paket.harga_min)}
                    {paket.harga_max != null && paket.harga_max !== paket.harga_min
                      ? ` – ${formatRupiah(paket.harga_max)}`
                      : ""}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Urutan</p>
                  <p className="text-sm tabular-nums">{paket.urutan ?? 0}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      paket.is_active
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                    }`}
                  >
                    {paket.is_active ? "Aktif" : "Nonaktif"}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Unggulan</p>
                  {paket.is_featured ? (
                    <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                      Unggulan
                    </span>
                  ) : (
                    <span className="text-sm text-muted-foreground">-</span>
                  )}
                </div>
              </div>

              {paket.deskripsi && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Deskripsi</p>
                  <p className="text-sm whitespace-pre-line">{paket.deskripsi}</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Items */}
      <Card>
        <CardContent className="pt-6">
          <p className="text-sm font-medium mb-3">
            Item / Keuntungan Paket
            <span className="ml-2 text-xs text-muted-foreground font-normal">
              ({paket.items?.length ?? 0} item)
            </span>
          </p>
          {!paket.items || paket.items.length === 0 ? (
            <p className="text-sm text-muted-foreground italic py-4 text-center border rounded-md">
              Belum ada item.
            </p>
          ) : (
            <ul className="divide-y border rounded-md">
              {paket.items.map((item, idx) => (
                <li key={item.id ?? idx} className="flex items-center gap-3 px-4 py-3">
                  <span className="text-xs text-muted-foreground w-6 shrink-0 text-center tabular-nums">{item.urutan}</span>
                  <span className="text-sm">{item.nama}</span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button asChild variant="outline">
          <Link href="/admin/paket">Kembali</Link>
        </Button>
        <Button asChild>
          <Link href={`/admin/paket/${paket.id}/edit`}>
            <Pencil className="size-4" />
            Ubah
          </Link>
        </Button>
      </div>
    </div>
  );
}
