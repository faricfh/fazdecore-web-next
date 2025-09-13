import PengaturanService from "@features/admin/pengaturan/api/pengaturan.service";
import Link from "next/link";
import { Pengaturan } from "@/types/pengaturan";
import Image from "next/image";
import FacebookIcon from "@/shared/icons/FacebookIcon";
import InstagramIcon from "@/shared/icons/InstagramIcon";

export default async function Footer() {
  const pengaturan: Pengaturan =
    await PengaturanService.getDetailPengaturanAll();

  return (
    <footer className="text-white mt-auto border-t border-white/10">
      <div className="container-section flex flex-col lg:flex-row lg:justify-between lg:items-start py-10">
        {/* Logo dan Deskripsi */}
        <div className="flex flex-col items-start mb-8 lg:mb-0">
          <Image
            width={96}
            height={96}
            src="/images/logo/logo.png"
            alt="FazDecore Logo"
            className="mb-4"
          />
          <h1 className="text-2xl font-bold text-gold mb-2">FazDecore</h1>
          <p className="ext-center lg:text-left lg:max-w-lg text-gray-300">
            {pengaturan?.deskripsi}
          </p>
        </div>

        {/* Navigasi dan Informasi Kontak */}
        <div className="flex flex-col lg:flex-row lg:space-x-8">
          {/* Navigasi Footer */}
          <div className="mb-8 lg:mb-0">
            <h4 className="text-lg font-semibold text-gold mb-4">Navigasi</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href={"/"} className="hover:text-gold">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href={"/dekorasi"} className="hover:text-gold">
                  Dekorasi
                </Link>
              </li>
              <li>
                <Link href={"/kategori"} className="hover:text-gold">
                  Kategori
                </Link>
              </li>
            </ul>
          </div>

          {/* Informasi Kontak */}
          <div className="mb-8 lg:mb-0 lg:max-w-sm">
            <h4 className="text-lg font-semibold text-gold mb-4">
              Kontak Kami
            </h4>
            <input
              id="wa-link"
              type="hidden"
              value={`https://wa.me/${
                pengaturan?.no_whatsapp || ""
              }?text=Halo%20Fazdecore%2C%20saya%20tertarik%20dengan%20dekorasi%20yang%20Anda%20tawarkan.%20Mohon%20informasi%20lebih%20lanjut%20mengenai%20pemesanan...`}
            ></input>
            <ul className="space-y-2 text-gray-300">
              <li>{pengaturan?.alamat}</li>
              <li>
                Email:{" "}
                <a
                  href={`mailto:${pengaturan?.email}`}
                  className="hover:underline hover:text-gold"
                >
                  {pengaturan?.email}
                </a>
              </li>
              <li>Telepon: {pengaturan?.telepon}</li>
            </ul>
          </div>

          {/* Media Sosial */}
          <div className="mb-8 lg:mb-0">
            <h4 className="text-lg font-semibold text-gold mb-4">
              Media Sosial
            </h4>
            <div className="flex gap-2">
              <a
                href={pengaturan?.facebook || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gold"
              >
                <FacebookIcon />
              </a>
              <a
                href={pengaturan?.instagram || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gold"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Hak Cipta */}
      <div className="border-t border-white/10 p-4 text-center">
        <p className="text-sm text-white">
          &copy; {new Date().getFullYear()} FazDecore. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
