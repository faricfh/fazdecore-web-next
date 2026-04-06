import PengaturanService from "@features/admin/pengaturan/api/pengaturan.service";
import Link from "next/link";
import { Pengaturan } from "@/types/pengaturan";
import Image from "next/image";
import FacebookIcon from "@/shared/icons/FacebookIcon";
import InstagramIcon from "@/shared/icons/InstagramIcon";

export default async function Footer_2() {
  const pengaturan: Pengaturan = await PengaturanService.getDetailPengaturanAll();

  return (
    <footer className="footer-bg mt-auto border-t text-[#59462d]">
      <div className="container-section py-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr_1fr_0.8fr]">
          <div>
            <Image width={96} height={96} src="/images/logo/logo.png" alt="FazDecore Logo" className="mb-4" />
            <h2 className="mb-3 text-2xl font-semibold">FazDecore</h2>
            <p className="max-w-lg text-sm leading-relaxed text-[#7a6a53]">{pengaturan?.deskripsi}</p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Navigasi</h3>
            <ul className="space-y-2 text-sm text-[#7a6a53]">
              <li>
                <Link href="/" className="transition hover:text-[#4d3922]">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/dekorasi" className="transition hover:text-[#4d3922]">
                  Dekorasi
                </Link>
              </li>
              <li>
                <Link href="/kategori" className="transition hover:text-[#4d3922]">
                  Kategori
                </Link>
              </li>
              <li>
                <Link href="/paket" className="transition hover:text-[#4d3922]">
                  Paket
                </Link>
              </li>
              <li>
                <Link href="/layanan" className="transition hover:text-[#4d3922]">
                  Layanan
                </Link>
              </li>
              <li>
                <Link href="/testimoni" className="transition hover:text-[#4d3922]">
                  Testimoni
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Kontak Kami</h3>
            <input
              id="wa-link"
              type="hidden"
              value={`https://wa.me/${
                pengaturan?.no_whatsapp || ""
              }?text=Halo%20Fazdecore%2C%20saya%20tertarik%20dengan%20dekorasi%20yang%20Anda%20tawarkan.%20Mohon%20informasi%20lebih%20lanjut%20mengenai%20pemesanan...`}
            />
            <ul className="space-y-2 text-sm text-[#7a6a53]">
              <li>{pengaturan?.alamat}</li>
              <li>
                Email: {" "}
                <a href={`mailto:${pengaturan?.email}`} className="underline underline-offset-4">
                  {pengaturan?.email}
                </a>
              </li>
              <li>Telepon: {pengaturan?.telepon}</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Media Sosial</h3>
            <div className="flex gap-2">
              <a
                href={pengaturan?.facebook || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd3bf] text-[#715838] transition hover:bg-white"
              >
                <FacebookIcon />
              </a>
              <a
                href={pengaturan?.instagram || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd3bf] text-[#715838] transition hover:bg-white"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-divider border-t py-4 text-center text-sm text-[#8b7a62]">
        &copy; {new Date().getFullYear()} FazDecore. All rights reserved.
      </div>
    </footer>
  );
}
