"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import dynamic from "next/dynamic"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import "leaflet/dist/leaflet.css"

const RadialBarChart = dynamic(async () => (await import("recharts")).RadialBarChart, { ssr: false })
const RadialBar = dynamic(async () => (await import("recharts")).RadialBar, { ssr: false })
const PolarAngleAxis = dynamic(async () => (await import("recharts")).PolarAngleAxis, { ssr: false })
const MapContainer = dynamic(() => import("react-leaflet").then((m) => m.MapContainer), { ssr: false })
const TileLayer = dynamic(() => import("react-leaflet").then((m) => m.TileLayer), { ssr: false })
const Marker = dynamic(() => import("react-leaflet").then((m) => m.Marker), { ssr: false })
const Popup = dynamic(() => import("react-leaflet").then((m) => m.Popup), { ssr: false })


export default function TracePage() {
  const [query, setQuery] = useState("HS-QR-2083")
  const [show, setShow] = useState(true)
  const [activeTab, setActiveTab] = useState("journey")
  const aiScore = 87

  const steps = [
    "Aadhaar-verified farmer (GPS: 18.52, 73.85)",
    "Collected and tagged at village center",
    "AI Quality Score assigned",
    "Blockchain record created",
    "AYUSH compliance available",
    "Consumer QR scan verified",
  ]

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <h1 className="font-heading text-3xl font-bold md:text-4xl">Trace a Herb</h1>
      <p className="mt-2 text-muted-foreground">
        Enter a HerbSecure ID or scan a QR to view the complete farm-to-pharmacy journey.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-12">
        <Card className="md:col-span-4">
          <CardHeader>
            <CardTitle className="font-heading">Search</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="herbId">Herb ID</Label>
              <Input id="herbId" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="HS-XXXX" />
            </div>
            <Button className="w-full bg-primary text-primary-foreground" onClick={() => setShow(true)}>
              View Journey
            </Button>
            <div className="text-xs text-muted-foreground">Tip: Try HS-QR-2083</div>
          </CardContent>
        </Card>

        <div className="md:col-span-8">
          {show ? (
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">
                  Journey for {query} <Badge className="ml-2 bg-accent text-accent-foreground">Verified</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-12">
                <div className="relative md:col-span-6">
                  <Image
                    src="https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Herbal farm with lush green fields"
                    width={800}
                    height={520}
                    className="h-auto w-full rounded-lg border object-cover"
                    priority
                  />
                </div>
                <div className="md:col-span-6">
                  <div className="flex items-center gap-6">
                    <div className="h-40 w-40">
                      <RadialBarChart
                        width={160}
                        height={160}
                        cx="50%"
                        cy="50%"
                        innerRadius="60%"
                        outerRadius="100%"
                        barSize={16}
                        data={[{ name: "score", value: aiScore, fill: "var(--color-chart-1)" }]}
                        startAngle={90}
                        endAngle={-270}
                      >
                        <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                        <RadialBar dataKey="value" cornerRadius={20} background clockWise />
                      </RadialBarChart>
                    </div>
                    <div>
                      <div className="font-heading text-3xl font-bold">{aiScore}/100</div>
                      <div className="text-sm text-muted-foreground">AI Quality Score</div>
                      <Badge variant="secondary" className="mt-2">
                        AYUSH-ready
                      </Badge>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {steps.map((s, i) => (
                      <li key={i} className="rounded-md border p-3">
                        <div className="text-sm font-medium">Step {i + 1}</div>
                        <div className="text-sm text-muted-foreground">{s}</div>
                        <Progress value={(100 / steps.length) * (i + 1)} className="mt-2" />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-12">
                  <div className="rounded-lg border p-4">
                    <div className="text-sm font-medium">Blockchain Proof</div>
                    <div className="text-sm text-muted-foreground">
                      Tx Hash: 0x7d12...b9e4 • Block: 194,203 • Finalized ✓
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="rounded-lg border p-6 text-center text-muted-foreground">No results.</div>
          )}
        </div>
      </div>

      <div className="tabs">
        <button onClick={() => setActiveTab("journey")} className={activeTab === "journey" ? "active" : ""}>
          Journey
        </button>
        <button onClick={() => setActiveTab("map")} className={activeTab === "map" ? "active" : ""}>
          Map
        </button>
      </div>

      {activeTab === "journey" && (
        <div>
          {/* Existing journey content */}
        </div>
      )}

      {activeTab === "map" && (
        <div className="mt-6">
          <h2 className="font-heading text-2xl font-semibold">Herb Location Map</h2>
          <MapContainer center={[18.52, 73.85]} zoom={13} style={{ height: "400px", width: "100%" }}>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
            />
            <Marker position={[18.52, 73.85]}>
              <Popup>
                Herb Location: <strong>Farm</strong>
              </Popup>
            </Marker>
          </MapContainer>
        </div>
      )}
    </main>
  )
}
