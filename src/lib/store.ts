import { Lead, ContentBlock, SectionSetting, Project } from "./types";

// Local storage-based data store (replaces Supabase for now)

const LEADS_KEY = "astrobnb_leads";
const CONTENT_KEY = "astrobnb_content";
const SETTINGS_KEY = "astrobnb_settings";
const ADMIN_KEY = "astrobnb_admin_auth";
const PROJECTS_KEY = "astrobnb_projects";

// Default content blocks
const defaultContent: ContentBlock[] = [
  {
    id: "hero_headline",
    content: "We Manage Your Short-Term Rentals. You Keep the Profits.",
    section: "hero",
    type: "text",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "hero_subheadline",
    content:
      "Full-service management with an 80/20 split. Earn passive income without lifting a finger.",
    section: "hero",
    type: "text",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "hero_cta",
    content: "Calculate Your Revenue",
    section: "hero",
    type: "text",
    updatedAt: new Date().toISOString(),
  },
];

const defaultSettings: SectionSetting[] = [
  { sectionId: "hero", visible: true, displayOrder: 0, updatedAt: new Date().toISOString() },
  { sectionId: "services", visible: true, displayOrder: 1, updatedAt: new Date().toISOString() },
  { sectionId: "comparison", visible: true, displayOrder: 2, updatedAt: new Date().toISOString() },
  { sectionId: "process", visible: true, displayOrder: 3, updatedAt: new Date().toISOString() },
  { sectionId: "trust", visible: true, displayOrder: 4, updatedAt: new Date().toISOString() },
  { sectionId: "reviews", visible: true, displayOrder: 5, updatedAt: new Date().toISOString() },
  { sectionId: "portfolio", visible: true, displayOrder: 6, updatedAt: new Date().toISOString() },
  { sectionId: "calculator", visible: true, displayOrder: 7, updatedAt: new Date().toISOString() },
  { sectionId: "cta", visible: true, displayOrder: 8, updatedAt: new Date().toISOString() },
];

// Default sample projects
const defaultProjects: Project[] = [
  {
    id: "proj_1",
    name: "Lakeside Retreat",
    airbnbUrl: "https://airbnb.ca/h/lakesideretreat",
    imageUrl: "/images/properties/cottage-lake-view.jpg",
    location: "Kingston, Ontario",
    city: "Kingston",
    lat: 44.2312,
    lng: -76.486,
    description: "Stunning lakeside property with floor-to-ceiling windows, fireplace, and breathtaking water views. A premium getaway for families.",
    bedrooms: 3,
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "proj_2",
    name: "Heritage Stone Suite",
    airbnbUrl: "https://airbnb.ca/h/heritagestonesuite",
    imageUrl: "/images/properties/kingston-heritage-bedroom.jpg",
    location: "Downtown Kingston, Ontario",
    city: "Kingston",
    lat: 44.2306,
    lng: -76.4816,
    description: "Charming heritage suite with exposed limestone walls, wood beams, and views of Kingston City Hall. Steps from downtown.",
    bedrooms: 1,
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "proj_3",
    name: "Cozy Country Cottage",
    airbnbUrl: "https://airbnb.ca/h/cozycountrycottage",
    imageUrl: "/images/properties/cottage-exterior-back.jpg",
    location: "Kingston, Ontario",
    city: "Kingston",
    lat: 44.2635,
    lng: -76.5451,
    description: "Rustic country cottage with hot tub, spacious deck, and snow-dusted charm. Perfect for a relaxing escape year-round.",
    bedrooms: 3,
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "proj_4",
    name: "Vaulted Chalet",
    airbnbUrl: "https://airbnb.ca/h/vaultedchalet",
    imageUrl: "/images/properties/cottage-vaulted-ceiling.jpg",
    location: "Kingston, Ontario",
    city: "Kingston",
    lat: 44.2450,
    lng: -76.5100,
    description: "Elegant chalet with vaulted ceilings, antler chandelier, and panoramic windows overlooking nature. A true retreat.",
    bedrooms: 4,
    featured: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "proj_5",
    name: "Modern Entertainment Lodge",
    airbnbUrl: "https://airbnb.ca/h/entertainmentlodge",
    imageUrl: "/images/properties/cottage-living-room.jpg",
    location: "Kingston, Ontario",
    city: "Kingston",
    lat: 44.2520,
    lng: -76.5280,
    description: "Spacious lodge with wood-paneled ceilings, entertainment setup, fireplace, and French doors opening to the garden.",
    bedrooms: 3,
    featured: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Leads
export function getLeads(): Lead[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(LEADS_KEY);
  return data ? JSON.parse(data) : [];
}

export function addLead(lead: Omit<Lead, "id" | "createdAt" | "updatedAt">): Lead {
  const newLead: Lead = {
    ...lead,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  const leads = getLeads();
  leads.unshift(newLead);
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  return newLead;
}

export function updateLead(id: string, updates: Partial<Lead>): Lead | null {
  const leads = getLeads();
  const index = leads.findIndex((l) => l.id === id);
  if (index === -1) return null;
  leads[index] = { ...leads[index], ...updates, updatedAt: new Date().toISOString() };
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  return leads[index];
}

export function deleteLead(id: string): boolean {
  const leads = getLeads();
  const filtered = leads.filter((l) => l.id !== id);
  if (filtered.length === leads.length) return false;
  localStorage.setItem(LEADS_KEY, JSON.stringify(filtered));
  return true;
}

// Content blocks
export function getContentBlocks(): ContentBlock[] {
  if (typeof window === "undefined") return defaultContent;
  const data = localStorage.getItem(CONTENT_KEY);
  if (!data) {
    localStorage.setItem(CONTENT_KEY, JSON.stringify(defaultContent));
    return defaultContent;
  }
  return JSON.parse(data);
}

export function updateContentBlock(id: string, content: string): ContentBlock | null {
  const blocks = getContentBlocks();
  const index = blocks.findIndex((b) => b.id === id);
  if (index === -1) return null;
  blocks[index] = { ...blocks[index], content, updatedAt: new Date().toISOString() };
  localStorage.setItem(CONTENT_KEY, JSON.stringify(blocks));
  return blocks[index];
}

// Section settings
export function getSectionSettings(): SectionSetting[] {
  if (typeof window === "undefined") return defaultSettings;
  const data = localStorage.getItem(SETTINGS_KEY);
  if (!data) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(defaultSettings));
    return defaultSettings;
  }
  return JSON.parse(data);
}

export function toggleSectionVisibility(sectionId: string): SectionSetting | null {
  const settings = getSectionSettings();
  const index = settings.findIndex((s) => s.sectionId === sectionId);
  if (index === -1) return null;
  settings[index] = {
    ...settings[index],
    visible: !settings[index].visible,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  return settings[index];
}

// Projects
export function getProjects(): Project[] {
  if (typeof window === "undefined") return defaultProjects;
  const data = localStorage.getItem(PROJECTS_KEY);
  if (!data) {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(defaultProjects));
    return defaultProjects;
  }
  return JSON.parse(data);
}

export function addProject(project: Omit<Project, "id" | "createdAt" | "updatedAt">): Project {
  const newProject: Project = {
    ...project,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  const projects = getProjects();
  projects.unshift(newProject);
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  return newProject;
}

export function updateProject(id: string, updates: Partial<Project>): Project | null {
  const projects = getProjects();
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return null;
  projects[index] = { ...projects[index], ...updates, updatedAt: new Date().toISOString() };
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  return projects[index];
}

export function deleteProject(id: string): boolean {
  const projects = getProjects();
  const filtered = projects.filter((p) => p.id !== id);
  if (filtered.length === projects.length) return false;
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(filtered));
  return true;
}

// Admin auth (simple password-based for local development)
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "astrobnb2026";

export function adminLogin(password: string): boolean {
  if (password === ADMIN_PASSWORD) {
    localStorage.setItem(ADMIN_KEY, "authenticated");
    return true;
  }
  return false;
}

export function isAdminAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(ADMIN_KEY) === "authenticated";
}

export function adminLogout(): void {
  localStorage.removeItem(ADMIN_KEY);
}
