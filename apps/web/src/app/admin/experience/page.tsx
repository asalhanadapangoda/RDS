"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { apiClient, ApiClientError } from "@/lib/api-client";

interface StatRecord {
  _id: string;
  key: string;
  label: string;
  value: string;
  reportingPeriod: string;
  verificationDate: string;
  approvedForPublicDisplay: boolean;
}

export default function AdminExperienceStatsPage() {
  const [stats, setStats] = useState<StatRecord[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadStats = useCallback(async () => {
    try {
      const res = await apiClient.get<StatRecord[]>("/admin/experience-stats");
      setStats(res.data);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to load statistics");
    }
  }, []);

  useEffect(() => {
    void loadStats();
  }, [loadStats]);

  async function saveStat(stat: StatRecord) {
    setError(null);
    setMessage(null);
    try {
      await apiClient.patch(`/admin/experience-stats/${stat._id}`, {
        label: stat.label,
        value: stat.value,
        reportingPeriod: stat.reportingPeriod,
        approvedForPublicDisplay: stat.approvedForPublicDisplay,
      });
      setMessage(`Updated "${stat.label}" and revalidated homepage.`);
      await loadStats();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to update statistic");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold">Experience Statistics</h1>
        <p className="text-sm text-rds-graphite">
          Edit verified company figures with reporting period and public approval controls.
        </p>
      </div>

      {message && <p className="border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">{message}</p>}
      {error && <p role="alert" className="border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}

      <div className="space-y-3">
        {stats.map((stat, idx) => (
          <div key={stat._id} className="grid gap-3 border border-rds-silver/30 bg-white p-4 md:grid-cols-5 md:items-center">
            <input
              value={stat.value}
              onChange={(e) =>
                setStats((prev) => prev.map((s, i) => (i === idx ? { ...s, value: e.target.value } : s)))
              }
              className="h-9 border border-rds-silver/50 px-2 font-heading text-sm font-semibold"
            />
            <input
              value={stat.label}
              onChange={(e) =>
                setStats((prev) => prev.map((s, i) => (i === idx ? { ...s, label: e.target.value } : s)))
              }
              className="h-9 border border-rds-silver/50 px-2 text-sm md:col-span-2"
            />
            <label className="inline-flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={stat.approvedForPublicDisplay}
                onChange={(e) =>
                  setStats((prev) =>
                    prev.map((s, i) =>
                      i === idx ? { ...s, approvedForPublicDisplay: e.target.checked } : s
                    )
                  )
                }
              />
              Approved Public
            </label>
            <Button variant="carbon" size="sm" onClick={() => void saveStat(stat)}>
              Save
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
