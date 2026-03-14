"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Overline } from "@/components/ui/Overline";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getProjects } from "@/lib/store";
import { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

/* ───────── Airbnb Logo SVG ───────── */
function AirbnbIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M12.001 18.39c-1.065-1.593-1.665-3.049-1.845-4.257-.18-1.126-.03-2.045.435-2.734.405-.6.99-.945 1.665-1.005h.015c.675.06 1.26.405 1.665 1.005.465.69.615 1.608.435 2.734-.18 1.208-.78 2.664-1.845 4.257h-.525zm6.75-3.15c-.3-1.41-1.35-2.595-2.805-3.165l-.075-.03c-.345-.135-.54-.21-.675-.3.03-.285.18-.705.63-1.605.525-1.05.915-1.905.915-2.895 0-1.545-1.095-2.745-2.49-2.745-.96 0-1.755.525-2.25 1.425-.495-.9-1.29-1.425-2.25-1.425-1.395 0-2.49 1.2-2.49 2.745 0 .99.39 1.845.915 2.895.45.9.6 1.32.63 1.605-.135.09-.33.165-.675.3l-.075.03c-1.455.57-2.505 1.755-2.805 3.165-.285 1.335.075 2.76 1.005 3.96.825 1.065 2.01 1.74 3.255 1.86.225.03.45.03.675.03.735 0 1.485-.15 2.19-.45.285-.12.57-.27.84-.45.27.18.555.33.84.45.705.3 1.455.45 2.19.45.225 0 .45 0 .675-.03 1.245-.12 2.43-.795 3.255-1.86.93-1.2 1.29-2.625 1.005-3.96z" />
    </svg>
  );
}

/* ───────── Project Card ───────── */
function ProjectCard({
  project,
  isActive,
  onClick,
}: {
  project: Project;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "group relative cursor-pointer overflow-hidden rounded-3xl border backdrop-blur-2xl transition-all duration-500",
        isActive
          ? "border-accent-400/40 bg-[var(--theme-surface-hover)] shadow-[0_20px_50px_rgba(0,114,181,0.15)]"
          : "border-[var(--theme-border)] bg-[var(--theme-card-bg)] hover:-translate-y-2 hover:bg-[var(--theme-surface-hover)] hover:border-[var(--theme-border-hover)] hover:shadow-[0_20px_50px_var(--theme-shadow)]"
      )}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={project.imageUrl}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-dark-950/20 to-transparent" />

        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-gold-500/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-dark-950">
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Featured
          </div>
        )}

        {/* Bedrooms Badge */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-dark-950/60 px-3 py-1 text-[11px] font-medium text-white/80 backdrop-blur-sm">
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
            />
          </svg>
          {project.bedrooms === 0
            ? "Studio"
            : `${project.bedrooms} Bed${project.bedrooms > 1 ? "s" : ""}`}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-bold text-[var(--theme-heading)] mb-1">{project.name}</h3>
        <div className="flex items-center gap-1.5 text-[var(--theme-text-secondary)] text-xs mb-3">
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0 1 15 0Z"
            />
          </svg>
          {project.location}
        </div>
        <p className="text-sm leading-relaxed text-[var(--theme-text-secondary)] mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Airbnb Link */}
        <a
          href={project.airbnbUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-2 rounded-xl bg-[#FF5A5F]/10 px-4 py-2 text-xs font-semibold text-[#FF5A5F] transition-all hover:bg-[#FF5A5F]/20 hover:gap-3"
        >
          <AirbnbIcon />
          View on Airbnb
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}

/* ───────── Google Maps with JS API ───────── */
function GoogleMapJS({
  projects,
  activeId,
  onSelect,
}: {
  projects: Project[];
  activeId: string | null;
  onSelect: (id: string) => void;
}) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);
  const [loaded, setLoaded] = useState(false);

  // Stable callback ref for onSelect
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.google?.maps) {
      setLoaded(true);
      return;
    }

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || "";
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&v=weekly`;
    script.async = true;
    script.defer = true;
    script.onload = () => setLoaded(true);
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (!loaded || !mapContainerRef.current || mapInstanceRef.current) return;

    const map = new google.maps.Map(mapContainerRef.current, {
      center: { lat: 48.5, lng: -89.0 },
      zoom: 4,
      disableDefaultUI: true,
      zoomControl: true,
      gestureHandling: "cooperative",
      styles: [
        { elementType: "geometry", stylers: [{ color: "#0a0a0f" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#0a0a0f" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#4a4a5a" }] },
        { featureType: "administrative", elementType: "geometry.stroke", stylers: [{ color: "#1b1b26" }] },
        { featureType: "landscape", elementType: "geometry", stylers: [{ color: "#0f0f18" }] },
        { featureType: "poi", stylers: [{ visibility: "off" }] },
        { featureType: "road", elementType: "geometry", stylers: [{ color: "#1b1b26" }] },
        { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#12121a" }] },
        { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#1e1e2d" }] },
        { featureType: "transit", stylers: [{ visibility: "off" }] },
        { featureType: "water", elementType: "geometry", stylers: [{ color: "#070710" }] },
        { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#1a1a2a" }] },
      ],
    });

    mapInstanceRef.current = map;
    const iw = new google.maps.InfoWindow();
    infoWindowRef.current = iw;

    projects.forEach((project) => {
      const marker = new google.maps.Marker({
        position: { lat: project.lat, lng: project.lng },
        map,
        title: project.name,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          fillColor: "#0072b5",
          fillOpacity: 1,
          strokeColor: "#ffffff",
          strokeWeight: 3,
          scale: 10,
        },
      });

      marker.addListener("click", () => {
        iw.setContent(`
          <div style="font-family:system-ui;padding:4px 2px;min-width:160px;">
            <p style="font-weight:700;font-size:13px;color:#1f2937;margin:0 0 4px 0;">${project.name}</p>
            <p style="font-size:11px;color:#6b7280;margin:0 0 6px 0;">${project.location}</p>
            <a href="${project.airbnbUrl}" target="_blank" rel="noopener"
               style="font-size:11px;color:#FF5A5F;font-weight:600;text-decoration:none;">
              View on Airbnb &rarr;
            </a>
          </div>
        `);
        iw.open(map, marker);
        onSelectRef.current(project.id);
      });

      markersRef.current.push(marker);
    });

    // Fit bounds
    if (projects.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      projects.forEach((p) => bounds.extend({ lat: p.lat, lng: p.lng }));
      map.fitBounds(bounds, { top: 60, bottom: 60, left: 60, right: 60 });
    }
  }, [loaded, projects]);

  // Active marker highlight
  useEffect(() => {
    markersRef.current.forEach((marker, i) => {
      const project = projects[i];
      if (!project) return;
      const isActive = activeId === project.id;
      marker.setIcon({
        path: google.maps.SymbolPath.CIRCLE,
        fillColor: isActive ? "#2e94d4" : "#0072b5",
        fillOpacity: 1,
        strokeColor: "#ffffff",
        strokeWeight: isActive ? 4 : 3,
        scale: isActive ? 14 : 10,
      });
    });

    if (activeId && mapInstanceRef.current) {
      const idx = projects.findIndex((p) => p.id === activeId);
      if (idx !== -1) {
        mapInstanceRef.current.panTo({
          lat: projects[idx].lat,
          lng: projects[idx].lng,
        });
      }
    }
  }, [activeId, projects]);

  return (
    <div
      className="relative w-full rounded-3xl border border-[var(--theme-border)] overflow-hidden"
      style={{ aspectRatio: "16/9" }}
    >
      <div ref={mapContainerRef} className="absolute inset-0" />
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-dark-900">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 rounded-full border-2 border-accent-500/30 border-t-accent-500 animate-spin" />
            <span className="text-xs text-white/30">Loading map...</span>
          </div>
        </div>
      )}
      <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 rounded-xl bg-dark-950/80 px-3 py-2 backdrop-blur-md border border-white/[0.06]">
        <div className="h-2.5 w-2.5 rounded-full bg-accent-500" />
        <span className="text-[10px] font-medium text-white/50">
          {projects.length} Properties Managed
        </span>
      </div>
    </div>
  );
}

/* ───────── Leaflet Map (no API key needed, real markers) ───────── */
function LeafletMap({
  projects,
  activeId,
  onSelect,
}: {
  projects: Project[];
  activeId: string | null;
  onSelect: (id: string) => void;
}) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LMap | null>(null);
  const markersRef = useRef<LMarker[]>([]);
  const createIconRef = useRef<((isActive: boolean) => LDivIcon) | null>(null);
  const [leafletLoaded, setLeafletLoaded] = useState(false);

  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  // Load Leaflet CSS + JS dynamically
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.L) {
      setLeafletLoaded(true);
      return;
    }

    // Load CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);

    // Load JS
    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.async = true;
    script.onload = () => setLeafletLoaded(true);
    document.head.appendChild(script);
  }, []);

  // Initialize map
  useEffect(() => {
    if (!leafletLoaded || !mapContainerRef.current || mapRef.current) return;

    const L = window.L;
    if (!L) return;

    const map = L.map(mapContainerRef.current, {
      center: [48.5, -85.0],
      zoom: 4,
      zoomControl: true,
      scrollWheelZoom: false,
      attributionControl: false,
    });

    // Dark tile layer (CartoDB dark matter — free, no key)
    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      {
        maxZoom: 19,
      }
    ).addTo(map);

    // Custom icon
    const createIcon = (isActive: boolean) =>
      L.divIcon({
        className: "",
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -36],
        html: `<div style="
          width:36px;height:36px;
          background:${isActive ? "#2e94d4" : "#0072b5"};
          border:3px solid white;
          border-radius:50%;
          display:flex;align-items:center;justify-content:center;
          box-shadow:0 4px 14px rgba(0,114,181,${isActive ? "0.6" : "0.4"});
          cursor:pointer;
          transform:scale(${isActive ? "1.3" : "1"});
          transition:transform 0.3s,box-shadow 0.3s;
        ">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/>
          </svg>
        </div>`,
      });

    createIconRef.current = createIcon;

    projects.forEach((project) => {
      const marker = L.marker([project.lat, project.lng], {
        icon: createIcon(false),
        title: project.name,
      }).addTo(map);

      marker.bindPopup(
        `<div style="font-family:system-ui;padding:4px 2px;min-width:180px;">
          <p style="font-weight:700;font-size:13px;color:#1f2937;margin:0 0 4px 0;">${project.name}</p>
          <p style="font-size:11px;color:#6b7280;margin:0 0 6px 0;">${project.location}</p>
          <a href="${project.airbnbUrl}" target="_blank" rel="noopener"
             style="font-size:11px;color:#FF5A5F;font-weight:600;text-decoration:none;">
            View on Airbnb &rarr;
          </a>
        </div>`,
        { closeButton: true, className: "leaflet-popup-dark" }
      );

      marker.on("click", () => {
        onSelectRef.current(project.id);
      });

      markersRef.current.push(marker);
    });

    // Fit bounds to show all markers
    if (projects.length > 0) {
      const group = L.featureGroup(markersRef.current);
      map.fitBounds(group.getBounds().pad(0.3));
    }

    mapRef.current = map;
  }, [leafletLoaded, projects]);

  // Update active marker
  useEffect(() => {
    if (!mapRef.current || !leafletLoaded || !createIconRef.current) return;

    markersRef.current.forEach((marker, i) => {
      const project = projects[i];
      if (!project) return;
      const isActive = activeId === project.id;
      marker.setIcon(createIconRef.current!(isActive));

      if (isActive) {
        marker.openPopup();
        mapRef.current?.panTo([project.lat, project.lng], { animate: true });
      }
    });
  }, [activeId, projects, leafletLoaded]);

  return (
    <div
      className="relative w-full rounded-3xl border border-[var(--theme-border)] overflow-hidden"
      style={{ aspectRatio: "16/9" }}
    >
      <div ref={mapContainerRef} className="absolute inset-0 z-0" />

      {!leafletLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-dark-900 z-10">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 rounded-full border-2 border-accent-500/30 border-t-accent-500 animate-spin" />
            <span className="text-xs text-white/30">Loading map...</span>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-[1000] flex items-center gap-2 rounded-xl bg-dark-950/80 px-3 py-2 backdrop-blur-md border border-white/[0.06]">
        <div className="h-2.5 w-2.5 rounded-full bg-accent-500" />
        <span className="text-[10px] font-medium text-white/50">
          {projects.length} Properties Managed
        </span>
      </div>
    </div>
  );
}

/* ───────── Main Section ───────── */
export function OurWorksSection() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState(false);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setProjects(getProjects());
    const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
    setHasApiKey(!!key && key.length > 5);
  }, []);

  const handleSelectProject = useCallback(
    (id: string) => {
      setActiveProjectId((prev) => (prev === id ? null : id));
      if (cardsRef.current && window.innerWidth < 768) {
        const card = cardsRef.current.querySelector(
          `[data-project-id="${id}"]`
        );
        if (card) {
          card.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center",
          });
        }
      }
    },
    []
  );

  if (projects.length === 0) return null;

  return (
    <SectionWrapper id="portfolio" bg="darker">
      <ScrollReveal>
        <div className="text-center max-w-xl mx-auto">
          <Overline>Our Portfolio</Overline>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--theme-heading)] sm:text-3xl">
            Properties We Manage
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[var(--theme-text-secondary)]">
            Explore our curated collection of premium short-term rental
            properties across Canada. Each property is professionally managed to
            maximize your returns.
          </p>
        </div>
      </ScrollReveal>

      {/* Map */}
      <ScrollReveal delay={0.15}>
        <div className="mt-12">
          {hasApiKey ? (
            <GoogleMapJS
              projects={projects}
              activeId={activeProjectId}
              onSelect={handleSelectProject}
            />
          ) : (
            <LeafletMap
              projects={projects}
              activeId={activeProjectId}
              onSelect={handleSelectProject}
            />
          )}
        </div>
      </ScrollReveal>

      {/* Project Cards Grid */}
      <div
        ref={cardsRef}
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project, i) => (
          <ScrollReveal key={project.id} delay={0.1 + i * 0.1}>
            <div data-project-id={project.id}>
              <ProjectCard
                project={project}
                isActive={activeProjectId === project.id}
                onClick={() => handleSelectProject(project.id)}
              />
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Stats Bar */}
      <ScrollReveal delay={0.3}>
        <div className="mt-12 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { label: "Properties Managed", value: "25" },
            { label: "Countries Covered", value: "4" },
            { label: "Happy Owners", value: "20+" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-accent-400">{stat.value}</p>
              <p className="mt-1 text-xs font-medium text-[var(--theme-text-muted)] uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </SectionWrapper>
  );
}
