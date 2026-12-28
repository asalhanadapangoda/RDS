"use client";

import {
  PROJECT_STATUSES,
  PUBLICATION_STATUSES,
  type ProjectStatus,
  type PublicationStatus,
} from "@rds/shared-types";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { apiClient, ApiClientError } from "@/lib/api-client";

interface RefItem {
  _id: string;
  name: string;
  slug: string;
  pillarNumber?: string;
}

interface MediaOption {
  _id: string;
  alt: string;
  secureUrl: string;
}

interface AdminProject {
  _id: string;
  title: string;
  slug: string;
  summary?: string;
  description?: string;
  location: string;
  status: ProjectStatus;
  publicationStatus: PublicationStatus;
  featured: boolean;
  homepageVisibility?: boolean;
  showContractValue?: boolean;
  coverImageId?: string;
  businessId?: RefItem;
  corePillarIds: RefItem[];
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [businesses, setBusinesses] = useState<RefItem[]>([]);
  const [pillars, setPillars] = useState<RefItem[]>([]);
  const [mediaOptions, setMediaOptions] = useState<MediaOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [editTarget, setEditTarget] = useState<AdminProject | null>(null);

  // Create form state
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [location, setLocation] = useState("");
  const [summary, setSummary] = useState("");
  const [description, setDescription] = useState("");
  const [businessId, setBusinessId] = useState("");
  const [selectedPillarIds, setSelectedPillarIds] = useState<string[]>([]);
  const [status, setStatus] = useState<ProjectStatus>("ongoing");

  // Progress update modal state
  const [updateTarget, setUpdateTarget] = useState<AdminProject | null>(null);
  const [updateTitle, setUpdateTitle] = useState("");
  const [updateStage, setUpdateStage] = useState("");
  const [updateDesc, setUpdateDesc] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [projRes, bizRes, pilRes, mediaRes] = await Promise.all([
        apiClient.getPaginated<AdminProject>("/admin/projects?limit=50"),
        apiClient.getPaginated<RefItem>("/admin/businesses?limit=50"),
        apiClient.getPaginated<RefItem>("/admin/core-pillars?limit=50"),
        apiClient.getPaginated<MediaOption>("/admin/media?limit=50"),
      ]);
      setProjects(projRes.data);
      setBusinesses(bizRes.data);
      setPillars(pilRes.data);
      setMediaOptions(mediaRes.data);
      if (!businessId && bizRes.data[0]) {
        setBusinessId(bizRes.data[0]._id);
      }
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to load projects");
    } finally {
      setLoading(false);
    }
  }, [businessId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    try {
      await apiClient.post("/admin/projects", {
        title,
        slug,
        location,
        summary,
        description,
        businessId,
        corePillarIds: selectedPillarIds,
        status,
        publicationStatus: "draft",
      });
      setMessage("Draft project created.");
      setShowCreate(false);
      setTitle("");
      setSlug("");
      setLocation("");
      setSummary("");
      setDescription("");
      setSelectedPillarIds([]);
      await loadData();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to create project");
    }
  }

  async function handlePublicationChange(id: string, publicationStatus: PublicationStatus) {
    setError(null);
    setMessage(null);
    try {
      await apiClient.patch(`/admin/projects/${id}/publication`, { publicationStatus });
      setMessage(`Updated publication status to ${publicationStatus} (live site revalidated).`);
      await loadData();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Permission denied or update failed");
    }
  }

  async function handleDuplicate(id: string) {
    try {
      await apiClient.post(`/admin/projects/${id}/duplicate`);
      setMessage("Created draft duplicate.");
      await loadData();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Duplicate failed");
    }
  }

  async function handleDelete(id: string, name: string) {
    if (!window.confirm(`Permanently delete project "${name}"?`)) return;
    try {
      await apiClient.delete(`/admin/projects/${id}`);
      setMessage("Project deleted.");
      await loadData();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Delete failed");
    }
  }

  async function handleSaveEdit(e: FormEvent) {
    e.preventDefault();
    if (!editTarget) return;
    setError(null);
    setMessage(null);
    try {
      await apiClient.patch(`/admin/projects/${editTarget._id}`, {
        title: editTarget.title,
        location: editTarget.location,
        status: editTarget.status,
        featured: editTarget.featured,
        homepageVisibility: Boolean(editTarget.homepageVisibility),
        showContractValue: Boolean(editTarget.showContractValue),
        ...(editTarget.coverImageId ? { coverImageId: editTarget.coverImageId } : {}),
      });
      setMessage(`Updated "${editTarget.title}".`);
      setEditTarget(null);
      await loadData();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to update project");
    }
  }

  async function handleAddProgressUpdate(e: FormEvent) {
    e.preventDefault();
    if (!updateTarget) return;
    try {
      await apiClient.post(`/admin/projects/${updateTarget._id}/updates`, {
        title: updateTitle,
        constructionStage: updateStage,
        description: updateDesc,
        date: new Date().toISOString(),
        publicationStatus: "published",
      });
      setMessage(`Added progress update to ${updateTarget.title}.`);
      setUpdateTarget(null);
      setUpdateTitle("");
      setUpdateStage("");
      setUpdateDesc("");
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to add update");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold">Projects CMS</h1>
          <p className="text-sm text-rds-graphite">
            Manage completed &amp; ongoing projects, multi-pillar tagging, and publication workflow.
          </p>
        </div>
        <Button variant="gold" onClick={() => setShowCreate((v) => !v)}>
          {showCreate ? "Cancel" : "+ New Project"}
        </Button>
      </div>

      {message && <p className="border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">{message}</p>}
      {error && <p role="alert" className="border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}

      {showCreate && (
        <form onSubmit={(e) => void handleCreate(e)} className="space-y-4 border border-rds-silver/30 bg-white p-5">
          <h2 className="font-heading text-lg font-semibold">Create Project Draft</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <input
              required
              placeholder="Project title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setSlug(
                  e.target.value
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/^-|-$/g, "")
                );
              }}
              className="h-10 border border-rds-silver/50 px-3 text-sm"
            />
            <input
              required
              placeholder="slug-url"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="h-10 border border-rds-silver/50 px-3 text-sm"
            />
            <input
              required
              placeholder="Location (e.g. Wattala, Sri Lanka)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="h-10 border border-rds-silver/50 px-3 text-sm"
            />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as ProjectStatus)}
              className="h-10 border border-rds-silver/50 bg-white px-3 text-sm"
            >
              {PROJECT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  Status: {s}
                </option>
              ))}
            </select>
            <select
              value={businessId}
              onChange={(e) => setBusinessId(e.target.value)}
              className="h-10 border border-rds-silver/50 bg-white px-3 text-sm"
            >
              {businesses.map((b) => (
                <option key={b._id} value={b._id}>
                  Division: {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider">Assign Core Pillars (M:N)</p>
            <div className="flex flex-wrap gap-3">
              {pillars.map((p) => {
                const checked = selectedPillarIds.includes(p._id);
                return (
                  <label key={p._id} className="inline-flex items-center gap-1.5 text-xs">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setSelectedPillarIds((prev) =>
                          checked ? prev.filter((id) => id !== p._id) : [...prev, p._id]
                        )
                      }
                    />
                    {p.pillarNumber} {p.name}
                  </label>
                );
              })}
            </div>
          </div>

          <input
            required
            placeholder="Short summary (min 10 chars)"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="h-10 w-full border border-rds-silver/50 px-3 text-sm"
          />
          <textarea
            required
            rows={3}
            placeholder="Full project description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-rds-silver/50 p-3 text-sm"
          />
          <Button type="submit" variant="carbon">
            Save Project Draft
          </Button>
        </form>
      )}

      {editTarget && (
        <form onSubmit={(e) => void handleSaveEdit(e)} className="space-y-3 border border-rds-carbon bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-semibold">Edit Project — {editTarget.title}</h2>
            <button type="button" onClick={() => setEditTarget(null)} className="text-xs underline">
              Close
            </button>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <input
              required
              value={editTarget.title}
              onChange={(e) => setEditTarget({ ...editTarget, title: e.target.value })}
              className="h-10 border border-rds-silver/50 px-3 text-sm"
            />
            <input
              required
              value={editTarget.location}
              onChange={(e) => setEditTarget({ ...editTarget, location: e.target.value })}
              className="h-10 border border-rds-silver/50 px-3 text-sm"
            />
            <select
              value={editTarget.status}
              onChange={(e) =>
                setEditTarget({ ...editTarget, status: e.target.value as ProjectStatus })
              }
              className="h-10 border border-rds-silver/50 bg-white px-3 text-sm"
            >
              {PROJECT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <select
              value={editTarget.coverImageId ?? ""}
              onChange={(e) =>
                setEditTarget({ ...editTarget, coverImageId: e.target.value || undefined })
              }
              className="h-10 border border-rds-silver/50 bg-white px-3 text-sm md:col-span-2"
            >
              <option value="">Cover Image: None selected</option>
              {mediaOptions.map((m) => (
                <option key={m._id} value={m._id}>
                  {m.alt}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap gap-5 text-xs">
            <label className="inline-flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={editTarget.featured}
                onChange={(e) => setEditTarget({ ...editTarget, featured: e.target.checked })}
              />
              Featured
            </label>
            <label className="inline-flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={Boolean(editTarget.homepageVisibility)}
                onChange={(e) =>
                  setEditTarget({ ...editTarget, homepageVisibility: e.target.checked })
                }
              />
              Homepage Visible
            </label>
            <label className="inline-flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={Boolean(editTarget.showContractValue)}
                onChange={(e) =>
                  setEditTarget({ ...editTarget, showContractValue: e.target.checked })
                }
              />
              Approve Public Contract Value
            </label>
          </div>
          <Button type="submit" variant="gold" size="sm">
            Save Changes
          </Button>
        </form>
      )}

      {updateTarget && (
        <form onSubmit={(e) => void handleAddProgressUpdate(e)} className="space-y-3 border border-rds-gold bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-semibold">
              Add Progress Update — {updateTarget.title}
            </h2>
            <button type="button" onClick={() => setUpdateTarget(null)} className="text-xs underline">
              Close
            </button>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <input
              required
              placeholder="Update title"
              value={updateTitle}
              onChange={(e) => setUpdateTitle(e.target.value)}
              className="h-10 border border-rds-silver/50 px-3 text-sm"
            />
            <input
              required
              placeholder="Construction stage (e.g. Steel Erection)"
              value={updateStage}
              onChange={(e) => setUpdateStage(e.target.value)}
              className="h-10 border border-rds-silver/50 px-3 text-sm"
            />
          </div>
          <textarea
            required
            rows={2}
            placeholder="Verified progress notes..."
            value={updateDesc}
            onChange={(e) => setUpdateDesc(e.target.value)}
            className="w-full border border-rds-silver/50 p-3 text-sm"
          />
          <Button type="submit" variant="gold" size="sm">
            Publish Progress Update
          </Button>
        </form>
      )}

      <div className="overflow-x-auto border border-rds-silver/30 bg-white">
        {loading ? (
          <p className="p-5 text-sm text-rds-graphite">Loading projects...</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-rds-silver/30 bg-rds-platinum text-xs uppercase text-rds-graphite">
              <tr>
                <th className="p-3">Title &amp; Location</th>
                <th className="p-3">Project Status</th>
                <th className="p-3">Publication</th>
                <th className="p-3">Pillars</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rds-silver/20">
              {projects.map((p) => (
                <tr key={p._id}>
                  <td className="p-3">
                    <p className="font-medium text-rds-carbon">{p.title}</p>
                    <p className="text-xs text-rds-graphite">{p.location}</p>
                  </td>
                  <td className="p-3 uppercase text-xs">{p.status}</td>
                  <td className="p-3">
                    <select
                      aria-label={`Publication status for ${p.title}`}
                      value={p.publicationStatus}
                      onChange={(e) =>
                        void handlePublicationChange(p._id, e.target.value as PublicationStatus)
                      }
                      className="h-8 border border-rds-silver/50 bg-white px-2 text-xs"
                    >
                      {PUBLICATION_STATUSES.map((ps) => (
                        <option key={ps} value={ps}>
                          {ps}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-3 text-xs text-rds-graphite">
                    {p.corePillarIds.map((c) => c.pillarNumber ?? c.name).join(", ")}
                  </td>
                  <td className="p-3 space-x-2 whitespace-nowrap text-xs">
                    <button
                      type="button"
                      onClick={() => setEditTarget(p)}
                      className="underline hover:text-rds-gold-bronze"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setUpdateTarget(p)}
                      className="underline hover:text-rds-gold-bronze"
                    >
                      + Progress
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDuplicate(p._id)}
                      className="underline hover:text-rds-gold-bronze"
                    >
                      Duplicate
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(p._id, p.title)}
                      className="text-red-700 underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
