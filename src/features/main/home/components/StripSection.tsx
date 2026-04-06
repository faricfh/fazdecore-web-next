'use client'

import { useRef } from 'react'

const items = [
  'Akad Nikah',
  'Lamaran',
  'Tunangan',
  'Resepsi Pernikahan',
  'Ulang Tahun',
  'Aqiqah',
  'Khitanan',
  'Baby Shower',
  'Wisuda',
  'Event Perusahaan',
  'Brand Activation',
  'Dekorasi Rumah',
  'Photobooth',
  'Gathering Keluarga',
]

export default function StripSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)
  const startX = useRef(0)
  const scrollLeft = useRef(0)

  function onMouseDown(e: React.MouseEvent) {
    isDragging.current = true
    startX.current = e.pageX - ref.current!.offsetLeft
    scrollLeft.current = ref.current!.scrollLeft
    ref.current!.style.cursor = 'grabbing'
  }

  function onMouseMove(e: React.MouseEvent) {
    if (!isDragging.current) return
    e.preventDefault()
    const x = e.pageX - ref.current!.offsetLeft
    const walk = x - startX.current
    ref.current!.scrollLeft = scrollLeft.current - walk
  }

  function stopDrag() {
    isDragging.current = false
    if (ref.current) ref.current.style.cursor = 'grab'
  }

  return (
    <div
      ref={ref}
      className="fd-strip"
      style={{ cursor: 'grab' }}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={stopDrag}
      onMouseLeave={stopDrag}
    >
      {items.map((item, i) => (
        <div key={item} className="flex items-center gap-4 flex-shrink-0">
          <span className="fd-strip__item">{item}</span>
          {i < items.length - 1 && <span className="fd-strip__dot" />}
        </div>
      ))}
    </div>
  )
}
