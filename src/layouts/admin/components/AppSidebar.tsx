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
