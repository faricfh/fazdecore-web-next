import { SectionTag } from '@/components/public-ui/SectionTag'
import { CekTanggalForm } from '../../jadwal/components/CekTanggalForm'

export default function JadwalSection() {
  return (
    <section className="fd-cek-section">
      <div className="fd-cek-wrap">
        <div>
          <SectionTag light>Jadwal</SectionTag>
          <h2 className="fd-cek-left__title">
            Cek <em>Ketersediaan</em> Tanggal
          </h2>
          <p className="fd-cek-left__desc">
            Masukkan tanggal dan jenis acara Anda untuk mengecek apakah jadwal
            kami masih tersedia. Tim kami siap membantu mewujudkan dekorasi impian Anda.
          </p>
        </div>

        <CekTanggalForm />
      </div>
    </section>
  )
}
