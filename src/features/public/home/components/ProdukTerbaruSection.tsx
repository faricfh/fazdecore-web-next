import { Suspense } from 'react'
import ProdukService from '@/features/admin/produk/api/produk.service';
import ProdukGrid from '../../produk/components/ProdukGrid'
import { ProdukGridSkeleton } from '../../produk/components/ProdukGridSkeleton'

async function ProdukTerbaruContent() {
  const { data: listProduk } = await ProdukService.getListProduk({
    perPage: 4,
    sort: "-created_at",
  });

  return (
    <ProdukGrid
      tag="Baru"
      title={<>Pilihan Dekorasi <em>Terbaru</em></>}
      items={listProduk}
      tinted
    />
  )
}

export default function ProdukTerbaruSection() {
  return (
    <Suspense fallback={<ProdukGridSkeleton tinted />}>
      <ProdukTerbaruContent />
    </Suspense>
  )
}