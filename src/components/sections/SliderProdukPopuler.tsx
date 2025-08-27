import ProdukService from "@features/admin/produk/api/produk.service";
import SwiperProduk from "../widget/SwiperProduk";

export default async function SliderProdukPopuler() {
  const { data: listProduk } = await ProdukService.getListProduk({
    perPage: 5,
    sort: "-jumlah_lihat",
  });

  return (
    <div className="px-6 lg:px-12 py-10">
      <div className="flex flex-col lg:flex-row items-start">
        {/* Bagian Judul dan Deskripsi */}
        <div className="lg:w-1/3 mb-8 lg:mb-0">
          <h2 className="text-3xl lg:text-4xl font-semibold mb-2">
            <span className="text-gold">Dekorasi</span>{" "}
            <span className="text-white">Populer</span>
          </h2>
          <div className="w-1/2 lg:w-1/4 border-t-2 border-gold mb-4"></div>
          <p className="text-sm text-light-gray lg:text-base">
            Jelajahi koleksi dekorasi yang paling digemari oleh pelanggan kami.
            Produk-produk populer ini telah menjadi pilihan utama untuk
            mempercantik berbagai acara istimewa. Temukan dekorasi favorit Anda
            dan jadikan momen spesial Anda semakin berkesan.
          </p>
        </div>

        {/* Bagian Konten Produk */}
        <div className="w-full lg:w-2/3 lg:ml-8">
          <SwiperProduk listProduk={listProduk} />
        </div>
      </div>
    </div>
  );
}
