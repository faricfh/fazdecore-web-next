'use client'

import React from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from "@/components/ui/Breadcrumb"

type RouteConfig = {
  label: string
  href: string
  children?: Record<string, string>
}

const ROUTE_MAP: Record<string, RouteConfig> = {
  dashboard:    { label: 'Dashboard',          href: '/admin/dashboard' },
  galeri:       { label: 'Galeri',             href: '/admin/galeri' },
  kategori:     { label: 'Kategori',           href: '/admin/kategori',   children: { read: 'Detail' } },
  pengaturan:   { label: 'Pengaturan',         href: '/admin/pengaturan' },
  produk:       { label: 'Produk',             href: '/admin/produk',     children: { create: 'Tambah', edit: 'Ubah' } },
  user:         { label: 'User',               href: '/admin/user' },
  pelanggan:    { label: 'Pelanggan',          href: '/admin/pelanggan' },
  permintaan:   { label: 'Permintaan',         href: '/admin/permintaan', children: { create: 'Tambah', edit: 'Ubah' } },
  penawaran:    { label: 'Penawaran',          href: '/admin/penawaran',  children: { create: 'Tambah', edit: 'Ubah' } },
  pesanan:      { label: 'Pesanan',            href: '/admin/pesanan',    children: { create: 'Tambah', edit: 'Ubah' } },
  pembayaran:   { label: 'Pembayaran',         href: '/admin/pembayaran' },
  komentar:     { label: 'Komentar',           href: '/admin/komentar' },
  tag:          { label: 'Tag',                href: '/admin/tag' },
  jadwal:       { label: 'Jadwal Ketersediaan',href: '/admin/jadwal' },
  paket:        { label: 'Paket Dekorasi',     href: '/admin/paket',      children: { create: 'Tambah', edit: 'Ubah' } },
  testimoni:    { label: 'Testimoni',          href: '/admin/testimoni',  children: { create: 'Tambah', edit: 'Ubah' } },
  faq:          { label: 'FAQ',               href: '/admin/faq' },
}

type BreadcrumbEntry = {
  label: string
  href?: string
}

function buildBreadcrumbs(pathname: string): BreadcrumbEntry[] | null {
  const path = pathname.replace(/^\/admin\/?/, '')
  if (!path) return null

  const segments = path.split('/').filter(Boolean)
  const config = ROUTE_MAP[segments[0]]
  if (!config) return null

  const entries: BreadcrumbEntry[] = [{ label: config.label, href: config.href }]

  if (config.children && segments.length > 1) {
    const lastSegment = segments[segments.length - 1]
    const actionLabel = config.children[lastSegment]
    if (actionLabel) {
      entries.push({ label: actionLabel })
    }
  }

  return entries
}

export default function AdminBreadcrumbs() {
  const pathname = usePathname() ?? ''
  const entries = buildBreadcrumbs(pathname)

  if (!entries) {
    return (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem className="hidden md:block">
            <BreadcrumbPage>Home</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    )
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem className="hidden md:block">
          <BreadcrumbLink asChild>
            <Link href="/admin">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        {entries.map((entry, index) => (
          <React.Fragment key={index}>
            <BreadcrumbSeparator className="hidden md:block" />
            <BreadcrumbItem className="hidden md:block">
              {index === entries.length - 1 ? (
                <BreadcrumbPage>{entry.label}</BreadcrumbPage>
              ) : (
                <BreadcrumbLink asChild>
                  <Link href={entry.href!}>{entry.label}</Link>
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
