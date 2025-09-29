"use client"

import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

function TechCard({
  title,
  desc,
  imgSrc,
  badge,
}: {
  title: string
  desc: string
  imgSrc: string
  badge?: string
}) {
  return (
    <Card className="overflow-hidden transition-transform hover:scale-[1.01]">
      <CardHeader>
        <CardTitle className="font-heading">{title}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        <div className="relative">
          <Image
            src={imgSrc || "/placeholder.svg"}
            alt={title}
            width={720}
            height={420}
            className="h-auto w-full rounded-lg border object-cover"
          />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{desc}</p>
          {badge ? <Badge className="mt-4">{badge}</Badge> : null}
        </div>
      </CardContent>
    </Card>
  )
}

export default function TechnologyPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <h1 className="font-heading text-3xl font-bold md:text-4xl">Technology</h1>
      <p className="mt-2 text-muted-foreground">
        Secure-by-design stack: AI scoring, LoRa IoT for offline capture, and blockchain immutability.
      </p>

      <div className="mt-6 grid gap-6">
        <TechCard
          title="AI Herb Quality Scoring"
          desc="Computer vision and ML models analyze herb images and metadata to assign an objective 0–100 score."
          imgSrc="/images/ai-lab.jpg"
          badge="AYUSH-aligned"
        />
        <TechCard
          title="LoRa IoT Sensors"
          desc="ESP32 / Arduino-based LoRa nodes capture field conditions and sync later – ideal for low-connectivity rural zones."
          imgSrc="/images/lora-field.jpg"
          badge="Offline-first"
        />
        <TechCard
          title="Blockchain Immutability"
          desc="Every event is anchored to a tamper-proof ledger, ensuring end-to-end transparency and verifiability."
          imgSrc="/images/blockchain-network.jpg"
          badge="Public verifiability"
        />
      </div>
    </main>
  )
}
