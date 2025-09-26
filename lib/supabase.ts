import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://tnfuynoudyugjifnykul.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRuZnV5bm91ZHl1Z2ppZm55a3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg5MTk5OTEsImV4cCI6MjA3NDQ5NTk5MX0.Bh4zyeuJystZ8O5bGUIIyPvqJ1Hp6QW_quVft-EmXjQ'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type ClientAccount = {
  id: string
  user_id: string
  app_name: string
  app_id: string
  app_secret: string
  fb_account_id: string
  ghl_api_key: string
  report_email: string
  report_time: string
  created_at: string
  updated_at: string
}