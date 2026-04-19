import PengaturanService from '@/features/admin/pengaturan/api/pengaturan.service'
import StripSlider from './StripSlider'

export default async function StripSection() {
  const pengaturan = await PengaturanService.getDetailPengaturanAll()
  const items = pengaturan.kategori_strip
    ? pengaturan.kategori_strip.split(';').map(s => s.trim()).filter(Boolean)
    : []

  if (!items.length) return null

  return <StripSlider items={items} />
}
