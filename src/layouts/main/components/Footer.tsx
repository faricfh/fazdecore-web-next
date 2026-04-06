import PengaturanService from '@/features/admin/pengaturan/api/pengaturan.service';
import FacebookIcon from '@/shared/icons/FacebookIcon';
import InstagramIcon from '@/shared/icons/InstagramIcon';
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

      <div>
        <div className="fd-footer__title">Sosial Media</div>
        <div className="fd-footer__social">
          {pengaturan?.facebook && (
            <a
              href={pengaturan.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="fd-footer__social-btn"
              aria-label="Facebook FazDecore"
            >
              <FacebookIcon width={15} height={15} />
            </a>
          )}
          {pengaturan?.instagram && (
            <a
              href={pengaturan.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="fd-footer__social-btn"
              aria-label="Instagram FazDecore"
            >
              <InstagramIcon width={15} height={15} />
            </a>
          )}
        </div>
      </div>

      <div className="fd-footer__copy">
        © {new Date().getFullYear()} FazDecore. All rights reserved.
      </div>
    </footer>
  )
}
