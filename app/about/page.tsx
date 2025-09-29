import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="relative overflow-hidden rounded-xl border">
        <Image
          src="/images/hero-farm.jpg"
          alt="HerbSecure mission across farms"
          width={1400}
          height={560}
          className="h-auto w-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <h1 className="font-heading text-3xl font-bold text-white drop-shadow md:text-4xl">About HerbSecure</h1>
          <p className="mt-1 text-white/80">Transparency for Ayurveda’s global supply chain</p>
        </div>
      </div>

      <section className="mt-8 grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Mission</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Verifiable end-to-end journeys—from Aadhaar-verified sourcing to AI scoring and compliance—so consumers
            trust what they buy.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Values</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2 text-sm text-muted-foreground">
            <div className="rounded-md border p-3">Integrity by design</div>
            <div className="rounded-md border p-3">Farmer-first enablement</div>
            <div className="rounded-md border p-3">Open transparency</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Impact</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Better incomes for farmers, safer products for consumers, and credible exports for the industry.
          </CardContent>
        </Card>
      </section>

      {/* <section className="mt-8">
        <h2 className="font-heading text-2xl font-semibold">Team</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          <Card className="overflow-hidden">
            <Image
              src="/images/team-1.jpg"
              alt="Team member 1"
              width={640}
              height={480}
              className="h-48 w-full object-cover"
            />
            <CardContent className="p-4">
              <div className="font-medium">A. Sharma</div>
              <div className="text-xs text-muted-foreground">Product & Strategy</div>
            </CardContent>
          </Card>
          <Card className="overflow-hidden">
            <Image
              src="/images/team-2.jpg"
              alt="Team member 2"
              width={640}
              height={480}
              className="h-48 w-full object-cover"
            />
            <CardContent className="p-4">
              <div className="font-medium">R. Iyer</div>
              <div className="text-xs text-muted-foreground">AI & Data</div>
            </CardContent>
          </Card>
          <Card className="overflow-hidden">
            <Image
              src="/images/team-3.jpg"
              alt="Team member 3"
              width={640}
              height={480}
              className="h-48 w-full object-cover"
            />
            <CardContent className="p-4">
              <div className="font-medium">S. Khan</div>
              <div className="text-xs text-muted-foreground">Hardware & IoT</div>
            </CardContent>
          </Card>
        </div>
      </section> */}
    </main>
  )
}
