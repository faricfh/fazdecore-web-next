import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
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
        <CardDescription>Informasi kategori</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-[220px_1fr]">
          <div className="md:sticky md:top-4">
            {kategori.url_gambar ? (
              <div className="w-full max-w-[220px] aspect-square overflow-hidden rounded-lg border bg-muted/30">
                <Image
                  src={kategori.url_gambar}
                  alt={kategori.nama ?? "gambar"}
                  width={220}
                  height={220}
                  className="object-cover w-full h-full"
                />
              </div>
            ) : (
              <div className="w-full max-w-[220px] aspect-square rounded-lg border bg-muted/30 text-muted-foreground grid place-items-center">
                Tidak ada gambar
              </div>
            )}
          </div>

          <div className="min-w-0">
            <Table>
              <TableBody>
                <TableRow className="odd:bg-muted/40">
                  <TableCell>Nama</TableCell>
                  <TableCell className="font-medium">{kategori.nama ?? "-"}</TableCell>
                </TableRow>
                <TableRow className="odd:bg-muted/40">
                  <TableCell>Jumlah Produk</TableCell>
                  <TableCell>
                    <Link href={`/admin/produk?id_kategori=${kategori.id}`} className="text-primary hover:underline">
                      {jumlahProduk} produk
                    </Link>
                  </TableCell>
                </TableRow>
                {kategori.deskripsi ? (
                  <TableRow className="odd:bg-muted/40">
                    <TableCell>Deskripsi</TableCell>
                    <TableCell>
                      <p className="text-sm text-muted-foreground whitespace-pre-line">
                        {kategori.deskripsi}
                      </p>
                    </TableCell>
                  </TableRow>
                ) : null}
              </TableBody>
            </Table>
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
