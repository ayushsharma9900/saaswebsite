'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check, Zap } from 'lucide-react'
import { SUBSCRIPTION_LIMITS, SUBSCRIPTION_PRICES } from '@/lib/subscription-limits'

export default function BillingPage() {
  const currentTier = 'FREE'

  const handleUpgrade = async (tier: string, priceId: string) => {
    const response = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        organizationId: 'org_default',
        priceId,
        tier,
      }),
    })
    const { url } = await response.json()
    window.location.href = url
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Billing & Subscription</h1>
        <p className="text-muted-foreground">Manage your subscription and billing details</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current Plan: {currentTier}</CardTitle>
          <CardDescription>
            You are currently on the {currentTier} plan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Workflows</span>
              <span>0 / {SUBSCRIPTION_LIMITS[currentTier].workflows}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Executions this month</span>
              <span>0 / {SUBSCRIPTION_LIMITS[currentTier].workflowExecutions}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Team members</span>
              <span>1 / {SUBSCRIPTION_LIMITS[currentTier].teamMembers}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-2xl font-bold mb-4">Available Plans</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Free</CardTitle>
              <CardDescription>Perfect for getting started</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-muted-foreground">/month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  {SUBSCRIPTION_LIMITS.FREE.workflows} workflows
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  {SUBSCRIPTION_LIMITS.FREE.workflowExecutions} executions/month
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  {SUBSCRIPTION_LIMITS.FREE.workflowSteps} steps per workflow
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  {SUBSCRIPTION_LIMITS.FREE.integrations} integrations
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  {SUBSCRIPTION_LIMITS.FREE.emailsPerMonth} emails/month
                </li>
              </ul>
              <Button className="w-full" disabled variant="outline">
                Current Plan
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Starter</CardTitle>
                <div className="bg-primary text-white px-2 py-1 rounded text-xs font-medium">
                  POPULAR
                </div>
              </div>
              <CardDescription>For growing businesses</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">${SUBSCRIPTION_PRICES.STARTER.monthly}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  {SUBSCRIPTION_LIMITS.STARTER.workflows} workflows
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  {SUBSCRIPTION_LIMITS.STARTER.workflowExecutions.toLocaleString()} executions/month
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  {SUBSCRIPTION_LIMITS.STARTER.workflowSteps} steps per workflow
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  {SUBSCRIPTION_LIMITS.STARTER.integrations} integrations
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  SMS & WhatsApp support
                </li>
              </ul>
              <Button
                className="w-full"
                onClick={() => handleUpgrade('STARTER', SUBSCRIPTION_PRICES.STARTER.stripePriceId)}
              >
                <Zap className="w-4 h-4 mr-2" />
                Upgrade to Starter
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Professional</CardTitle>
              <CardDescription>For power users</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">${SUBSCRIPTION_PRICES.PROFESSIONAL.monthly}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  {SUBSCRIPTION_LIMITS.PROFESSIONAL.workflows} workflows
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  {SUBSCRIPTION_LIMITS.PROFESSIONAL.workflowExecutions.toLocaleString()} executions/month
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  {SUBSCRIPTION_LIMITS.PROFESSIONAL.workflowSteps} steps per workflow
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  All integrations
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-green-600" />
                  Priority support
                </li>
              </ul>
              <Button
                className="w-full"
                onClick={() => handleUpgrade('PROFESSIONAL', SUBSCRIPTION_PRICES.PROFESSIONAL.stripePriceId)}
              >
                <Zap className="w-4 h-4 mr-2" />
                Upgrade to Professional
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Usage This Month</CardTitle>
          <CardDescription>Track your monthly usage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Workflow Executions</span>
                <span>0 / {SUBSCRIPTION_LIMITS[currentTier].workflowExecutions}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '0%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Emails Sent</span>
                <span>0 / {SUBSCRIPTION_LIMITS[currentTier].emailsPerMonth}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '0%' }} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
