"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function SiteNavbar() {
  const pathname = usePathname()
  const links = [
    { href: "/", label: "Home" },
    { href: "/trace", label: "Trace" },
    { href: "/farmers", label: "Farmers" },
    { href: "/technology", label: "Technology" },
    { href: "/about", label: "About" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/placeholder-logo.svg"
            alt="HerbSecure logo"
            width={28}
            height={28}
            className="h-7 w-7"
            priority
          />
          <span className="font-heading text-lg font-semibold tracking-tight">HerbSecure</span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm transition-colors hover:text-foreground/80",
                pathname === l.href ? "text-foreground font-medium" : "text-muted-foreground",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/trace">
            <Button size="sm" className="bg-primary text-primary-foreground">
              Trace a Herb
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
