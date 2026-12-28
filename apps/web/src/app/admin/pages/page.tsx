"use client";

import { CMS_BLOCK_TYPES, type CmsBlockType, type PublicationStatus } from "@rds/shared-types";
import { useCallback, useEffect, useState } from "react";
import { BlockRenderer, type CmsBlock } from "@/components/cms/BlockRenderer";
import { Button } from "@/components/ui/button";
import { apiClient, ApiClientError } from "@/lib/api-client";

interface CmsPageRecord {
  _id: string;
  title: string;
  slug: string;
  publicationStatus: PublicationStatus;
  contentBlocks: CmsBlock[];
}

export default function AdminPagesBuilderPage() {
  const [pages, setPages] = useState<CmsPageRecord[]>([]);
  const [title, setTitle] = useState("New Landing Page");
  const [slug, setSlug] = useState("new-landing-page");
  const [publicationStatus, setPublicationStatus] = useState<PublicationStatus>("draft");
  const [blocks, setBlocks] = useState<CmsBlock[]>([]);
  const [newBlockType, setNewBlockType] = useState<CmsBlockType>("hero");
  const [preview, setPreview] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadPages = useCallback(async () => {
    try {
      const res = await apiClient.get<CmsPageRecord[]>("/admin/pages");
      setPages(res.data);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to load pages");
    }
  }, []);

  useEffect(() => {
    void loadPages();
  }, [loadPages]);

  function addBlock() {
    setBlocks((prev) => [
      ...prev,
      {
        id: `blk-${Date.now()}`,
        type: newBlockType,
        visible: true,
        order: prev.length,
        data: { heading: `New ${newBlockType.replace(/_/g, " ")} block`, body: "" },
      },
    ]);
  }

  function moveBlock(index: number, dir: -1 | 1) {
    setBlocks((prev) => {
      const target = index + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const current = copy[index];
      const swap = copy[target];
      if (!current || !swap) return prev;
      copy[index] = swap;
      copy[target] = current;
      return copy.map((b, i) => ({ ...b, order: i }));
    });
  }

  async function savePage() {
    setError(null);
    setMessage(null);
    try {
      await apiClient.put("/admin/pages", {
        title,
        slug,
        publicationStatus,
        contentBlocks: blocks.map((b, idx) => ({ ...b, order: idx })),
      });
      setMessage(`Saved page "/${slug}" (${publicationStatus}).`);
      await loadPages();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to save page");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold">Dynamic Page Builder</h1>
          <p className="text-sm text-rds-graphite">
            Compose pages from 19 validated CMS blocks (no arbitrary HTML/JS execution).
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setPreview((v) => !v)}>
            {preview ? "Edit Blocks" : "Live Preview"}
          </Button>
          <Button variant="gold" size="sm" onClick={() => void savePage()}>
            Save Page
          </Button>
        </div>
      </div>

      {message && <p className="border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">{message}</p>}
      {error && <p role="alert" className="border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}

      {pages.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {pages.map((p) => (
            <button
              key={p._id}
              type="button"
              onClick={() => {
                setTitle(p.title);
                setSlug(p.slug);
                setPublicationStatus(p.publicationStatus);
                setBlocks(p.contentBlocks ?? []);
              }}
              className="border border-rds-silver/40 bg-white px-3 py-1.5 text-xs hover:border-rds-gold"
            >
              /{p.slug} ({p.publicationStatus})
            </button>
          ))}
        </div>
      )}

      {preview ? (
        <div className="border border-rds-silver/30 bg-rds-platinum p-4">
          <BlockRenderer blocks={blocks} />
        </div>
      ) : (
        <div className="space-y-4 border border-rds-silver/30 bg-white p-5">
          <div className="grid gap-3 md:grid-cols-3">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Page title"
              className="h-10 border border-rds-silver/50 px-3 text-sm"
            />
            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="page-slug"
              className="h-10 border border-rds-silver/50 px-3 text-sm"
            />
            <select
              value={publicationStatus}
              onChange={(e) => setPublicationStatus(e.target.value as PublicationStatus)}
              className="h-10 border border-rds-silver/50 bg-white px-3 text-sm"
            >
              <option value="draft">draft</option>
              <option value="in_review">in_review</option>
              <option value="published">published</option>
              <option value="archived">archived</option>
            </select>
          </div>

          <div className="flex gap-2">
            <select
              value={newBlockType}
              onChange={(e) => setNewBlockType(e.target.value as CmsBlockType)}
              className="h-10 border border-rds-silver/50 bg-white px-3 text-sm"
            >
              {CMS_BLOCK_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type.replace(/_/g, " ")}
                </option>
              ))}
            </select>
            <Button variant="carbon" size="sm" onClick={addBlock}>
              + Add Block
            </Button>
          </div>

          <div className="space-y-3">
            {blocks.map((block, idx) => (
              <div key={block.id} className="border border-rds-silver/30 bg-rds-platinum/50 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    {idx + 1}. {block.type.replace(/_/g, " ")}
                  </span>
                  <div className="space-x-2 text-xs">
                    <button type="button" onClick={() => moveBlock(idx, -1)} className="underline">
                      Up
                    </button>
                    <button type="button" onClick={() => moveBlock(idx, 1)} className="underline">
                      Down
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setBlocks((prev) =>
                          prev.map((b, i) => (i === idx ? { ...b, visible: !b.visible } : b))
                        )
                      }
                      className="underline"
                    >
                      {block.visible ? "Hide" : "Show"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setBlocks((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-red-700 underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <input
                  value={String(block.data.heading ?? block.data.headline ?? "")}
                  onChange={(e) =>
                    setBlocks((prev) =>
                      prev.map((b, i) =>
                        i === idx
                          ? { ...b, data: { ...b.data, heading: e.target.value, headline: e.target.value } }
                          : b
                      )
                    )
                  }
                  placeholder="Block heading"
                  className="mt-2 h-9 w-full border border-rds-silver/50 bg-white px-2 text-sm"
                />
                <textarea
                  rows={2}
                  value={String(block.data.body ?? block.data.description ?? "")}
                  onChange={(e) =>
                    setBlocks((prev) =>
                      prev.map((b, i) =>
                        i === idx
                          ? { ...b, data: { ...b.data, body: e.target.value, description: e.target.value } }
                          : b
                      )
                    )
                  }
                  placeholder="Block body / description"
                  className="mt-2 w-full border border-rds-silver/50 bg-white p-2 text-sm"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
