import { SectionTag } from '@/components/public-ui/SectionTag'

const areas = [
  { name: 'Kota Bandung', desc: 'Semua kecamatan & kelurahan' },
  { name: 'Bandung Barat & Cimahi', desc: 'Termasuk Lembang & Padalarang' },
  { name: 'Kabupaten Bandung', desc: 'Soreang, Majalaya & sekitarnya' },
  { name: 'Priangan Timur', desc: 'Dengan koordinasi khusus' },
  { name: 'Vendor Lokal', desc: 'Logistik lebih cepat & efisien' },
  { name: 'On-site Tim', desc: 'Koordinasi langsung dengan venue' },
]

export default function AreaPelayanan() {
  return (
    <section className="fd-section">
      <div className="fd-section__header">
        <div>
          <SectionTag>Jangkauan</SectionTag>
          <h2 className="heading-display" style={{ fontSize: '2.25rem' }}>
            Area <em>Pelayanan</em>
          </h2>
        </div>
      </div>

      <div className="fd-area-grid">
        {areas.map(area => (
          <div key={area.name} className="fd-area-item">
            <strong>{area.name}</strong>
            <span>{area.desc}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
