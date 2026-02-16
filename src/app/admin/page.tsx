"use client";

import { useEffect, useState } from "react";
import { getLeads } from "@/lib/store";
import { Lead } from "@/lib/types";

const statusColors: Record<string, string> = {
  new: "#0072b5",
  contacted: "#d49b2a",
  qualified: "#3a9d5c",
  closed: "#9ca3af",
};

const statusBg: Record<string, string> = {
  new: "#eff6ff",
  contacted: "#fef9ee",
  qualified: "#f0fdf4",
  closed: "#f3f4f6",
};

export default function AdminDashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    setLeads(getLeads());
  }, []);

  const stats = {
    newLeads: leads.filter((l) => l.status === "new").length,
    thisMonth: leads.filter((l) => {
      const d = new Date(l.createdAt);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length,
    contacted: leads.filter((l) => l.status === "contacted").length,
    closed: leads.filter((l) => l.status === "closed").length,
  };

  const recentLeads = leads.slice(0, 10);

  return (
    <div>
      <h1 className="text-2xl font-bold" style={{ color: "#1f2937" }}>Dashboard</h1>
      <p className="mt-1 text-sm" style={{ color: "#6b7280" }}>
        Overview of your leads and activity.
      </p>

      {/* Stat cards */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "New Leads", value: stats.newLeads, color: "#0072b5" },
          { label: "This Month", value: stats.thisMonth, color: "#1f2937" },
          { label: "Contacted", value: stats.contacted, color: "#d49b2a" },
          { label: "Closed", value: stats.closed, color: "#3a9d5c" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border p-5"
            style={{ background: "#ffffff", borderColor: "#e5e7eb" }}
          >
            <p className="text-xs font-medium" style={{ color: "#9ca3af" }}>{stat.label}</p>
            <p className="mt-1 text-3xl font-bold" style={{ color: stat.color }}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Recent leads */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold" style={{ color: "#1f2937" }}>Recent Leads</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border" style={{ background: "#ffffff", borderColor: "#e5e7eb" }}>
          {recentLeads.length === 0 ? (
            <div className="p-8 text-center text-sm" style={{ color: "#9ca3af" }}>
              No leads yet. They will appear here once someone uses the revenue calculator.
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid #f3f4f6" }}>
                  {["Email", "Beds", "Location", "Date", "Status"].map((h) => (
                    <th key={h} className="px-6 py-3 text-left font-medium" style={{ color: "#9ca3af" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentLeads.map((lead) => (
                  <tr key={lead.id} style={{ borderBottom: "1px solid #f9fafb" }}>
                    <td className="px-6 py-3 font-medium" style={{ color: "#374151" }}>{lead.email}</td>
                    <td className="px-6 py-3" style={{ color: "#6b7280" }}>
                      {lead.bedrooms === 0 ? "Studio" : lead.bedrooms}
                    </td>
                    <td className="px-6 py-3 capitalize" style={{ color: "#6b7280" }}>{lead.location}</td>
                    <td className="px-6 py-3" style={{ color: "#9ca3af" }}>
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-3">
                      <span
                        className="inline-flex rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide"
                        style={{
                          color: statusColors[lead.status] || "#6b7280",
                          background: statusBg[lead.status] || "#f3f4f6",
                        }}
                      >
                        {lead.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
