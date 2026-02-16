"use client";

import { useEffect, useState } from "react";
import { getLeads, updateLead, deleteLead } from "@/lib/store";
import { Lead } from "@/lib/types";
import { cn } from "@/lib/utils";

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

const statusOptions: Lead["status"][] = ["new", "contacted", "qualified", "closed"];

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [editNotes, setEditNotes] = useState("");

  useEffect(() => {
    setLeads(getLeads());
  }, []);

  const refresh = () => setLeads(getLeads());

  const handleStatusUpdate = (id: string, status: Lead["status"]) => {
    updateLead(id, { status });
    refresh();
  };

  const handleNotesUpdate = (id: string) => {
    updateLead(id, { notes: editNotes });
    refresh();
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this lead?")) {
      deleteLead(id);
      setExpandedId(null);
      refresh();
    }
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesFilter = filter === "all" || lead.status === filter;
    const matchesSearch =
      !search ||
      lead.email.toLowerCase().includes(search.toLowerCase()) ||
      lead.location.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div>
      <h1 className="text-2xl font-bold" style={{ color: "#1f2937" }}>Leads</h1>
      <p className="mt-1 text-sm" style={{ color: "#6b7280" }}>
        Manage calculator submissions and track follow-ups.
      </p>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {["all", ...statusOptions].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className="rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors"
              style={{
                background: filter === status ? "#0072b5" : "#f3f4f6",
                color: filter === status ? "#ffffff" : "#6b7280",
              }}
            >
              {status}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by email or location..."
          className="rounded-xl border px-4 py-2 text-sm outline-none sm:w-64"
          style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
        />
      </div>

      {/* Leads table */}
      <div className="mt-4 overflow-x-auto rounded-2xl border" style={{ background: "#ffffff", borderColor: "#e5e7eb" }}>
        {filteredLeads.length === 0 ? (
          <div className="p-8 text-center text-sm" style={{ color: "#9ca3af" }}>
            {leads.length === 0 ? "No leads yet." : "No leads match your filter."}
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid #f3f4f6" }}>
                {["Email", "Phone", "Beds", "Location", "Date", "Status"].map((h) => (
                  <th key={h} className="px-6 py-3 text-left font-medium" style={{ color: "#9ca3af" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tbody key={lead.id}>
                  <tr
                    onClick={() => {
                      if (expandedId === lead.id) {
                        setExpandedId(null);
                      } else {
                        setExpandedId(lead.id);
                        setEditNotes(lead.notes || "");
                      }
                    }}
                    className="cursor-pointer transition-colors"
                    style={{ borderBottom: "1px solid #f9fafb" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#f9fafb")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <td className="px-6 py-3 font-medium" style={{ color: "#374151" }}>{lead.email}</td>
                    <td className="px-6 py-3" style={{ color: "#6b7280" }}>{lead.phone || "—"}</td>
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
                  {expandedId === lead.id && (
                    <tr>
                      <td colSpan={6} className="px-6 py-4" style={{ background: "#f9fafb" }}>
                        <div className="space-y-4">
                          {/* Status update */}
                          <div>
                            <label className="block text-xs font-medium mb-2" style={{ color: "#9ca3af" }}>
                              Update Status
                            </label>
                            <div className="flex gap-2">
                              {statusOptions.map((s) => (
                                <button
                                  key={s}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleStatusUpdate(lead.id, s);
                                  }}
                                  className="rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors border"
                                  style={{
                                    background: lead.status === s ? "#0072b5" : "#ffffff",
                                    color: lead.status === s ? "#ffffff" : "#6b7280",
                                    borderColor: lead.status === s ? "#0072b5" : "#e5e7eb",
                                  }}
                                >
                                  {s}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Notes */}
                          <div>
                            <label className="block text-xs font-medium mb-2" style={{ color: "#9ca3af" }}>
                              Notes
                            </label>
                            <textarea
                              value={editNotes}
                              onChange={(e) => setEditNotes(e.target.value)}
                              onClick={(e) => e.stopPropagation()}
                              rows={3}
                              className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                              style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
                              placeholder="Add notes about this lead..."
                            />
                            <div className="mt-2 flex gap-2">
                              <button
                                onClick={() => handleNotesUpdate(lead.id)}
                                className="rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors hover:opacity-90"
                                style={{ background: "#0072b5" }}
                              >
                                Save Notes
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDelete(lead.id);
                                }}
                                className="rounded-lg px-4 py-2 text-xs font-medium transition-colors hover:opacity-80"
                                style={{ color: "#ef4444" }}
                              >
                                Delete Lead
                              </button>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
