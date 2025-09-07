import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Separator } from "@/components/ui/Separator";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import type { Kategori } from "@/types/kategori";
import { ROUTES } from "@/constants/routes";

type Props = {
  kategori: Kategori;
};

export default function KategoriReadCard({ kategori }: Props) {
  const jumlahProduk = kategori.jumlah_produk ?? 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{kategori.nama ?? "Detail Kategori"}</CardTitle>
        <CardDescription>Detail kategori</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-[260px_1fr]">
          <div className="md:sticky md:top-4 space-y-3">
            {kategori.url_gambar ? (
              <div className="w-full max-w-[260px] aspect-square overflow-hidden rounded-xl border bg-muted/30">
                <Image
                  src={kategori.url_gambar}
                  alt={kategori.nama ?? "gambar"}
                  width={260}
                  height={260}
                  className="object-cover w-full h-full"
                />
              </div>
            ) : (
              <div className="w-full max-w-[260px] aspect-square rounded-xl border bg-muted/30 text-muted-foreground grid place-items-center">
                Tidak ada gambar
              </div>
            )}
            <p className="text-xs text-muted-foreground">Gambar Kategori</p>
          </div>

          <div className="min-w-0 space-y-4">
            <div className="grid gap-4">
              <div className="grid gap-1 md:grid-cols-[200px_1fr] items-start">
                <div className="text-sm text-muted-foreground">Nama</div>
                <div className="text-sm font-medium">{kategori.nama ?? "-"}</div>
              </div>
              <Separator className="opacity-60" />
              <div className="grid gap-1 md:grid-cols-[200px_1fr] items-start">
                <div className="text-sm text-muted-foreground">Jumlah Produk</div>
                <div className="text-sm">
                  <Link href={`/admin/produk?id_kategori=${kategori.id}`} className="text-primary hover:underline">
                    {jumlahProduk} produk
                  </Link>
                </div>
              </div>
              <Separator className="opacity-60" />
              <div className="grid gap-1 md:grid-cols-[200px_1fr] items-start">
                <div className="text-sm text-muted-foreground">Deskripsi</div>
                <div className="text-sm text-muted-foreground whitespace-pre-line">
                  {kategori.deskripsi?.trim() ? kategori.deskripsi : "—"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 justify-between">
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href={ROUTES.ADMIN.KATEGORI}>Kembali</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href={`/admin/produk?id_kategori=${kategori.id}`}>Lihat Produk</Link>
          </Button>
        </div>
        {kategori.slug ? (
          <Button asChild variant="link">
            <Link href={`/dekorasi?kategori=${kategori.slug}`} target="_blank" rel="noopener noreferrer">
              Buka di Dekorasi
            </Link>
          </Button>
        ) : null}
      </CardFooter>
    </Card>
  );
}
