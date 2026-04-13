import { SectionTag } from '@/components/public-ui/SectionTag'
import { layananList } from '../lib/data'

export default function LayananList() {
  return (
    <section className="fd-section">
      <div className="fd-section__header">
        <div>
          <SectionTag>Layanan Unggulan</SectionTag>
          <h2 className="heading-display" style={{ fontSize: '2.25rem' }}>
            Apa yang Kami <em>Tawarkan</em>
          </h2>
        </div>
      </div>

      <div className="fd-layanan-list">
        {layananList.map(item => (
          <div key={item.id} className="fd-layanan-item">
            <div className="fd-layanan-item__icon">{item.icon}</div>
            <p className="fd-layanan-item__name">{item.name}</p>
            <p className="fd-layanan-item__desc">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
