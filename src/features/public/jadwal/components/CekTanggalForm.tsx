'use client'

import { useState } from 'react'
import { Button } from '@/components/public-ui/Button'
import type { Jadwal, JadwalStatus } from '@features/admin/jadwal/types'

type ResultState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'available' }
  | { status: 'unavailable'; jadwal: Jadwal }
  | { status: 'empty' }
  | { status: 'error'; message: string }

const STATUS_MESSAGES: Record<JadwalStatus, string> = {
  tersedia: 'Tersedia! Hubungi kami untuk konfirmasi booking.',
  terpesan: 'Tanggal ini sudah terisi. Coba tanggal lain atau hubungi kami.',
  blokir:   'Tanggal ini tidak tersedia. Silakan pilih tanggal lain.',
}

const STATUS_COLOR: Record<JadwalStatus, string> = {
  tersedia: 'var(--color-fd-status-available)',
  terpesan: 'var(--color-fd-status-unavailable)',
  blokir:   'var(--color-fd-status-unavailable)',
}

export function CekTanggalForm() {
  const [tanggal, setTanggal] = useState('')
  const [result, setResult] = useState<ResultState>({ status: 'idle' })

  const todayStr = new Date().toISOString().split('T')[0]

  const handleCek = async () => {
    if (!tanggal) {
      setResult({ status: 'empty' })
      return
    }
    setResult({ status: 'loading' })
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/jadwal/cek-tanggal/${tanggal}`
      )
      const json = await res.json()

      if (!res.ok) {
        setResult({ status: 'error', message: json.message ?? 'Terjadi kesalahan.' })
        return
      }

      if (json.tersedia === true && json.data === null) {
        setResult({ status: 'available' })
      } else {
        setResult({ status: 'unavailable', jadwal: json.data })
      }
    } catch {
      setResult({ status: 'error', message: 'Gagal terhubung ke server. Coba lagi.' })
    }
  }

  const resultText = (): string => {
    if (result.status === 'loading') return 'Mengecek ketersediaan...'
    if (result.status === 'empty') return 'Mohon isi tanggal acara terlebih dahulu.'
    if (result.status === 'available') return 'Tersedia! Hubungi kami untuk konfirmasi booking.'
    if (result.status === 'unavailable') {
      const s = result.jadwal?.status as JadwalStatus | undefined
      return s ? STATUS_MESSAGES[s] : STATUS_MESSAGES['blokir']
    }
    if (result.status === 'error') return result.message
    return ''
  }

  const resultColor = (): string => {
    if (result.status === 'loading') return 'var(--color-fd-status-loading)'
    if (result.status === 'empty') return 'var(--color-fd-status-unavailable)'
    if (result.status === 'available') return 'var(--color-fd-status-available)'
    if (result.status === 'unavailable') {
      const s = result.jadwal?.status as JadwalStatus | undefined
      return s ? STATUS_COLOR[s] : 'var(--color-fd-status-unavailable)'
    }
    if (result.status === 'error') return 'var(--color-fd-status-unavailable)'
    return ''
  }

  return (
    <div className="fd-cek-form">
      <div>
        <label className="fd-cek-form__label">Tanggal Acara</label>
        <input
          type="date"
          value={tanggal}
          min={todayStr}
          onChange={e => {
            setTanggal(e.target.value)
            setResult({ status: 'idle' })
          }}
          className="fd-cek-form__input"
        />
      </div>

      <Button
        variant="gold"
        fullWidth
        onClick={handleCek}
        disabled={result.status === 'loading'}
      >
        {result.status === 'loading' ? 'Mengecek...' : 'Cek Ketersediaan'}
      </Button>

      {result.status !== 'idle' && (
        <div className="fd-cek-form__result-wrap">
          <p
            className="fd-cek-form__result"
            style={{ color: resultColor() }}
          >
            {resultText()}
          </p>
          {result.status === 'unavailable' && result.jadwal?.catatan && (
            <p className="fd-cek-form__result-catatan">
              <span>Catatan:</span> {result.jadwal.catatan}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
