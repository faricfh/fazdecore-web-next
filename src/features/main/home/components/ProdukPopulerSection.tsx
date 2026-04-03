import ProdukService from '@/features/admin/produk/api/produk.service';
import ProdukGrid from '../../produk/components/ProdukGrid'


export default async function ProdukPopulerSection({ isLoading }: { isLoading?: boolean }) {

  const { data: listProduk } = await ProdukService.getListProduk({
    perPage: 3,
    sort: "-jumlah_lihat",
  });

  return (
    <ProdukGrid
      tag="Terpopuler"
      title={<>Favorit <em>Klien</em> Kami</>}
      items={listProduk}
      isLoading={isLoading}
    />
  )
}