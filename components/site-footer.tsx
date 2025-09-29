import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t">
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="font-heading text-lg font-semibold">HerbSecure</div>
            <p className="mt-2 text-sm text-muted-foreground">
              Blockchain Passport for Herbs — Aadhaar-verified, AI-scored, LoRa IoT-enabled.
            </p>
          </div>
          <div>
            <div className="font-medium">Pages</div>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/trace" className="text-muted-foreground hover:underline">
                  Trace
                </Link>
              </li>
              <li>
                <Link href="/farmers" className="text-muted-foreground hover:underline">
                  Farmers
                </Link>
              </li>
              <li>
                <Link href="/technology" className="text-muted-foreground hover:underline">
                  Technology
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:underline">
                  About
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-medium">Contact</div>
            <p className="mt-2 text-sm text-muted-foreground">
              patilyogeshgpuda@gmail.com
              <br />
              Built by Tech Hunters
            </p>
          </div>
        </div>
        <div className="mt-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()} HerbSecure. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
