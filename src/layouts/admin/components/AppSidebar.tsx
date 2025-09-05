"use client"

import * as React from "react"
import {
  AudioWaveform,
  Command,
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
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Fazdecore",
      logo: GalleryVerticalEnd,
      plan: "Administrator",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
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
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}