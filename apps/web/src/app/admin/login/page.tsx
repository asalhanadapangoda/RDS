"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { useAdminAuth } from "@/features/admin/AdminAuthProvider";
import { apiClient, ApiClientError } from "@/lib/api-client";

export default function AdminLoginPage() {
  const router = useRouter();
  const { refreshSession } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await apiClient.post("/auth/login", { email, password });
      await refreshSession();
      router.replace("/admin");
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Unable to sign in");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-rds-carbon px-4">
      <div className="w-full max-w-md border border-rds-silver/20 bg-white p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rds-gold-bronze">
          RDS Group CMS
        </p>
        <h1 className="mt-2 font-heading text-2xl font-semibold text-rds-carbon">
          Administrator Sign In
        </h1>
        <p className="mt-1 text-sm text-rds-graphite">
          Authorized RDS Group &amp; Avelora personnel only.
        </p>

        <form onSubmit={(e) => void handleSubmit(e)} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-semibold uppercase tracking-wider">
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 h-11 w-full border border-rds-silver/50 bg-white px-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-semibold uppercase tracking-wider">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 h-11 w-full border border-rds-silver/50 bg-white px-3 text-sm"
            />
          </div>

          {error && (
            <p role="alert" className="border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </p>
          )}

          <Button type="submit" variant="gold" className="w-full" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </div>
    </div>
  );
}
