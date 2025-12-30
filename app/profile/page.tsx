"use client"

import { useAuth } from "@/hooks/use-auth"
import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Zap, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

function ProfileContent() {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    fullName: "",
    email: user?.email || "",
  })
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    // In production, this would call an API endpoint
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold text-primary">PathForge</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link href="/dashboard" className="flex items-center gap-2 mb-8 text-primary hover:text-primary/80">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <h2 className="text-4xl font-bold mb-8">Profile Settings</h2>

        <Card className="p-8 max-w-2xl">
          <div className="space-y-6">
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" value={formData.email} disabled className="mt-2" />
            </div>

            <div>
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="mt-2"
              />
            </div>

            {saved && (
              <div className="bg-green-50 text-green-700 px-4 py-3 rounded-lg">Profile updated successfully!</div>
            )}

            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 w-full">
              Save Changes
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default function ProfilePage() {
  return (
    <AuthGuard>
      <ProfileContent />
    </AuthGuard>
  )
}
