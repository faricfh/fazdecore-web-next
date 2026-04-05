import { stats } from '../lib/data'
import TestimoniStatCardSkeleton from './TestimoniStatCardSkeleton'

const statItems = [
  { value: stats.totalAcara, label: 'Acara selesai' },
  { value: stats.rating, label: 'Rating rata-rata' },
  { value: stats.kepuasan, label: 'Klien puas' },
]

interface TestimoniStatsProps {
  isLoading?: boolean
}

export default function TestimoniStats({ isLoading }: TestimoniStatsProps) {
  return (
    <div className="fd-tstat-row">
      {isLoading
        ? Array(3).fill(0).map((_, i) => <TestimoniStatCardSkeleton key={i} />)
        : statItems.map(item => (
          <div key={item.label} className="fd-tstat-card">
            <div className="fd-tstat-card__num">{item.value}</div>
            <div className="fd-tstat-card__label">{item.label}</div>
          </div>
        ))
      }
    </div>
  )
}
