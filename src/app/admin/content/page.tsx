"use client";

import { useEffect, useState } from "react";
import { getContentBlocks, updateContentBlock } from "@/lib/store";
import { ContentBlock } from "@/lib/types";

export default function AdminContentPage() {
  const [blocks, setBlocks] = useState<ContentBlock[]>([]);
  const [editValues, setEditValues] = useState<Record<string, string>>({});
  const [savedId, setSavedId] = useState<string | null>(null);

  useEffect(() => {
    const data = getContentBlocks();
    setBlocks(data);
    const values: Record<string, string> = {};
    data.forEach((b) => (values[b.id] = b.content));
    setEditValues(values);
  }, []);

  const handleSave = (id: string) => {
    updateContentBlock(id, editValues[id]);
    setSavedId(id);
    setTimeout(() => setSavedId(null), 2000);
    setBlocks(getContentBlocks());
  };

  // Group by section
  const sections = blocks.reduce(
    (acc, block) => {
      if (!acc[block.section]) acc[block.section] = [];
      acc[block.section].push(block);
      return acc;
    },
    {} as Record<string, ContentBlock[]>
  );

  const sectionLabels: Record<string, string> = {
    hero: "Hero Section",
    services: "Services Section",
    comparison: "Comparison Section",
    process: "Process Section",
    trust: "Trust & Safety Section",
    calculator: "Revenue Calculator",
    cta: "Final CTA",
  };

  const fieldLabels: Record<string, string> = {
    hero_headline: "Headline",
    hero_subheadline: "Sub-headline",
    hero_cta: "CTA Button Text",
  };

  return (
    <div>
      <h1 className="text-2xl font-bold" style={{ color: "#1f2937" }}>Content</h1>
      <p className="mt-1 text-sm" style={{ color: "#6b7280" }}>
        Edit key text blocks across the website.
      </p>

      <div className="mt-6 space-y-8">
        {Object.entries(sections).map(([section, sectionBlocks]) => (
          <div
            key={section}
            className="rounded-2xl border p-6"
            style={{ background: "#ffffff", borderColor: "#e5e7eb" }}
          >
            <h2 className="text-lg font-semibold" style={{ color: "#1f2937" }}>
              {sectionLabels[section] || section}
            </h2>
            <div className="mt-4 space-y-4">
              {sectionBlocks.map((block) => (
                <div key={block.id}>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: "#4b5563" }}>
                    {fieldLabels[block.id] || block.id}
                  </label>
                  {block.content.length > 80 ? (
                    <textarea
                      value={editValues[block.id] || ""}
                      onChange={(e) =>
                        setEditValues((prev) => ({
                          ...prev,
                          [block.id]: e.target.value,
                        }))
                      }
                      rows={3}
                      className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                      style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
                    />
                  ) : (
                    <input
                      type="text"
                      value={editValues[block.id] || ""}
                      onChange={(e) =>
                        setEditValues((prev) => ({
                          ...prev,
                          [block.id]: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                      style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
                    />
                  )}
                  <div className="mt-2 flex items-center gap-3">
                    <button
                      onClick={() => handleSave(block.id)}
                      className="rounded-lg px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:opacity-90"
                      style={{ background: savedId === block.id ? "#3a9d5c" : "#0072b5" }}
                    >
                      {savedId === block.id ? "Saved!" : "Save"}
                    </button>
                    <span className="text-xs" style={{ color: "#9ca3af" }}>
                      Last updated: {new Date(block.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
