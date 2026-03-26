import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import PaketService from "@features/admin/paket/api/paket.service";
import { formatRupiah } from "@/utils/currency";
import { ABSOLUTE_URL } from "@/constants/site";
import HubungiButton from "@/features/main/home/components/HubungiButton";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  // Ambil paket by slug via list+filter
  const { data: list } = await PaketService.getListPaket({
    is_active: 1,
    perPage: 50,
  });
  const paket = list?.find((p) => p.slug === slug);

  if (!paket) return { title: "Paket Tidak Ditemukan" };

  return {
    title: `${paket.nama} — Paket Dekorasi FazDecore`,
    description: paket.deskripsi ?? `Detail paket dekorasi ${paket.nama} dari FazDecore Bandung.`,
    alternates: { canonical: ABSOLUTE_URL(`/paket/${slug}`) },
    openGraph: {
      title: `${paket.nama} — FazDecore`,
      description: paket.deskripsi ?? "",
      url: ABSOLUTE_URL(`/paket/${slug}`),
      images: paket.url_gambar ? [{ url: paket.url_gambar, alt: paket.nama ?? "" }] : [],
    },
  };
}

export default async function PaketDetailPage({ params }: Props) {
  const { slug } = await params;

  // Cari paket berdasarkan slug (detail endpoint: GET /api/paket/by-slug/{slug})
  const url = `${process.env.NEXT_PUBLIC_BASE_URL}/api/paket/by-slug/${slug}`;
  let paket;
  try {
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) notFound();
    const json = await res.json();
    paket = json.data;
  } catch {
    notFound();
  }

  if (!paket) notFound();

  const hasHarga = paket.harga_min != null || paket.harga_max != null;
  const items: { id?: number; nama?: string }[] = paket.items ?? [];

  return (
    <section className="page-bg container-section py-10 md:py-14">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm text-[#a08060]">
        <Link href="/" className="hover:text-[#7c5f39] transition">Beranda</Link>
        <span>/</span>
        <Link href="/paket" className="hover:text-[#7c5f39] transition">Paket</Link>
        <span>/</span>
        <span className="text-[#4f3b24]">{paket.nama}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gambar */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#e8dece] bg-image-placeholder">
          {paket.url_gambar ? (
            <Image
              src={paket.url_gambar}
              alt={paket.nama ?? "Paket Dekorasi"}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-[#d5c5aa]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
          {paket.is_featured && (
            <div className="absolute left-4 top-4 rounded-full bg-[#c5a46d] px-3 py-1 text-sm font-semibold text-white shadow">
              Unggulan
            </div>
          )}
        </div>

        {/* Detail */}
        <div className="flex flex-col">
          <h1 className="section-title text-3xl md:text-4xl">{paket.nama}</h1>

          {hasHarga && (
            <p className="mt-3 text-xl font-semibold text-[#9d7a49]">
              {paket.harga_min != null && paket.harga_max != null
                ? `${formatRupiah(paket.harga_min)} – ${formatRupiah(paket.harga_max)}`
                : paket.harga_min != null
                ? `Mulai ${formatRupiah(paket.harga_min)}`
                : `Hingga ${formatRupiah(paket.harga_max)}`}
            </p>
          )}

          {paket.deskripsi && (
            <p className="mt-4 text-sm leading-relaxed text-[#786b5b] md:text-base">{paket.deskripsi}</p>
          )}

          {/* Item list */}
          {items.length > 0 && (
            <div className="mt-6">
              <h2 className="mb-3 text-lg font-semibold text-[#4f3b24]">Yang Sudah Termasuk</h2>
              <ul className="space-y-2">
                {items.map((item, i) => (
                  <li key={item.id ?? i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f5ebe0] text-[#c5a46d]">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="text-sm text-[#6b5c47]">{item.nama}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* CTA */}
          <div className="mt-auto pt-8 flex flex-wrap gap-3">
            <HubungiButton className="btn-gold">
              Pesan Paket Ini
            </HubungiButton>
            <Link href="/paket" className="btn-outline">
              Lihat Paket Lain
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
