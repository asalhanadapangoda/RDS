"use client";

import { useCallback, useEffect, useState } from "react";
import { apiClient, ApiClientError } from "@/lib/api-client";

const COLLECTIONS = [
  { key: "businesses", label: "Business Divisions", endpoint: "/admin/businesses" },
  { key: "core-pillars", label: "Core Pillars", endpoint: "/admin/core-pillars" },
  { key: "services", label: "Services", endpoint: "/admin/services" },
  { key: "industries", label: "Industries", endpoint: "/admin/industries" },
  { key: "clients", label: "Clients", endpoint: "/admin/clients" },
  { key: "core-values", label: "Core Values", endpoint: "/admin/core-values" },
  { key: "leadership", label: "Leadership", endpoint: "/admin/leadership" },
  { key: "facilities", label: "Facilities", endpoint: "/admin/facilities" },
  { key: "equipment", label: "Equipment", endpoint: "/admin/equipment" },
  { key: "articles", label: "Insights / Articles", endpoint: "/admin/articles" },
  { key: "downloads", label: "Downloads", endpoint: "/admin/downloads" },
  { key: "redirects", label: "SEO Redirects", endpoint: "/admin/redirects" },
] as const;

type GenericRecord = {
  _id: string;
  name?: string;
  title?: string;
  fullName?: string;
  slug?: string;
  sourcePath?: string;
  destinationPath?: string;
  publicationStatus?: string;
  category?: string;
};

export default function AdminCollectionsPage() {
  const [activeKey, setActiveKey] = useState<string>("businesses");
  const [items, setItems] = useState<GenericRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeCollection = COLLECTIONS.find((c) => c.key === activeKey) ?? COLLECTIONS[0];

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiClient.getPaginated<GenericRecord>(
        `${activeCollection.endpoint}?limit=50`
      );
      setItems(res.data);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Unable to load collection");
    } finally {
      setLoading(false);
    }
  }, [activeCollection.endpoint]);

  useEffect(() => {
    void loadItems();
  }, [loadItems]);

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this record?")) return;
    try {
      await apiClient.delete(`${activeCollection.endpoint}/${id}`);
      await loadItems();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Delete failed");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold">CMS Collections</h1>
        <p className="text-sm text-rds-graphite">
          Inspect and manage divisions, pillars, services, industries, clients, facilities, articles, and redirects.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {COLLECTIONS.map((col) => (
          <button
            key={col.key}
            type="button"
            onClick={() => setActiveKey(col.key)}
            className={
              col.key === activeKey
                ? "bg-rds-carbon px-3 py-1.5 text-xs font-semibold text-rds-gold"
                : "border border-rds-silver/40 bg-white px-3 py-1.5 text-xs text-rds-carbon hover:border-rds-gold"
            }
          >
            {col.label}
          </button>
        ))}
      </div>

      {error && <p role="alert" className="border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}

      <div className="overflow-x-auto border border-rds-silver/30 bg-white">
        {loading ? (
          <p className="p-5 text-sm text-rds-graphite">Loading {activeCollection.label}...</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-rds-silver/30 bg-rds-platinum text-xs uppercase text-rds-graphite">
              <tr>
                <th className="p-3">Name / Title</th>
                <th className="p-3">Slug / Path</th>
                <th className="p-3">Status / Category</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rds-silver/20">
              {items.map((item) => (
                <tr key={item._id}>
                  <td className="p-3 font-medium">
                    {item.name ?? item.title ?? item.fullName ?? item.sourcePath ?? item._id}
                  </td>
                  <td className="p-3 text-xs text-rds-graphite">
                    {item.slug ?? item.destinationPath ?? "—"}
                  </td>
                  <td className="p-3 text-xs uppercase text-rds-graphite">
                    {item.publicationStatus ?? item.category ?? "active"}
                  </td>
                  <td className="p-3 text-xs">
                    <button
                      type="button"
                      onClick={() => void handleDelete(item._id)}
                      className="text-red-700 underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-rds-graphite">
                    No records in {activeCollection.label}.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
