'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Mail, MessageSquare, DollarSign, Calendar, Webhook } from 'lucide-react'

const integrations = [
  {
    id: 'whatsapp',
    name: 'WhatsApp Business',
    description: 'Send WhatsApp messages to customers',
    icon: MessageSquare,
    color: 'text-green-600',
    fields: [
      { name: 'phoneNumberId', label: 'Phone Number ID', type: 'text' },
      { name: 'accessToken', label: 'Access Token', type: 'password' },
    ],
  },
  {
    id: 'razorpay',
    name: 'Razorpay',
    description: 'Accept payments and create invoices',
    icon: DollarSign,
    color: 'text-blue-600',
    fields: [
      { name: 'keyId', label: 'Key ID', type: 'text' },
      { name: 'keySecret', label: 'Key Secret', type: 'password' },
    ],
  },
  {
    id: 'google-workspace',
    name: 'Google Workspace',
    description: 'Connect to Gmail, Calendar, and Drive',
    icon: Calendar,
    color: 'text-red-600',
    fields: [
      { name: 'clientId', label: 'Client ID', type: 'text' },
      { name: 'clientSecret', label: 'Client Secret', type: 'password' },
    ],
  },
  {
    id: 'email',
    name: 'Email (Resend)',
    description: 'Send automated emails',
    icon: Mail,
    color: 'text-purple-600',
    fields: [
      { name: 'apiKey', label: 'API Key', type: 'password' },
      { name: 'fromEmail', label: 'From Email', type: 'email' },
    ],
  },
  {
    id: 'webhook',
    name: 'Custom Webhook',
    description: 'Connect to any HTTP endpoint',
    icon: Webhook,
    color: 'text-gray-600',
    fields: [
      { name: 'url', label: 'Webhook URL', type: 'url' },
      { name: 'secret', label: 'Secret Key', type: 'password' },
    ],
  },
]

export default function IntegrationsPage() {
  const [activeIntegrations, setActiveIntegrations] = useState<Record<string, boolean>>({})

  const toggleIntegration = (id: string) => {
    setActiveIntegrations(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Integrations</h1>
        <p className="text-muted-foreground">Connect your favorite tools and services</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {integrations.map((integration) => (
          <Card key={integration.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-lg bg-gray-100`}>
                    <integration.icon className={`w-6 h-6 ${integration.color}`} />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{integration.name}</CardTitle>
                    <CardDescription>{integration.description}</CardDescription>
                  </div>
                </div>
                <Switch
                  checked={activeIntegrations[integration.id] || false}
                  onCheckedChange={() => toggleIntegration(integration.id)}
                />
              </div>
            </CardHeader>

            {activeIntegrations[integration.id] && (
              <CardContent className="space-y-4">
                {integration.fields.map((field) => (
                  <div key={field.name} className="space-y-2">
                    <Label htmlFor={`${integration.id}-${field.name}`}>
                      {field.label}
                    </Label>
                    <Input
                      id={`${integration.id}-${field.name}`}
                      type={field.type}
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                    />
                  </div>
                ))}
                <Button className="w-full">Save Configuration</Button>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
