"use client"

import { useState, useEffect } from 'react'
import { supabase, type ClientAccount } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Loader as Loader2, Save, Plus } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const timeOptions = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', 
  '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
]

export function ClientForm() {
  const [formData, setFormData] = useState({
    app_name: '',
    app_id: '',
    app_secret: '',
    fb_account_id: '',
    ghl_api_key: '',
    report_email: '',
    report_time: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [accounts, setAccounts] = useState<ClientAccount[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    fetchClientAccounts()
  }, [])

  const fetchClientAccounts = async () => {
    try {
      const { data, error } = await supabase
        .from('client_accounts')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setAccounts(data || [])
    } catch (err) {
      console.error('Error fetching client accounts:', err)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')

      if (editingId) {
        const { error } = await supabase
          .from('client_accounts')
          .update(formData)
          .eq('id', editingId)

        if (error) throw error
        setSuccess('Client account updated successfully!')
        setEditingId(null)
      } else {
        const { error } = await supabase
          .from('client_accounts')
          .insert([{ ...formData, user_id: user.id }])

        if (error) throw error
        setSuccess('Client account created successfully!')
      }

      setFormData({
        app_name: '',
        app_id: '',
        app_secret: '',
        fb_account_id: '',
        ghl_api_key: '',
        report_email: '',
        report_time: '',
      })
      
      fetchClientAccounts()
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (account: ClientAccount) => {
    setFormData({
      app_name: account.app_name,
      app_id: account.app_id,
      app_secret: account.app_secret,
      fb_account_id: account.fb_account_id,
      ghl_api_key: account.ghl_api_key,
      report_email: account.report_email,
      report_time: account.report_time,
    })
    setEditingId(account.id)
    setSuccess('')
    setError('')
  }

  const handleCancel = () => {
    setFormData({
      app_name: '',
      app_id: '',
      app_secret: '',
      fb_account_id: '',
      ghl_api_key: '',
      report_email: '',
      report_time: '',
    })
    setEditingId(null)
    setSuccess('')
    setError('')
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            {editingId ? 'Edit Client Account' : 'Add New Client Account'}
          </CardTitle>
          <CardDescription>
            {editingId 
              ? 'Update the client account information below'
              : 'Enter the client account details to configure their portal access'
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            
            {success && (
              <Alert className="border-green-200 bg-green-50">
                <AlertDescription className="text-green-800">{success}</AlertDescription>
              </Alert>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="app_name">App Name</Label>
                <Input
                  id="app_name"
                  placeholder="Enter application name"
                  value={formData.app_name}
                  onChange={(e) => handleInputChange('app_name', e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="app_id">App ID</Label>
                <Input
                  id="app_id"
                  placeholder="Enter Facebook/Meta App ID"
                  value={formData.app_id}
                  onChange={(e) => handleInputChange('app_id', e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="app_secret">App Secret</Label>
                <Input
                  id="app_secret"
                  type="password"
                  placeholder="Enter App Secret"
                  value={formData.app_secret}
                  onChange={(e) => handleInputChange('app_secret', e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fb_account_id">Facebook Account ID</Label>
                <Input
                  id="fb_account_id"
                  placeholder="Enter Facebook Account ID"
                  value={formData.fb_account_id}
                  onChange={(e) => handleInputChange('fb_account_id', e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ghl_api_key">GoHighLevel API Key</Label>
                <Input
                  id="ghl_api_key"
                  type="password"
                  placeholder="Enter GHL API Key"
                  value={formData.ghl_api_key}
                  onChange={(e) => handleInputChange('ghl_api_key', e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="report_email">Report Email</Label>
                <Input
                  id="report_email"
                  type="email"
                  placeholder="Enter report email address"
                  value={formData.report_email}
                  onChange={(e) => handleInputChange('report_email', e.target.value)}
                  required
                  disabled={loading}
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="report_time">Report Time</Label>
                <Select
                  value={formData.report_time}
                  onValueChange={(value) => handleInputChange('report_time', value)}
                  disabled={loading}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select preferred report time" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeOptions.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="submit" disabled={loading} className="flex-1">
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Save className="mr-2 h-4 w-4" />
                )}
                {loading ? 'Saving...' : editingId ? 'Update Account' : 'Save Account'}
              </Button>
              
              {editingId && (
                <Button type="button" variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {accounts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Existing Client Accounts</CardTitle>
            <CardDescription>
              Manage your configured client accounts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {accounts.map((account) => (
                <div
                  key={account.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div>
                    <h4 className="font-medium">{account.app_name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {account.report_email} • {account.report_time}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(account)}
                  >
                    Edit
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}