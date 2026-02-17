"use client";

import { useEffect, useState } from "react";
import { getSectionSettings, toggleSectionVisibility } from "@/lib/store";
import { SectionSetting } from "@/lib/types";

const sectionLabels: Record<string, string> = {
  hero: "Hero Section",
  services: "Who Is It For? (Services)",
  comparison: "Long-Term vs Short-Term",
  process: "How It Works",
  trust: "Trust & Safety",
  reviews: "Client Reviews",
  portfolio: "Our Works (Portfolio)",
  calculator: "Revenue Calculator",
  cta: "Final CTA",
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SectionSetting[]>([]);

  useEffect(() => {
    setSettings(getSectionSettings());
  }, []);

  const handleToggle = (sectionId: string) => {
    if (sectionId === "hero") return;
    toggleSectionVisibility(sectionId);
    setSettings(getSectionSettings());
  };

  return (
    <div>
      <h1 className="text-2xl font-bold" style={{ color: "#1f2937" }}>Settings</h1>
      <p className="mt-1 text-sm" style={{ color: "#6b7280" }}>
        Control section visibility on the homepage.
      </p>

      <div className="mt-6 rounded-2xl border" style={{ background: "#ffffff", borderColor: "#e5e7eb" }}>
        <div className="divide-y" style={{ borderColor: "#f3f4f6" }}>
          {settings.map((setting) => (
            <div
              key={setting.sectionId}
              className="flex items-center justify-between px-6 py-4"
              style={{ borderColor: "#f3f4f6" }}
            >
              <div>
                <p className="text-sm font-medium" style={{ color: "#374151" }}>
                  {sectionLabels[setting.sectionId] || setting.sectionId}
                </p>
                {setting.sectionId === "hero" && (
                  <p className="text-xs" style={{ color: "#9ca3af" }}>Always visible</p>
                )}
              </div>
              <button
                onClick={() => handleToggle(setting.sectionId)}
                disabled={setting.sectionId === "hero"}
                className="relative h-6 w-11 rounded-full transition-colors"
                style={{
                  background: setting.visible ? "#0072b5" : "#d1d5db",
                  opacity: setting.sectionId === "hero" ? 0.5 : 1,
                  cursor: setting.sectionId === "hero" ? "not-allowed" : "pointer",
                }}
              >
                <span
                  className="absolute top-0.5 left-0.5 h-5 w-5 rounded-full shadow-sm transition-transform"
                  style={{
                    background: "#ffffff",
                    transform: setting.visible ? "translateX(20px)" : "translateX(0)",
                  }}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
