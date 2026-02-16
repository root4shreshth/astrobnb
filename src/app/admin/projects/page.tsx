"use client";

import { useEffect, useState } from "react";
import { getProjects, addProject, updateProject, deleteProject } from "@/lib/store";
import { Project } from "@/lib/types";

interface ProjectForm {
  name: string;
  airbnbUrl: string;
  imageUrl: string;
  location: string;
  city: string;
  lat: string;
  lng: string;
  description: string;
  bedrooms: string;
  featured: boolean;
}

const emptyForm: ProjectForm = {
  name: "",
  airbnbUrl: "",
  imageUrl: "",
  location: "",
  city: "",
  lat: "",
  lng: "",
  description: "",
  bedrooms: "1",
  featured: false,
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProjectForm>(emptyForm);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setProjects(getProjects());
  }, []);

  const refresh = () => setProjects(getProjects());

  const handleEdit = (project: Project) => {
    setEditingId(project.id);
    setForm({
      name: project.name,
      airbnbUrl: project.airbnbUrl,
      imageUrl: project.imageUrl,
      location: project.location,
      city: project.city,
      lat: String(project.lat),
      lng: String(project.lng),
      description: project.description,
      bedrooms: String(project.bedrooms),
      featured: project.featured,
    });
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = () => {
    const projectData = {
      name: form.name,
      airbnbUrl: form.airbnbUrl,
      imageUrl: form.imageUrl,
      location: form.location,
      city: form.city,
      lat: parseFloat(form.lat) || 0,
      lng: parseFloat(form.lng) || 0,
      description: form.description,
      bedrooms: parseInt(form.bedrooms) || 1,
      featured: form.featured,
    };

    if (editingId) {
      updateProject(editingId, projectData);
    } else {
      addProject(projectData);
    }

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    refresh();
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      deleteProject(id);
      refresh();
    }
  };

  const handleToggleFeatured = (id: string, currentValue: boolean) => {
    updateProject(id, { featured: !currentValue });
    refresh();
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#1f2937" }}>
            Projects
          </h1>
          <p className="mt-1 text-sm" style={{ color: "#6b7280" }}>
            Manage your portfolio of properties displayed on the website.
          </p>
        </div>
        <button
          onClick={handleAdd}
          className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:opacity-90"
          style={{ background: "#0072b5" }}
        >
          + Add Project
        </button>
      </div>

      {/* Success Message */}
      {saved && (
        <div
          className="mt-4 rounded-xl px-4 py-3 text-sm font-medium"
          style={{ background: "#f0fdf4", color: "#3a9d5c", border: "1px solid #bbf7d0" }}
        >
          Project saved successfully!
        </div>
      )}

      {/* Add/Edit Form */}
      {showForm && (
        <div
          className="mt-6 rounded-2xl border p-6"
          style={{ background: "#ffffff", borderColor: "#e5e7eb" }}
        >
          <h2 className="text-lg font-semibold mb-4" style={{ color: "#1f2937" }}>
            {editingId ? "Edit Project" : "Add New Project"}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#4b5563" }}>
                Property Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Stargazer's Haven"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
              />
            </div>

            {/* Airbnb URL */}
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#4b5563" }}>
                Airbnb URL *
              </label>
              <input
                type="text"
                value={form.airbnbUrl}
                onChange={(e) => setForm({ ...form, airbnbUrl: e.target.value })}
                placeholder="https://airbnb.ca/h/your-listing"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
              />
            </div>

            {/* Image URL */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#4b5563" }}>
                Image URL *
              </label>
              <input
                type="text"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="https://images.unsplash.com/..."
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
              />
              {form.imageUrl && (
                <div className="mt-2 h-32 w-48 overflow-hidden rounded-xl border" style={{ borderColor: "#e5e7eb" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.imageUrl}
                    alt="Preview"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
              )}
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#4b5563" }}>
                Full Location *
              </label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g. Downtown Toronto, Ontario"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#4b5563" }}>
                City *
              </label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="e.g. Toronto"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
              />
            </div>

            {/* Latitude */}
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#4b5563" }}>
                Latitude
              </label>
              <input
                type="text"
                value={form.lat}
                onChange={(e) => setForm({ ...form, lat: e.target.value })}
                placeholder="e.g. 43.6532"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
              />
            </div>

            {/* Longitude */}
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#4b5563" }}>
                Longitude
              </label>
              <input
                type="text"
                value={form.lng}
                onChange={(e) => setForm({ ...form, lng: e.target.value })}
                placeholder="e.g. -79.3832"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
              />
            </div>

            {/* Bedrooms */}
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#4b5563" }}>
                Bedrooms
              </label>
              <select
                value={form.bedrooms}
                onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
              >
                <option value="0">Studio</option>
                <option value="1">1 Bedroom</option>
                <option value="2">2 Bedrooms</option>
                <option value="3">3 Bedrooms</option>
                <option value="4">4+ Bedrooms</option>
              </select>
            </div>

            {/* Featured Toggle */}
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium" style={{ color: "#4b5563" }}>
                Featured Property
              </label>
              <button
                type="button"
                onClick={() => setForm({ ...form, featured: !form.featured })}
                className="relative h-6 w-11 rounded-full transition-colors"
                style={{
                  background: form.featured ? "#0072b5" : "#d1d5db",
                  cursor: "pointer",
                }}
              >
                <span
                  className="absolute top-0.5 left-0.5 h-5 w-5 rounded-full shadow-sm transition-transform"
                  style={{
                    background: "#ffffff",
                    transform: form.featured ? "translateX(20px)" : "translateX(0)",
                  }}
                />
              </button>
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1.5" style={{ color: "#4b5563" }}>
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                placeholder="Brief description of the property..."
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={{ background: "#ffffff", color: "#1f2937", borderColor: "#e5e7eb" }}
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="mt-6 flex gap-3">
            <button
              onClick={handleSubmit}
              disabled={!form.name || !form.airbnbUrl || !form.imageUrl}
              className="rounded-xl px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: "#0072b5" }}
            >
              {editingId ? "Update Project" : "Add Project"}
            </button>
            <button
              onClick={handleCancel}
              className="rounded-xl px-6 py-2.5 text-sm font-medium transition-colors hover:opacity-80"
              style={{ color: "#6b7280", background: "#f3f4f6" }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Projects Grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className="rounded-2xl border overflow-hidden"
            style={{ background: "#ffffff", borderColor: "#e5e7eb" }}
          >
            {/* Image */}
            <div className="relative h-40 overflow-hidden" style={{ background: "#f3f4f6" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.imageUrl}
                alt={project.name}
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              {project.featured && (
                <span
                  className="absolute top-3 left-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase"
                  style={{ background: "#fef9ee", color: "#d49b2a" }}
                >
                  Featured
                </span>
              )}
            </div>

            {/* Card Content */}
            <div className="p-4">
              <h3 className="font-semibold text-sm" style={{ color: "#1f2937" }}>
                {project.name}
              </h3>
              <div className="flex items-center gap-1.5 mt-1">
                <svg className="h-3.5 w-3.5" style={{ color: "#9ca3af" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0 1 15 0Z" />
                </svg>
                <span className="text-xs" style={{ color: "#6b7280" }}>{project.location}</span>
              </div>
              <div className="mt-1 flex items-center gap-2 text-xs" style={{ color: "#9ca3af" }}>
                <span>{project.bedrooms === 0 ? "Studio" : `${project.bedrooms} Bed${project.bedrooms > 1 ? "s" : ""}`}</span>
                <span>|</span>
                <span>({project.lat.toFixed(2)}, {project.lng.toFixed(2)})</span>
              </div>

              {/* Airbnb link */}
              <a
                href={project.airbnbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs font-medium truncate max-w-full"
                style={{ color: "#0072b5" }}
              >
                {project.airbnbUrl}
              </a>

              {/* Actions */}
              <div className="mt-3 flex items-center gap-2 border-t pt-3" style={{ borderColor: "#f3f4f6" }}>
                <button
                  onClick={() => handleEdit(project)}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors hover:opacity-90"
                  style={{ background: "#eff6ff", color: "#0072b5" }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleToggleFeatured(project.id, project.featured)}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors hover:opacity-90"
                  style={{
                    background: project.featured ? "#fef9ee" : "#f3f4f6",
                    color: project.featured ? "#d49b2a" : "#6b7280",
                  }}
                >
                  {project.featured ? "Unfeature" : "Feature"}
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="ml-auto rounded-lg px-3 py-1.5 text-xs font-medium transition-colors hover:opacity-80"
                  style={{ color: "#ef4444" }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && !showForm && (
        <div
          className="mt-6 rounded-2xl border p-8 text-center"
          style={{ background: "#ffffff", borderColor: "#e5e7eb" }}
        >
          <p className="text-sm" style={{ color: "#9ca3af" }}>
            No projects yet. Click &ldquo;Add Project&rdquo; to add your first property.
          </p>
        </div>
      )}
    </div>
  );
}
