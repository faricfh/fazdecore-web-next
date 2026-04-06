import Link from 'next/link'
import { Button } from '@/components/public-ui/Button'
import "@/styles/main.css";

export default function NotFound() {
  return (
    <div className="fd-notfound">
      <div className="fd-notfound__deco" aria-hidden>404</div>

      <div className="fd-notfound__content">
        <p className="fd-notfound__tag">Halaman Tidak Ditemukan</p>
        <h1 className="fd-notfound__title">
          Oops, Halaman <em>Tidak</em> Ada
        </h1>
        <p className="fd-notfound__desc">
          Halaman yang Anda cari mungkin sudah dipindahkan, dihapus,
          atau URL yang dimasukkan tidak sesuai.
        </p>

        <div className="fd-notfound__actions">
          <Button variant="dark" asChild>
            <Link href="/">Kembali ke Beranda</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dekorasi">Lihat Katalog</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}