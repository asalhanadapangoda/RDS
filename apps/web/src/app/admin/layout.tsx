import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminAuthProvider } from "@/features/admin/AdminAuthProvider";
import { AdminShell } from "@/features/admin/AdminShell";

export const metadata: Metadata = {
  title: "Admin CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminAuthProvider>
      <AdminShell>{children}</AdminShell>
    </AdminAuthProvider>
  );
}
