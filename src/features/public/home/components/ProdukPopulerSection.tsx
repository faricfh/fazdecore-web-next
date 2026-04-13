import { Suspense } from 'react'
import ProdukService from '@/features/admin/produk/api/produk.service';
import ProdukGrid from '../../produk/components/ProdukGrid'
import { ProdukGridSkeleton } from '../../produk/components/ProdukGridSkeleton'

async function ProdukPopulerContent() {
  const { data: listProduk } = await ProdukService.getListProduk({
    perPage: 3,
    sort: "-jumlah_lihat",
  });

  return (
    <ProdukGrid
      tag="Terpopuler"
      title={<>Favorit <em>Klien</em> Kami</>}
      items={listProduk}
    />
  )
}

export default function ProdukPopulerSection() {
  return (
    <Suspense fallback={<ProdukGridSkeleton />}>
      <ProdukPopulerContent />
    </Suspense>
  )
}