import PengaturanService from '@/features/admin/pengaturan/api/pengaturan.service';
import { Pengaturan } from '@/types/pengaturan';
import Link from 'next/link'

const navLinks = [
  { href: '/', label: 'Beranda' },
  { href: '/dekorasi', label: 'Dekorasi' },
  { href: '/kategori', label: 'Kategori' },
  { href: '/paket', label: 'Paket' },
  { href: '/layanan', label: 'Layanan' },
  { href: '/testimoni', label: 'Testimoni' },
]

export default async function Footer() {

  const pengaturan: Pengaturan = await PengaturanService.getDetailPengaturanAll();

  return (
    <footer className="fd-footer">
      <div>
        <div className="fd-footer__logo">
          Faz<span>Decore</span>
        </div>
        <p className="fd-footer__desc">
          {pengaturan?.deskripsi}
        </p>
      </div>

      <div>
        <div className="fd-footer__title">Navigasi</div>
        <ul className="fd-footer__links">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="fd-footer__title">Kontak</div>
        <div id="settings.no_whatsapp" hidden>{pengaturan?.no_whatsapp || ""}</div>
        <ul className="fd-footer__links">
          <li>{pengaturan?.no_whatsapp}</li>
          <li>{pengaturan?.email}</li>
          <li>{pengaturan?.alamat}</li>
        </ul>
      </div>

      <div className="fd-footer__copy">
        © {new Date().getFullYear()} FazDecore. All rights reserved.
      </div>
    </footer>
  )
}
