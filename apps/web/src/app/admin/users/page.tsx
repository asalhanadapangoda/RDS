"use client";

import { USER_ROLES, type UserRole } from "@rds/shared-types";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { apiClient, ApiClientError } from "@/lib/api-client";

interface StaffUser {
  _id: string;
  email: string;
  fullName: string;
  role: UserRole;
  isActive: boolean;
  lastLoginAt?: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<StaffUser[]>([]);
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("content_editor");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    try {
      const res = await apiClient.get<StaffUser[]>("/admin/users");
      setUsers(res.data);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Super Admin access required");
    }
  }, []);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    try {
      await apiClient.post("/admin/users", { email, fullName, password, role });
      setMessage(`Created ${role} user ${email}.`);
      setEmail("");
      setFullName("");
      setPassword("");
      await loadUsers();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to create user");
    }
  }

  async function toggleActive(user: StaffUser) {
    setError(null);
    try {
      await apiClient.patch(`/admin/users/${user._id}`, { isActive: !user.isActive });
      await loadUsers();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to update user");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold">User &amp; Role Management</h1>
        <p className="text-sm text-rds-graphite">Super Admin control over staff accounts and RBAC roles.</p>
      </div>

      {message && <p className="border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">{message}</p>}
      {error && <p role="alert" className="border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}

      <form onSubmit={(e) => void handleCreate(e)} className="grid gap-3 border border-rds-silver/30 bg-white p-5 md:grid-cols-5">
        <input
          required
          placeholder="Full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="h-10 border border-rds-silver/50 px-3 text-sm"
        />
        <input
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-10 border border-rds-silver/50 px-3 text-sm"
        />
        <input
          type="password"
          required
          minLength={10}
          placeholder="Temp password (10+ chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-10 border border-rds-silver/50 px-3 text-sm"
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as UserRole)}
          className="h-10 border border-rds-silver/50 bg-white px-3 text-sm"
        >
          {USER_ROLES.map((r) => (
            <option key={r} value={r}>
              {r.replace("_", " ")}
            </option>
          ))}
        </select>
        <Button type="submit" variant="gold">
          + Create User
        </Button>
      </form>

      <div className="overflow-x-auto border border-rds-silver/30 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-rds-silver/30 bg-rds-platinum text-xs uppercase text-rds-graphite">
            <tr>
              <th className="p-3">Name &amp; Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rds-silver/20">
            {users.map((u) => (
              <tr key={u._id}>
                <td className="p-3">
                  <p className="font-medium">{u.fullName}</p>
                  <p className="text-xs text-rds-graphite">{u.email}</p>
                </td>
                <td className="p-3 text-xs uppercase">{u.role.replace("_", " ")}</td>
                <td className="p-3 text-xs">{u.isActive ? "Active" : "Disabled"}</td>
                <td className="p-3 text-xs">
                  <button
                    type="button"
                    onClick={() => void toggleActive(u)}
                    className="underline hover:text-rds-gold-bronze"
                  >
                    {u.isActive ? "Disable" : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
