import ProdukService from '@/features/admin/produk/api/produk.service';
import ProdukGrid from '../../produk/components/ProdukGrid'


export default async function ProdukTerbaruSection({ isLoading }: { isLoading?: boolean }) {

  const { data: listProduk } = await ProdukService.getListProduk({
    perPage: 3,
  });

  return (
    <ProdukGrid
      tag="Baru"
      title={<>Pilihan Dekorasi <em>Terbaru</em></>}
      items={listProduk}
      isLoading={isLoading}
    />
  )
}