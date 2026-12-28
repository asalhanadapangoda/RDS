"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";

interface DashboardData {
  metrics: {
    totalProjects: number;
    publishedProjects: number;
    ongoingProjects: number;
    completedProjects: number;
    newInquiries: number;
    totalInquiries: number;
    totalMedia: number;
  };
  recentAuditLogs: Array<{
    _id: string;
    action: string;
    entityType: string;
    actorEmail?: string;
    outcome: string;
    createdAt: string;
  }>;
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiClient
      .get<DashboardData>("/admin/dashboard")
      .then((res) => setData(res.data))
      .catch((err: Error) => setError(err.message));
  }, []);

  if (error) {
    return <p className="text-sm text-red-700">{error}</p>;
  }
  if (!data) {
    return <p className="text-sm text-rds-graphite">Loading dashboard metrics...</p>;
  }

  const cards = [
    { label: "Total Projects", value: data.metrics.totalProjects, href: "/admin/projects" },
    { label: "Published Projects", value: data.metrics.publishedProjects, href: "/admin/projects" },
    { label: "Ongoing Projects", value: data.metrics.ongoingProjects, href: "/admin/projects" },
    { label: "Completed Projects", value: data.metrics.completedProjects, href: "/admin/projects" },
    { label: "New Inquiries", value: data.metrics.newInquiries, href: "/admin/inquiries" },
    { label: "Media Assets", value: data.metrics.totalMedia, href: "/admin/media" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-rds-carbon">Dashboard</h1>
        <p className="text-sm text-rds-graphite">
          Overview of RDS Group &amp; Avelora CMS operations.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="border border-rds-silver/30 bg-white p-5 transition-colors hover:border-rds-gold"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-rds-graphite/70">
              {card.label}
            </p>
            <p className="mt-2 font-heading text-3xl font-semibold text-rds-carbon">{card.value}</p>
          </Link>
        ))}
      </div>

      <section className="border border-rds-silver/30 bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold">Recent Activity (Audit Log)</h2>
          <Link href="/admin/audit-logs" className="text-xs font-semibold text-rds-gold-bronze underline">
            View all
          </Link>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-rds-silver/30 text-xs uppercase text-rds-graphite/70">
              <tr>
                <th className="py-2 pr-4">Action</th>
                <th className="py-2 pr-4">Entity</th>
                <th className="py-2 pr-4">Actor</th>
                <th className="py-2 pr-4">Outcome</th>
                <th className="py-2">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rds-silver/20">
              {data.recentAuditLogs.map((log) => (
                <tr key={log._id}>
                  <td className="py-2 pr-4 font-medium">{log.action}</td>
                  <td className="py-2 pr-4">{log.entityType}</td>
                  <td className="py-2 pr-4">{log.actorEmail ?? "system"}</td>
                  <td className="py-2 pr-4">{log.outcome}</td>
                  <td className="py-2 text-xs text-rds-graphite">
                    {new Date(log.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
              {data.recentAuditLogs.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-4 text-center text-rds-graphite">
                    No recent activity recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
