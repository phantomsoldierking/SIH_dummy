export function HomeVisualSections() {
  return (
    <section className="mx-auto mt-16 max-w-6xl space-y-16 px-4">
      {/* Problem / Solution with image */}
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="rounded-lg border border-border p-6">
          <h2 className="text-pretty text-2xl font-semibold">The Problem</h2>
          <p className="mt-3 text-muted-foreground">
            Fragmented supply chains make it hard to certify herb authenticity and quality.
          </p>
          <h3 className="mt-6 text-xl font-semibold text-primary">Our Solution</h3>
          <p className="mt-2 text-muted-foreground">
            End-to-end traceability with AI quality insights and IoT telemetry.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border">
          <img src="/images/hero-farm.jpg" alt="Lush herbal farm landscape" className="h-full w-full object-cover" />
        </div>
      </div>

      {/* AI + IoT with images */}
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border">
          <img
            src="/images/iot-sensor.jpg"
            alt="IoT sensor measuring field conditions"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="rounded-lg border border-border p-6">
          <h2 className="text-pretty text-2xl font-semibold">AI meets IoT</h2>
          <p className="mt-3 text-muted-foreground">
            Sensor telemetry feeds our AI model to score ingredient quality and detect anomalies.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-md border border-border p-3">
              <div className="text-sm font-medium">Moisture</div>
              <div className="text-sm text-muted-foreground">Optimal</div>
            </div>
            <div className="rounded-md border border-border p-3">
              <div className="text-sm font-medium">Temp</div>
              <div className="text-sm text-muted-foreground">Stable</div>
            </div>
            <div className="rounded-md border border-border p-3">
              <div className="text-sm font-medium">AI Score</div>
              <div className="text-sm text-muted-foreground">92/100</div>
            </div>
            <div className="rounded-md border border-border p-3">
              <div className="text-sm font-medium">Alerts</div>
              <div className="text-sm text-muted-foreground">0 active</div>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits with images */}
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { title: "Trace from source", img: "/images/processing-lab.jpg", alt: "Processing lab test" },
          { title: "Quality certified", img: "/images/ai-dashboard.jpg", alt: "AI quality dashboard" },
          { title: "Faster audits", img: "/images/retail-shelf.jpg", alt: "Retail shelf with herbal products" },
        ].map((b) => (
          <div key={b.title} className="overflow-hidden rounded-lg border border-border">
            <div className="relative aspect-[4/3]">
              <img src={b.img || "/placeholder.svg"} alt={b.alt} className="h-full w-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="text-base font-semibold">{b.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Verified checkpoints and tamper-evident logs ensure end-to-end trust.
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
