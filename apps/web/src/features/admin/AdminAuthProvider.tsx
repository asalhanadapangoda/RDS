"use client";

import type { UserRole } from "@rds/shared-types";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { apiClient } from "@/lib/api-client";

export interface AdminUserSession {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  assignedBusinessIds: string[];
  assignedProjectIds: string[];
  mfaEnabled?: boolean;
}

interface AdminAuthContextValue {
  user: AdminUserSession | null;
  loading: boolean;
  refreshSession: () => Promise<void>;
  logout: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUserSession | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  const refreshSession = useCallback(async () => {
    try {
      const res = await apiClient.get<AdminUserSession>("/auth/me");
      setUser(res.data);
    } catch {
      setUser(null);
      if (pathname !== "/admin/login") {
        router.replace("/admin/login");
      }
    } finally {
      setLoading(false);
    }
  }, [pathname, router]);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const logout = useCallback(async () => {
    try {
      await apiClient.post("/auth/logout");
    } finally {
      setUser(null);
      router.replace("/admin/login");
    }
  }, [router]);

  return (
    <AdminAuthContext.Provider value={{ user, loading, refreshSession, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider");
  }
  return ctx;
}
