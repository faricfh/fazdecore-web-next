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
            Mau pastikan tanggal acara keluarga Anda masih tersedia? Cek sekarang dan tim FazDecore siap bantu dari awal sampai hari H.
          </p>
        </div>

        <CekTanggalForm />
      </div>
    </section>
  )
}
