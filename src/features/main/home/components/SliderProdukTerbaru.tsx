import ProdukService from "@features/admin/produk/api/produk.service";
import SwiperProduk from "../widgets/SwiperProduk";

export default async function SliderProdukTerbaru() {
  const { data: listProduk } = await ProdukService.getListProduk({
    perPage: 5,
  });

  return (
    <section className="container-section py-10 md:py-12">
      <div className="section-shell p-6 md:p-8">
        <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="section-kicker mb-2">Koleksi Baru</p>
            <h2 className="section-title text-3xl md:text-4xl">Pilihan Dekorasi Terbaru</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#7a6d5d] md:text-base">
              Inspirasi dekorasi terbaru FazDecore untuk Anda yang ingin tampilan fresh dengan sentuhan premium.
            </p>
          </div>
        </div>
        <SwiperProduk listProduk={listProduk} />
      </div>
    </section>
  );
}
