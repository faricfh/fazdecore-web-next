"use client"

import * as React from "react"
import {
  GalleryVerticalEnd,
  Images,
  LayoutDashboard,
  Package,
  Settings,
  Tags,
  Users,
  Contact,
  ClipboardList,
  FileText,
  ShoppingCart,
  CreditCard,
  MessageSquare,
  CalendarCheck,
} from "lucide-react"

import { NavMain } from "@/layouts/admin/components/NavMain"
import { NavUser } from "@/layouts/admin/components/NavUser"
import { useAuthStore } from "@/stores/useAuthStore"
import { TeamSwitcher } from "@/layouts/admin/components/TeamSwitcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/Sidebar"
import { ROUTES } from "@/constants/routes"

const data = {
  teams: [
    {
      name: "Fazdecore",
      logo: GalleryVerticalEnd,
      plan: "Administrator",
    },
  ],
  navMain: [
    {
      name: "Dashboard",
      url: ROUTES.ADMIN.DASHBOARD,
      icon: LayoutDashboard,
    },
    {
      name: "Produk",
      url: ROUTES.ADMIN.PRODUK,
      icon: Package,
    },
    {
      name: "Kategori",
      url: ROUTES.ADMIN.KATEGORI,
      icon: Tags,
    },
    {
      name: "Galeri",
      url: ROUTES.ADMIN.GALERI,
      icon: Images,
    },
    {
      name: "Pelanggan",
      url: ROUTES.ADMIN.PELANGGAN,
      icon: Contact,
    },
    {
      name: "Permintaan",
      url: ROUTES.ADMIN.PERMINTAAN,
      icon: ClipboardList,
    },
    {
      name: "Penawaran",
      url: ROUTES.ADMIN.PENAWARAN,
      icon: FileText,
    },
    {
      name: "Pesanan",
      url: ROUTES.ADMIN.PESANAN,
      icon: ShoppingCart,
    },
  ],
  projects: [
    {
      name: "Pengaturan",
      url: ROUTES.ADMIN.PENGATURAN,
      icon: Settings,
    },
    {
      name: "User",
      url: ROUTES.ADMIN.USER,
      icon: Users,
    },
    {
      name: "Pembayaran",
      url: ROUTES.ADMIN.PEMBAYARAN,
      icon: CreditCard,
    },
    {
      name: "Komentar",
      url: ROUTES.ADMIN.KOMENTAR,
      icon: MessageSquare,
    },
    {
      name: "Event Acara",
      url: ROUTES.ADMIN.EVENT_ACARA,
      icon: CalendarCheck,
    },
    {
      name: "Event Tim",
      url: ROUTES.ADMIN.EVENT_TIM,
      icon: Users,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const authUser = useAuthStore((s) => s.user)

  const displayName = authUser?.nama || authUser?.username || "Pengguna"
  const displayEmail = "info@fazdecore.com"
  const avatar = authUser?.avatar || ""

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain title="Menu Utama" items={data.navMain} />
        <NavMain title="Menu Lainnya" items={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={{ name: displayName, email: displayEmail, avatar }} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
