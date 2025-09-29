"use client"

import type React from "react"

import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import dynamic from "next/dynamic"
import { useRef } from "react"

const RadialBarChart = dynamic(async () => (await import("recharts")).RadialBarChart, { ssr: false })
const RadialBar = dynamic(async () => (await import("recharts")).RadialBar, {
  ssr: false,
})
const PolarAngleAxis = dynamic(async () => (await import("recharts")).PolarAngleAxis, { ssr: false })

function SectionContainer({
  id,
  children,
  className,
}: {
  id?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`py-16 md:py-24 ${className || ""}`}>
      <div className="mx-auto w-full max-w-6xl px-4">{children}</div>
    </section>
  )
}

/* Hero with floating QR mock */
function Hero() {
  return (
    <div className="relative isolate overflow-hidden bg-muted">
      <div className="absolute inset-0 -z-10">
        {/* Background farm video/image placeholder */}
        <Image
          src="/images/hero-farm.jpg"
          alt="Herbal farm landscape"
          fill
          className="object-cover opacity-80"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 to-background" />
      </div>

      <SectionContainer>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h1 className="font-heading text-balance text-4xl font-extrabold tracking-tight md:text-6xl">
              HerbSecure: Passport for Herbs
            </h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground md:text-xl">
              From farm to pharmacy, Aadhaar-verified, AI-scored, blockchain-trusted.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#traceability">
                <Button size="lg" className="bg-primary text-primary-foreground">
                  Explore Traceability
                </Button>
              </a>
              <a href="#farmers">
                <Button size="lg" variant="secondary" className="bg-secondary text-secondary-foreground">
                  For Farmers
                </Button>
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <Badge className="bg-accent text-accent-foreground">AYUSH-ready</Badge>
              <Badge variant="outline">DigiLocker Compatible</Badge>
              <Badge variant="outline">LoRa IoT</Badge>
            </div>
          </div>

          {/* Floating QR demo */}
          <div className="relative">
            <motion.div
              className="mx-auto w-[260px] rounded-xl border bg-card p-4 shadow-lg md:ml-auto"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              aria-label="QR Scan Demo"
            >
              <div className="text-sm text-muted-foreground">Scan Demo</div>
              <div className="mt-2 grid grid-cols-12 gap-1 rounded-md bg-white p-3">
                {/* simple QR-like squares */}
                {Array.from({ length: 72 }).map((_, i) => (
                  <div
                    key={i}
                    className={`aspect-square ${
                      i % 3 === 0 || (i + Math.floor(i / 12)) % 5 === 0 ? "bg-foreground" : "bg-muted"
                    }`}
                    aria-hidden
                  />
                ))}
              </div>
              <div className="mt-3 text-sm">
                Herb ID: HS-QR-2083
                <div className="text-xs text-muted-foreground">AI Score: 87 • Verified</div>
              </div>
              <Button className="mt-4 w-full bg-secondary text-secondary-foreground">Simulate Scan</Button>
            </motion.div>
          </div>
        </div>
      </SectionContainer>
    </div>
  )
}

/* Problem & Solution split */
function ProblemSolution() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <SectionContainer>
      <div ref={ref} className="grid gap-8 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-2xl">The Problem</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Item title="Adulteration">Rampant herb adulteration erodes consumer trust and harms health.</Item>
              <Item title="Opaque Supply Chains">No reliable way to verify origin, handling, or quality.</Item>
              <Item title="Poor Connectivity">Rural collection centers struggle with always-on internet.</Item>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="font-heading text-2xl">Our Solution</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <Sol title="Blockchain Records">Tamper-proof traceability</Sol>
              <Sol title="Aadhaar Verification">Trusted farmer identity with GPS tagging</Sol>
              <Sol title="LoRa IoT Sensors">Offline-first data capture with long battery life</Sol>
              <Sol title="AI Quality Scoring">Objective 0–100 quality score</Sol>
              <Sol title="QR Transparency">Instant consumer verification</Sol>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </SectionContainer>
  )
}

function Item({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="font-medium">{title}</div>
      <div className="text-sm text-muted-foreground">{children}</div>
    </div>
  )
}
function Sol({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border p-3">
      <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
        ✓
      </span>
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-sm text-muted-foreground">{children}</div>
      </div>
    </div>
  )
}

/* Traceability Journey with progress */
function TraceabilityJourney() {
  const steps = [
    {
      id: 1,
      title: "Farmer Aadhaar Verification (GPS-tagged)",
      img: "/images/step1-farmer.jpg",
      progress: 20,
    },
    {
      id: 2,
      title: "AI Herb Quality Scoring (0–100)",
      img: "/images/step2-lab.jpg",
      progress: 40,
    },
    {
      id: 3,
      title: "Blockchain Record Creation",
      img: "/images/step3-blockchain.jpg",
      progress: 60,
    },
    {
      id: 4,
      title: "AYUSH & DigiLocker Compliance",
      img: "/images/step4-compliance.jpg",
      progress: 80,
    },
    {
      id: 5,
      title: "Consumer QR Scan & Trust Verification",
      img: "/images/step5-qr.jpg",
      progress: 100,
    },
  ]

  return (
    <SectionContainer id="traceability" className="bg-muted/40">
      <h2 className="font-heading text-balance text-center text-3xl font-bold md:text-4xl">Traceability Journey</h2>
      <p className="mx-auto mt-2 max-w-2xl text-center text-muted-foreground">
        Follow a herb’s journey from farm to pharmacy with real images and verified steps.
      </p>

      <div className="mt-8 space-y-8">
        {steps.map((s, idx) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="grid items-center gap-6 rounded-xl bg-card p-4 shadow-sm md:grid-cols-12 md:gap-8"
          >
            <div className="relative md:col-span-5">
              <Image
                src={s.img || "/placeholder.svg"}
                alt={s.title}
                width={640}
                height={400}
                className="h-auto w-full rounded-lg border object-cover"
              />
            </div>
            <div className="md:col-span-7">
              <div className="text-sm font-medium text-secondary">Step {s.id}</div>
              <h3 className="mt-1 font-heading text-2xl">{s.title}</h3>
              <Progress value={s.progress} className="mt-4" />
              <div className="mt-2 text-sm text-muted-foreground">Progress: {s.progress}%</div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  )
}

/* AI & IoT Showcase */
function AIandIoT() {
  const aiScore = 87
  const data = [{ name: "score", value: aiScore, fill: "var(--color-chart-1)" }]

  return (
    <SectionContainer>
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="overflow-hidden transition-transform hover:scale-[1.01]">
          <CardHeader>
            <CardTitle className="font-heading">AI Herb Analysis</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="relative">
              <Image
                src="/images/lab-test.jpg"
                alt="AI analysis of herb sample"
                width={560}
                height={360}
                className="h-auto w-full rounded-lg border object-cover"
              />
            </div>
            <div className="flex flex-col items-center justify-center">
              <div className="h-48 w-48">
                {/* Radial gauge */}
                <RadialBarChart
                  width={192}
                  height={192}
                  cx="50%"
                  cy="50%"
                  innerRadius="60%"
                  outerRadius="100%"
                  barSize={18}
                  data={data}
                  startAngle={90}
                  endAngle={-270}
                >
                  <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                  <RadialBar dataKey="value" cornerRadius={20} background clockWise />
                </RadialBarChart>
              </div>
              <div className="mt-2 text-center">
                <div className="font-heading text-3xl font-bold">{aiScore}/100</div>
                <div className="text-sm text-muted-foreground">AI Quality Score</div>
                <Badge className="mt-2 bg-accent text-accent-foreground">Government-ready</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden transition-transform hover:scale-[1.01]">
          <CardHeader>
            <CardTitle className="font-heading">LoRa IoT Sensors</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="relative">
              <Image
                src="/images/iot-sensor.jpg"
                alt="LoRa sensor in field"
                width={560}
                height={360}
                className="h-auto w-full rounded-lg border object-cover"
              />
            </div>
            <div className="flex flex-col justify-center gap-2">
              <Feature title="Offline-first">Syncs when connectivity returns</Feature>
              <Feature title="Long Battery Life">Months of operation</Feature>
              <Feature title="Ruggedized">Built for rural environments</Feature>
              <Badge variant="secondary" className="self-start">
                ESP32 / Arduino
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </SectionContainer>
  )
}

function Feature({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-xs text-secondary-foreground">
        ✓
      </span>
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-sm text-muted-foreground">{children}</div>
      </div>
    </div>
  )
}

/* Farmer & Consumer Benefits (interactive demo cards) */
function Benefits() {
  return (
    <SectionContainer id="farmers" className="bg-muted/40">
      <h2 className="font-heading text-balance text-center text-3xl font-bold md:text-4xl">
        Built for Farmers and Consumers
      </h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <HoverRevealCard
          title="Farmer View"
          subtitle="Aadhaar login, photo upload, GPS tagging"
          imageSrc="/images/farmer-upload.jpg"
          items={["Simple Aadhaar login", "One-tap photo upload", "GPS coordinates attached", "Works offline"]}
          cta="Start Onboarding"
        />
        <HoverRevealCard
          title="Consumer View"
          subtitle="Scan QR for journey, AI score, govt stamp"
          imageSrc="/images/consumer-scan.jpg"
          items={["Scan QR instantly", "See full journey", "AI score highlight", "Government verification"]}
          cta="Trace a Herb"
        />
      </div>
    </SectionContainer>
  )
}

function HoverRevealCard({
  title,
  subtitle,
  imageSrc,
  items,
  cta,
}: {
  title: string
  subtitle: string
  imageSrc: string
  items: string[]
  cta: string
}) {
  return (
    <Card className="group overflow-hidden">
      <CardHeader>
        <CardTitle className="font-heading">{title}</CardTitle>
        <div className="text-sm text-muted-foreground">{subtitle}</div>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-[16/9] overflow-hidden rounded-lg border">
          <Image
            src={imageSrc || "/placeholder.svg"}
            alt={subtitle}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
        <ul className="mt-4 grid gap-2">
          {items.map((i, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                ✓
              </span>
              <span className="text-sm">{i}</span>
            </li>
          ))}
        </ul>
        <Button className="mt-4 bg-primary text-primary-foreground">{cta}</Button>
      </CardContent>
    </Card>
  )
}

/* Blockchain Security & Compliance (dark block with animated nodes) */
function SecurityCompliance() {
  return (
    <div className="relative isolate">
      <div
        className="absolute inset-0 -z-10 opacity-90"
        aria-hidden
        style={{
          background:
            "radial-gradient(200px 200px at 10% 20%, rgba(46,125,50,0.15), transparent), radial-gradient(300px 300px at 80% 30%, rgba(26,35,126,0.18), transparent), radial-gradient(250px 250px at 50% 80%, rgba(251,192,45,0.12), transparent), #0b0f1a",
        }}
      />
      <SectionContainer className="dark">
        <h2 className="font-heading text-balance text-center text-3xl font-bold text-white md:text-4xl">
          Security & Compliance
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-white/70">
          Designed for immutability, automation, and verifiable trust.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <InfoCard title="Smart Contracts" desc="Automate compliance with AYUSH and programmatic checks." />
          <InfoCard title="Immutable Records" desc="Every step is sealed; no tampering, ever." />
          <InfoCard title="DigiLocker Integration" desc="Issue verifiable documents consumers can trust." />
        </div>
      </SectionContainer>
    </div>
  )
}
function InfoCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/5 p-6 text-white shadow-md backdrop-blur">
      <div className="font-heading text-xl">{title}</div>
      <div className="mt-2 text-sm text-white/80">{desc}</div>
    </div>
  )
}

/* Impact & Benefits */
function Impact() {
  const items = [
    { t: "Enhanced Consumer Trust" },
    { t: "Reduced Adulteration" },
    { t: "Economic Growth (Farmer Incomes)" },
    { t: "Export Credibility" },
  ]
  return (
    <SectionContainer className="bg-muted/40">
      <h2 className="font-heading text-balance text-center text-3xl font-bold md:text-4xl">Impact & Benefits</h2>
      <div className="mx-auto mt-6 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
        {items.map((i, idx) => (
          <div key={idx} className="flex items-start gap-3 rounded-xl border bg-card p-4">
            <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
              ✓
            </span>
            <div className="text-pretty">{i.t}</div>
          </div>
        ))}
      </div>
    </SectionContainer>
  )
}

/* CTA */
function FinalCTA() {
  return (
    <SectionContainer>
      <div className="mx-auto max-w-3xl rounded-2xl border bg-card p-8 text-center shadow-sm">
        <h3 className="font-heading text-balance text-3xl font-bold md:text-4xl">
          Join the Future of Transparent Ayurveda
        </h3>
        <p className="mt-2 text-muted-foreground">
          Whether you are a farmer, regulator, or consumer—HerbSecure brings trust to every step.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="bg-primary text-primary-foreground">
            Get Started
          </Button>
          <Button size="lg" variant="secondary" className="bg-secondary text-secondary-foreground">
            Trace a Herb
          </Button>
        </div>
        <div className="mt-6 text-xs text-muted-foreground">
          Built by Tech Hunters • Contact: patilyogeshgpuda@gmail.com
        </div>
      </div>
    </SectionContainer>
  )
}

export default function Page() {
  return (
    <main>
      <Hero />
      <ProblemSolution />
      <TraceabilityJourney />
      <AIandIoT />
      <Benefits />
      <SecurityCompliance />
      <Impact />
      <FinalCTA />
    </main>
  )
}
