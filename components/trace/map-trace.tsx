"use client"

import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

const stops = [
  {
    id: "farm",
    name: "Green Valley Farm",
    position: [19.076, 72.8777] as [number, number],
    icon: "/icons/marker-farm.png",
    summary: "Harvested Tulsi leaves. Moisture optimal.",
    details: ["Moisture: 12.2%", "Temp: 22.4°C", "GPS lock: OK", "Timestamp: 2025-05-04 08:30"],
  },
  {
    id: "processor",
    name: "Herbal Processing Unit",
    position: [18.5204, 73.8567] as [number, number],
    icon: "/icons/marker-processor.png",
    summary: "Low-temp drying and sorting complete.",
    details: ["Batch: HS-ALPHA-092", "Drying time: 6h", "Contaminants: None detected"],
  },
  {
    id: "lab",
    name: "Quality Lab",
    position: [17.385, 78.4867] as [number, number],
    icon: "/icons/marker-lab.png",
    summary: "Chromatography confirms purity.",
    details: ["AI Score: 92/100", "Microbial: Pass", "Certificate ID: QL-5582"],
  },
  {
    id: "warehouse",
    name: "Regional Warehouse",
    position: [13.0827, 80.2707] as [number, number],
    icon: "/icons/marker-warehouse.png",
    summary: "Sealed and palletized for transport.",
    details: ["Seal: intact", "Temp logs: stable", "ETA to retail: 2 days"],
  },
  {
    id: "retail",
    name: "HealthMart Retail",
    position: [12.9716, 77.5946] as [number, number],
    icon: "/icons/marker-retail.png",
    summary: "On shelf with traceable QR.",
    details: ["Shelf ID: A3-14", "QR: HS-ALPHA-092", "Lot: 2025-05-10"],
  },
]

function icon(url: string) {
  return L.icon({
    iconUrl: url,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -28],
    className: "drop-shadow",
  })
}

export function MapTrace() {
  const positions = stops.map((s) => s.position)
  const center = [18.1, 76.0] as [number, number]

  return (
    <div className="h-[540px] w-full">
      <MapContainer center={center} zoom={5} className="h-full w-full">
        <TileLayer attribution="&copy; OpenStreetMap" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Polyline positions={positions} pathOptions={{ color: "#16a34a", weight: 4, opacity: 0.8 }} />
        {stops.map((s) => (
          <Marker key={s.id} position={s.position} icon={icon(s.icon)}>
            <Popup>
              <div className="min-w-56">
                <div className="font-medium">{s.name}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.summary}</div>
                <ul className="mt-2 list-inside list-disc text-xs text-muted-foreground">
                  {s.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <button
                  className="mt-3 inline-flex rounded-md border border-border px-3 py-1.5 text-xs hover:bg-accent hover:text-accent-foreground"
                  onClick={() => alert(`[Mock] Opening details for ${s.name}`)}
                >
                  Open details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
