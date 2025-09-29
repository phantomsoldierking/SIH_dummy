"use client"

import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function FarmersPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <h1 className="font-heading text-3xl font-bold md:text-4xl">Farmer Onboarding</h1>
      <p className="mt-2 text-muted-foreground">
        Simple Aadhaar login, photo upload, and GPS tagging. Works in low-connectivity areas.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Aadhaar Login (Mock)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="aadhaar">Aadhaar Number</Label>
              <Input id="aadhaar" placeholder="1234-5678-9012" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="otp">OTP</Label>
              <Input id="otp" placeholder="Enter OTP" />
            </div>
            <Button className="w-full bg-primary text-primary-foreground">Login</Button>
            <div className="text-xs text-muted-foreground">This is a UI mock. No data is sent anywhere.</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Upload & Tag</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg border">
              <Image src="/farm-herb-photo-capture-gps.jpg" alt="Upload herb photo" fill className="object-cover" />
            </div>
            <div className="mt-4 grid gap-2">
              <Button className="bg-secondary text-secondary-foreground">Upload Photo</Button>
              <div className="text-sm text-muted-foreground">
                GPS: 18.52, 73.85 <Badge className="ml-2">Auto-tagged</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
