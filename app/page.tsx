"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Shield, Users, Settings } from 'lucide-react'

export default function HomePage() {
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
          router.push('/dashboard')
        } else {
          setLoading(false)
        }
      } catch (error) {
        setLoading(false)
      }
    }

    checkAuth()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            FADS Portal
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Secure client configuration management for your applications
          </p>
          <Button 
            size="lg" 
            onClick={() => router.push('/login')}
            className="inline-flex items-center gap-2"
          >
            Get Started
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Secure Management</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Safely store and manage client API keys, secrets, and configuration data with enterprise-grade security.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Client Portal</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Provide clients with a dedicated portal to configure their App IDs, secrets, and reporting preferences.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardHeader>
              <Settings className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Easy Configuration</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Streamlined interface for managing Facebook/Meta App settings, GoHighLevel integrations, and reporting schedules.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}