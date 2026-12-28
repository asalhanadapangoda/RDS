"use client";

import {
  BarChart3,
  Building2,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  ScrollText,
  Settings,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useAdminAuth } from "./AdminAuthProvider";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { label: "Media Library", href: "/admin/media", icon: ImageIcon },
  { label: "Inquiries CRM", href: "/admin/inquiries", icon: Mail },
  { label: "Pages & Blocks", href: "/admin/pages", icon: FileText },
  { label: "Experience Stats", href: "/admin/experience", icon: BarChart3 },
  { label: "Businesses & Pillars", href: "/admin/collections?tab=businesses", icon: Building2 },
  { label: "CMS Collections", href: "/admin/collections", icon: Layers },
  { label: "Site Settings", href: "/admin/settings", icon: Settings },
  { label: "Users & Roles", href: "/admin/users", icon: Users },
  { label: "Audit Logs", href: "/admin/audit-logs", icon: ScrollText },
] as const;

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { user, loading, logout } = useAdminAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-rds-platinum text-sm text-rds-graphite">
        Verifying session...
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-rds-platinum text-rds-carbon">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 border-r border-rds-silver/20 bg-rds-carbon text-white transition-transform md:static md:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-rds-silver/20 px-5">
          <Link href="/admin" className="font-heading text-sm font-semibold tracking-widest uppercase">
            RDS <span className="text-rds-gold">CMS</span>
          </Link>
          <button
            type="button"
            className="md:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="size-5" />
          </button>
        </div>
        <nav aria-label="Admin navigation" className="space-y-1 p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href.split("?")[0] ?? item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "bg-rds-gold/15 font-medium text-rds-gold"
                    : "text-rds-silver hover:bg-rds-graphite hover:text-white"
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-rds-silver/30 bg-white px-4 md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu className="size-5" />
            </button>
            <Link href="/" className="text-xs font-medium text-rds-graphite hover:text-rds-gold-bronze">
              View Public Website ↗
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-rds-carbon">{user.fullName}</p>
              <p className="text-xs uppercase tracking-wider text-rds-graphite/70">
                {user.role.replace("_", " ")}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-1.5 border border-rds-silver/40 px-3 py-1.5 text-xs font-medium hover:border-rds-carbon"
            >
              <LogOut className="size-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-8">{children}</div>
      </div>
    </div>
  );
}
