"use client";

import { INQUIRY_STATUSES, type InquiryStatus } from "@rds/shared-types";
import { useCallback, useEffect, useState } from "react";
import { apiClient, ApiClientError } from "@/lib/api-client";

interface InquiryRecord {
  _id: string;
  fullName: string;
  companyName?: string;
  email: string;
  phone: string;
  projectType: string;
  projectLocation: string;
  projectDescription: string;
  status: InquiryStatus;
  internalNotes?: Array<{ note: string; createdAt: string }>;
  createdAt: string;
}

export default function AdminInquiriesPage() {
  const [items, setItems] = useState<InquiryRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  const loadInquiries = useCallback(async () => {
    try {
      const qs = statusFilter ? `?status=${statusFilter}&limit=50` : "?limit=50";
      const res = await apiClient.getPaginated<InquiryRecord>(`/admin/inquiries${qs}`);
      setItems(res.data);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to load inquiries");
    }
  }, [statusFilter]);

  useEffect(() => {
    void loadInquiries();
  }, [loadInquiries]);

  async function updateStatus(id: string, status: InquiryStatus) {
    try {
      await apiClient.patch(`/admin/inquiries/${id}`, { status });
      await loadInquiries();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to update status");
    }
  }

  async function addNote(id: string) {
    const note = (noteDrafts[id] ?? "").trim();
    if (note.length < 2) return;
    try {
      await apiClient.patch(`/admin/inquiries/${id}`, { note });
      setNoteDrafts((prev) => ({ ...prev, [id]: "" }));
      await loadInquiries();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to add note");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold">Customer Inquiries CRM</h1>
          <p className="text-sm text-rds-graphite">Track proposal requests and update lead pipeline stages.</p>
        </div>
        <select
          aria-label="Filter inquiries by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 border border-rds-silver/50 bg-white px-3 text-sm"
        >
          <option value="">All Statuses</option>
          {INQUIRY_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.replace("_", " ")}
            </option>
          ))}
        </select>
      </div>

      {error && <p role="alert" className="border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}

      <div className="space-y-3">
        {items.map((inq) => (
          <div key={inq._id} className="border border-rds-silver/30 bg-white p-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-heading text-base font-semibold">
                  {inq.fullName} {inq.companyName ? `· ${inq.companyName}` : ""}
                </p>
                <p className="text-xs text-rds-graphite">
                  {inq.email} · {inq.phone} · {inq.projectType} ({inq.projectLocation})
                </p>
              </div>
              <select
                aria-label={`Status for ${inq.fullName}`}
                value={inq.status}
                onChange={(e) => void updateStatus(inq._id, e.target.value as InquiryStatus)}
                className="h-8 border border-rds-silver/50 bg-white px-2 text-xs"
              >
                {INQUIRY_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s.replace("_", " ")}
                  </option>
                ))}
              </select>
            </div>
            <p className="mt-3 text-sm text-rds-graphite">{inq.projectDescription}</p>
            {inq.internalNotes && inq.internalNotes.length > 0 && (
              <ul className="mt-3 space-y-1 border-t border-rds-silver/20 pt-2 text-xs text-rds-graphite">
                {inq.internalNotes.map((n, i) => (
                  <li key={i}>• {n.note}</li>
                ))}
              </ul>
            )}
            <div className="mt-3 flex gap-2">
              <input
                value={noteDrafts[inq._id] ?? ""}
                onChange={(e) =>
                  setNoteDrafts((prev) => ({ ...prev, [inq._id]: e.target.value }))
                }
                placeholder="Add internal follow-up note..."
                className="h-8 flex-1 border border-rds-silver/50 px-2 text-xs"
              />
              <button
                type="button"
                onClick={() => void addNote(inq._id)}
                className="bg-rds-carbon px-3 text-xs font-medium text-white hover:bg-rds-graphite"
              >
                Add Note
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="border border-rds-silver/30 bg-white p-5 text-sm text-rds-graphite">
            No customer inquiries found.
          </p>
        )}
      </div>
    </div>
  );
}
