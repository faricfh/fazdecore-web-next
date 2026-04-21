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
  MessageSquare,
  CalendarDays,
  Star,
  Layers,
  HelpCircle,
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

const teams = [
  {
    name: "Fazdecore",
    logo: GalleryVerticalEnd,
    plan: "Administrator",
  },
]

const moduleGroups = [
  {
    title: "Manajemen Dekorasi",
    items: [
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
        name: "Paket Dekorasi",
        url: ROUTES.ADMIN.PAKET,
        icon: Layers,
      },
      {
        name: "Kategori",
        url: ROUTES.ADMIN.KATEGORI,
        icon: Tags,
      },
      // {
      //   name: "Tag",
      //   url: ROUTES.ADMIN.TAG,
      //   icon: Tags,
      // },
      {
        name: "Galeri",
        url: ROUTES.ADMIN.GALERI,
        icon: Images,
      },
    ],
  },
  {
    title: "Pelanggan & Interaksi",
    items: [
      {
        name: "Pelanggan",
        url: ROUTES.ADMIN.PELANGGAN,
        icon: Contact,
      },
      {
        name: "Komentar",
        url: ROUTES.ADMIN.KOMENTAR,
        icon: MessageSquare,
      },
      {
        name: "Testimoni",
        url: ROUTES.ADMIN.TESTIMONI,
        icon: Star,
      },
    ],
  },
  {
    title: "Operasional",
    items: [
      {
        name: "Jadwal",
        url: ROUTES.ADMIN.JADWAL,
        icon: CalendarDays,
      },
    ],
  },
  {
    title: "Pengaturan Sistem",
    items: [
      {
        name: "FAQ",
        url: ROUTES.ADMIN.FAQ,
        icon: HelpCircle,
      },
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
    ],
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const authUser = useAuthStore((s) => s.user)

  const displayName = authUser?.nama || authUser?.username || "Pengguna"
  const displayEmail = "info@fazdecore.com"
  const avatar = authUser?.avatar || ""

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={teams} />
      </SidebarHeader>
      <SidebarContent>
        {moduleGroups.map((group) => (
          <NavMain key={group.title} title={group.title} items={group.items} />
        ))}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={{ name: displayName, email: displayEmail, avatar }} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
