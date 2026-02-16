export interface Lead {
  id: string;
  bedrooms: number;
  location: string;
  email: string;
  phone?: string;
  status: "new" | "contacted" | "qualified" | "closed";
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContentBlock {
  id: string;
  content: string;
  section: string;
  type: "text" | "rich_text" | "image_url";
  updatedAt: string;
}

export interface SectionSetting {
  sectionId: string;
  visible: boolean;
  displayOrder: number;
  updatedAt: string;
}

export interface ComparisonItem {
  longTerm: string;
  shortTerm: string;
  advantage: "short" | "long" | "neutral";
}

export interface ProcessStep {
  number: number;
  icon: string;
  title: string;
  description: string;
}

export interface TrustItem {
  icon: string;
  title: string;
  description: string;
}

export interface LocationOption {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  name: string;
  airbnbUrl: string;
  imageUrl: string;
  location: string;
  city: string;
  lat: number;
  lng: number;
  description: string;
  bedrooms: number;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}
