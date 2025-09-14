import ProdukService from "@features/admin/produk/api/produk.service";
import { formatRupiah } from "@/utils/currency";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SwiperProduk from "@/features/main/home/widgets/SwiperProduk";
import ShareButtons from "@/features/main/dekorasi/components/ShareButtons";
import ProductJsonLd from "@/features/main/seo/components/ProductJsonLd";
import BreadcrumbJsonLd from "@/features/main/seo/components/BreadcrumbJsonLd";
import { ABSOLUTE_URL } from "@/constants/site";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const produk = await ProdukService.getDetailProdukBySlug(slug);
  if (!produk) {
    return { title: "Dekorasi Tidak Ditemukan" };
  }
  const stripHtml = (html?: string | null) => (html ? html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : undefined);
  const description = stripHtml(produk.deskripsi)?.slice(0, 160);
  const url = ABSOLUTE_URL(`/dekorasi/${slug}`);
  return {
    title: produk.nama ?? "Detail Dekorasi",
    description,
    alternates: { canonical: url },
    openGraph: {
      title: produk.nama ?? "Detail Dekorasi",
      description: description,
      url,
      // Next.js Metadata API doesn't support OpenGraph type "product".
      // Use "website" and rely on JSON-LD Product for rich results.
      type: "website",
      images: produk.url_gambar ? [{ url: produk.url_gambar, width: 1200, height: 630, alt: produk.nama ?? "Dekorasi" }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: produk.nama ?? "Detail Dekorasi",
      description,
      images: produk.url_gambar ? [produk.url_gambar] : undefined,
    },
  };
}

interface DekorasiDetailProps {
  params: Promise<{ slug: string }>;
}

export default async function DekorasiDetail({ params }: DekorasiDetailProps) {
  const { slug } = await params;

  const produk = await ProdukService.getDetailProdukBySlug(slug);

  if (!produk) {
    notFound();
  }

  const { data: listProdukRekomendasi } = await ProdukService.getListProduk({
    perPage: 4,
    id_not_in: produk.id,
    harga_min: produk.harga! * 0.5,
    harga_max: produk.harga! * 1.5,
  });

  await ProdukService.updateJumlahLihat(produk.id!);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: ABSOLUTE_URL("/") },
          { name: "Dekorasi", url: ABSOLUTE_URL("/dekorasi") },
          { name: produk.nama!, url: ABSOLUTE_URL(`/dekorasi/${slug}`) },
        ]}
      />
      <ProductJsonLd
        name={produk.nama!}
        url={ABSOLUTE_URL(`/dekorasi/${slug}`)}
        description={produk.deskripsi || undefined}
        images={produk.url_gambar ? [produk.url_gambar] : []}
        sku={produk.id ?? undefined}
        category={produk.nama_kategori}
        offer={typeof produk.harga === "number" && produk.harga > 0 ? { price: produk.harga!, priceCurrency: "IDR", availability: "InStock" } : null}
      />
      <div className="py-12">
        <div className="container-section">
        {/* <EnsureToUpdateJumlahLihat produk={produk} /> */}
        <div className="lg:flex lg:space-x-10">
          {/* Gambar Produk */}
          <div className="lg:w-1/2 mb-8 lg:mb-0">
            <Image
              width={700}
              height={700}
              src={produk.url_gambar!}
              alt={produk.nama!}
              className="w-full h-auto max-h-[700px] rounded-xl object-cover transition-transform duration-300 transform hover:scale-105 border border-white/10"
            />
          </div>

          {/* Informasi Produk */}
          <div className="lg:w-1/2">
            {/* Nama Kategori */}
            <p className="text-sm text-gray-400 mb-2 uppercase tracking-wide">
              {produk.nama_kategori}
            </p>
            {/* Nama Produk */}
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              {produk.nama}
            </h1>
            {/* Harga Produk */}
            <p className="text-gold text-2xl font-semibold mb-6">
              {formatRupiah(produk.harga!)}
            </p>

            {/* Deskripsi Produk */}
            <div
              className="text-light-gray lg:text-lg mb-8 leading-relaxed whitespace-pre-line"
              dangerouslySetInnerHTML={{
                __html: produk.deskripsi!,
              }}
            ></div>

            {/* Jumlah Dilihat dan Like */}
            <div className="flex items-center space-x-6 mb-8">
              <p className="text-light-gray">
                Dilihat {produk.jumlah_lihat!.toLocaleString("id-ID")} Kali
              </p>
              {/* Tombol Like */}
              {/* <button
              //onClick={handleLike}
              className="flex items-center space-x-2 text-light-gray hover:text-gold transition duration-300 ease-in-out"
            >
              <HandThumbUpIcon className="h-6 w-6" />
              <span>100xxx</span>
            </button> */}
            </div>

            {/* Tombol Hubungi Sekarang */}
            <a
              href={produk?.link_hubungi_wa || ""}
              target="_blank"
              className="bg-gold text-white py-3 px-8 rounded-full hover:bg-gold/80 transition duration-300 ease-in-out shadow-[var(--shadow-elevated)]"
            >
              Hubungi Sekarang
            </a>

            {/* Tombol Share */}
            <ShareButtons produk={produk} />
          </div>
        </div>

        {/* Produk Terkait */}
        <div className="mt-12">
          <h2 className="text-xl lg:text-2xl font-semibold text-white mb-6">
            <span className="heading-gradient">Rekomendasi</span> untuk anda
          </h2>
          {listProdukRekomendasi.length > 0 ? (
            <SwiperProduk
              listProduk={listProdukRekomendasi}
              jumlahPlaceholder={4}
              breakpoints={{
                480: { slidesPerView: 2 },
                640: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
              }}
              classNameSwiper="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
              classNameSkeleton="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 grid-rows-1 gap-5"
            />
          ) : (
            <p className="text-white text-base italic">
              Belum ada rekomendasi untuk dekorasi ini.
            </p>
          )}
        </div>
        </div>
      </div>
    </>
  );
}
