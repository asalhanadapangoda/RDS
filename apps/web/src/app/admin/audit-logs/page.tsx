"use client";

import { useEffect, useState } from "react";
import { apiClient, ApiClientError } from "@/lib/api-client";

interface AuditRecord {
  _id: string;
  action: string;
  entityType: string;
  entityId?: string;
  actorEmail?: string;
  actorRole?: string;
  outcome: string;
  createdAt: string;
}

export default function AdminAuditLogsPage() {
  const [logs, setLogs] = useState<AuditRecord[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiClient
      .getPaginated<AuditRecord>("/admin/audit-logs?limit=50")
      .then((res) => setLogs(res.data))
      .catch((err) =>
        setError(err instanceof ApiClientError ? err.message : "Failed to load audit logs")
      );
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold">Security &amp; Content Audit Logs</h1>
        <p className="text-sm text-rds-graphite">Immutable trail of authentication and CMS operations.</p>
      </div>

      {error && <p role="alert" className="border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}

      <div className="overflow-x-auto border border-rds-silver/30 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-rds-silver/30 bg-rds-platinum text-xs uppercase text-rds-graphite">
            <tr>
              <th className="p-3">Action</th>
              <th className="p-3">Entity</th>
              <th className="p-3">Actor</th>
              <th className="p-3">Role</th>
              <th className="p-3">Outcome</th>
              <th className="p-3">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rds-silver/20">
            {logs.map((log) => (
              <tr key={log._id}>
                <td className="p-3 font-medium">{log.action}</td>
                <td className="p-3 text-xs">{log.entityType}</td>
                <td className="p-3 text-xs">{log.actorEmail ?? "system"}</td>
                <td className="p-3 text-xs uppercase">{log.actorRole ?? "—"}</td>
                <td className="p-3 text-xs">{log.outcome}</td>
                <td className="p-3 text-xs text-rds-graphite">
                  {new Date(log.createdAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
