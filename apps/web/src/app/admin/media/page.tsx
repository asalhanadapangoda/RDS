"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { apiClient, ApiClientError } from "@/lib/api-client";

interface MediaRecord {
  _id: string;
  publicId: string;
  secureUrl: string;
  resourceType: "image" | "video" | "raw";
  folder: string;
  alt: string;
  width?: number;
  height?: number;
}

interface SignedParams {
  timestamp: number;
  signature: string;
  folder: string;
  cloudName: string;
  apiKey: string;
}

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaRecord[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [folder, setFolder] = useState("projects");
  const [alt, setAlt] = useState("");
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadMedia = useCallback(async () => {
    try {
      const res = await apiClient.getPaginated<MediaRecord>("/admin/media?limit=50");
      setItems(res.data);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to load media");
    }
  }, []);

  useEffect(() => {
    void loadMedia();
  }, [loadMedia]);

  async function handleUpload(e: FormEvent) {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setError(null);
    setMessage(null);

    try {
      const signRes = await apiClient.post<SignedParams>("/admin/media/sign", { folder });
      const { timestamp, signature, folder: signedFolder, cloudName, apiKey } = signRes.data;

      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", apiKey);
      formData.append("timestamp", String(timestamp));
      formData.append("signature", signature);
      formData.append("folder", signedFolder);

      const resourceType = file.type.startsWith("video/") ? "video" : "image";
      const cloudRes = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
        { method: "POST", body: formData }
      );
      const uploaded = (await cloudRes.json()) as {
        public_id?: string;
        url?: string;
        secure_url?: string;
        format?: string;
        bytes?: number;
        width?: number;
        height?: number;
        error?: { message?: string };
      };

      if (!cloudRes.ok || !uploaded.public_id || !uploaded.secure_url || !uploaded.url) {
        throw new Error(uploaded.error?.message ?? "Cloudinary upload failed");
      }

      await apiClient.post("/admin/media", {
        publicId: uploaded.public_id,
        url: uploaded.url,
        secureUrl: uploaded.secure_url,
        resourceType,
        format: uploaded.format,
        mimeType: file.type || "image/jpeg",
        bytes: uploaded.bytes,
        width: uploaded.width,
        height: uploaded.height,
        folder: signedFolder,
        alt: alt.trim() || file.name,
      });

      setMessage("Uploaded to Cloudinary and saved to media library.");
      setFile(null);
      setAlt("");
      await loadMedia();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this media asset?")) return;
    setError(null);
    try {
      await apiClient.delete(`/admin/media/${id}`);
      setMessage("Media deleted.");
      await loadMedia();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Delete failed");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold">Media Library (Cloudinary)</h1>
        <p className="text-sm text-rds-graphite">
          Signed direct uploads with alt text metadata and in-use deletion protection.
        </p>
      </div>

      {message && <p className="border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">{message}</p>}
      {error && <p role="alert" className="border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}

      <form onSubmit={(e) => void handleUpload(e)} className="grid gap-3 border border-rds-silver/30 bg-white p-5 md:grid-cols-4">
        <input
          type="file"
          required
          accept="image/*,video/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="text-xs"
        />
        <input
          required
          placeholder="Descriptive SEO alt text"
          value={alt}
          onChange={(e) => setAlt(e.target.value)}
          className="h-10 border border-rds-silver/50 px-3 text-sm"
        />
        <select
          value={folder}
          onChange={(e) => setFolder(e.target.value)}
          className="h-10 border border-rds-silver/50 bg-white px-3 text-sm"
        >
          <option value="projects">Folder: projects</option>
          <option value="pillars">Folder: pillars</option>
          <option value="avelora">Folder: avelora</option>
          <option value="facilities">Folder: facilities</option>
        </select>
        <Button type="submit" variant="gold" disabled={uploading || !file}>
          {uploading ? "Uploading..." : "Signed Upload"}
        </Button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item._id} className="border border-rds-silver/30 bg-white p-3">
            {item.resourceType === "video" ? (
              <video src={item.secureUrl} controls className="aspect-video w-full bg-rds-carbon" />
            ) : (
              <img
                src={item.secureUrl}
                alt={item.alt}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            )}
            <p className="mt-2 truncate text-xs font-medium">{item.alt}</p>
            <p className="truncate text-[11px] text-rds-graphite">{item.folder}</p>
            <button
              type="button"
              onClick={() => void handleDelete(item._id)}
              className="mt-2 text-xs text-red-700 underline"
            >
              Delete
            </button>
          </div>
        ))}
        {items.length === 0 && (
          <p className="col-span-full text-sm text-rds-graphite">No uploaded media assets yet.</p>
        )}
      </div>
    </div>
  );
}
