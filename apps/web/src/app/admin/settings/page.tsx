"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { apiClient, ApiClientError } from "@/lib/api-client";

interface SiteSettingsRecord {
  companyName: string;
  groupName: string;
  registeredOffice: string;
  workshopAddress: string;
  phone: string;
  email: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettingsRecord | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiClient
      .get<SiteSettingsRecord>("/admin/site-settings")
      .then((res) => setSettings(res.data))
      .catch((err: Error) => setError(err.message));
  }, []);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setError(null);
    setMessage(null);
    try {
      await apiClient.patch("/admin/site-settings", settings);
      setMessage("Site settings saved and public pages revalidated.");
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to save settings");
    }
  }

  if (!settings) {
    return <p className="text-sm text-rds-graphite">{error ?? "Loading settings..."}</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold">Global Site Settings</h1>
        <p className="text-sm text-rds-graphite">Manage corporate contact details and default SEO metadata.</p>
      </div>

      {message && <p className="border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">{message}</p>}
      {error && <p role="alert" className="border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}

      <form onSubmit={(e) => void handleSave(e)} className="max-w-2xl space-y-4 border border-rds-silver/30 bg-white p-6">
        {(
          [
            ["companyName", "Company Name"],
            ["groupName", "Group Name"],
            ["registeredOffice", "Registered Office"],
            ["workshopAddress", "Workshop Address"],
            ["phone", "Phone"],
            ["email", "Email"],
            ["defaultSeoTitle", "Default SEO Title"],
            ["defaultSeoDescription", "Default SEO Description"],
          ] as const
        ).map(([field, label]) => (
          <div key={field}>
            <label className="block text-xs font-semibold uppercase tracking-wider">{label}</label>
            <input
              value={settings[field] ?? ""}
              onChange={(e) => setSettings({ ...settings, [field]: e.target.value })}
              className="mt-1 h-10 w-full border border-rds-silver/50 px-3 text-sm"
            />
          </div>
        ))}
        <Button type="submit" variant="gold">
          Save Settings
        </Button>
      </form>
    </div>
  );
}
