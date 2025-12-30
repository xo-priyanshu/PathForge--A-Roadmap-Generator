"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Users, BookOpen, BarChart3, Settings } from "lucide-react"

interface AdminSidebarProps {
  isOpen: boolean
}

export function AdminSidebar({ isOpen }: AdminSidebarProps) {
  return (
    <aside
      className={`${isOpen ? "translate-x-0" : "-translate-x-full"} fixed left-0 top-16 h-[calc(100vh-64px)] w-64 bg-card border-r border-border transition-transform lg:translate-x-0`}
    >
      <nav className="p-6 space-y-2">
        <Link href="/admin">
          <Button variant="ghost" className="w-full justify-start gap-3">
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Button>
        </Link>
        <Link href="/admin/users">
          <Button variant="ghost" className="w-full justify-start gap-3">
            <Users className="w-4 h-4" />
            Users
          </Button>
        </Link>
        <Link href="/admin/roadmaps">
          <Button variant="ghost" className="w-full justify-start gap-3">
            <BookOpen className="w-4 h-4" />
            Roadmaps
          </Button>
        </Link>
        <Link href="/admin/analytics">
          <Button variant="ghost" className="w-full justify-start gap-3">
            <BarChart3 className="w-4 h-4" />
            Analytics
          </Button>
        </Link>
        <Link href="/admin/settings">
          <Button variant="ghost" className="w-full justify-start gap-3">
            <Settings className="w-4 h-4" />
            Settings
          </Button>
        </Link>
      </nav>
    </aside>
  )
}
