import ProdukService from "@features/admin/produk/api/produk.service";
import { formatRupiah } from "@/utils/currency";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SwiperProduk from "@/features/main/home/widgets/SwiperProduk";
import ShareButtons from "@/features/main/dekorasi/components/ShareButtons";
import ViewTracker from "@/features/main/dekorasi/components/ViewTracker";
import ProductJsonLd from "@/features/main/seo/components/ProductJsonLd";
import BreadcrumbJsonLd from "@/features/main/seo/components/BreadcrumbJsonLd";
import { ABSOLUTE_URL } from "@/constants/site";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const produk = await ProdukService.getDetailProdukBySlug(slug);
  if (!produk) {
    return { title: "Dekorasi Tidak Ditemukan" };
  }
  const stripHtml = (html?: string | null) =>
    html ? html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : undefined;
  const description = stripHtml(produk.deskripsi)?.slice(0, 160);
  const url = ABSOLUTE_URL(`/dekorasi/${slug}`);
  return {
    title: produk.nama ?? "Detail Dekorasi",
    description,
    alternates: { canonical: url },
    openGraph: {
      title: produk.nama ?? "Detail Dekorasi",
      description,
      url,
      type: "website",
      images: produk.url_gambar
        ? [{ url: produk.url_gambar, width: 1200, height: 630, alt: produk.nama ?? "Dekorasi" }]
        : undefined,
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

  return (
    <>
      <ViewTracker produkId={produk.id!} />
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
        offer={
          typeof produk.harga === "number" && produk.harga > 0
            ? { price: produk.harga!, priceCurrency: "IDR", availability: "InStock" }
            : null
        }
      />

      <section className="container-section py-10 pb-28 md:py-12 md:pb-12">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="overflow-hidden rounded-3xl border border-[#e8ddcc] bg-white p-3 shadow-[0_18px_34px_-26px_rgb(80_56_26_/_0.8)]">
            <Image
              width={900}
              height={900}
              src={produk.url_gambar!}
              alt={produk.nama!}
              className="h-auto max-h-[720px] w-full rounded-2xl object-cover"
              priority
            />
          </div>

          <div className="section-shell p-6 md:p-8">
            <p className="section-kicker mb-2">{produk.nama_kategori}</p>
            <h1 className="text-3xl font-semibold text-[#4b3923] md:text-4xl">{produk.nama}</h1>
            <p className="mt-3 text-2xl font-semibold text-[#9a7848]">{formatRupiah(produk.harga!)}</p>

            <div
              className="mt-5 text-sm leading-relaxed text-[#776a5a] md:text-base"
              dangerouslySetInnerHTML={{
                __html: produk.deskripsi!,
              }}
            />

            <p className="mt-5 text-sm text-[#8b7b67]">
              Dilihat {produk.jumlah_lihat!.toLocaleString("id-ID")} kali
            </p>

            <div className="mt-6 hidden flex-wrap items-center gap-3 md:flex">
              <a
                href={produk?.link_hubungi_wa || ""}
                target="_blank"
                className="btn-gold"
                rel="noopener noreferrer"
              >
                Hubungi Sekarang
              </a>
            </div>

            <ShareButtons produk={produk} />
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-3xl font-semibold text-[#4e3a24] md:text-4xl">Rekomendasi Dekorasi Serupa</h2>
          <p className="mt-2 text-sm text-[#7a6c5b] md:text-base">
            Lihat beberapa pilihan lain dengan gaya atau rentang harga yang mirip.
          </p>
          <div className="mt-5">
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
              <p className="text-base italic text-[#7f715f]">Belum ada rekomendasi untuk dekorasi ini.</p>
            )}
          </div>
        </div>
      </section>

      <div className="bg-bar-main fixed inset-x-0 bottom-0 z-[65] border-t border-[#eadfcd] px-4 py-3 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#9b886d]">Mulai Dari</p>
            <p className="text-sm font-semibold text-[#5a4328]">{formatRupiah(produk.harga!)}</p>
          </div>
          <a
            href={produk?.link_hubungi_wa || ""}
            target="_blank"
            className="btn-gold px-5 py-2.5 text-xs"
            rel="noopener noreferrer"
          >
            Hubungi Sekarang
          </a>
        </div>
      </div>
    </>
  );
}
