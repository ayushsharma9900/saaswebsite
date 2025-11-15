'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Play, Pause, Trash2 } from 'lucide-react'

export default function WorkflowsPage() {
  const [orgId] = useState('org_default')

  const { data: workflows, isLoading } = useQuery({
    queryKey: ['workflows', orgId],
    queryFn: async () => {
      const res = await fetch(`/api/workflows?organizationId=${orgId}`)
      return res.json()
    },
  })

  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Workflows</h1>
          <p className="text-muted-foreground">Manage your automation workflows</p>
        </div>
        <Link href="/workflows/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create Workflow
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div>Loading...</div>
      ) : workflows?.length === 0 ? (
        <Card className="p-12 text-center">
          <CardHeader>
            <CardTitle>No workflows yet</CardTitle>
            <CardDescription>
              Get started by creating your first automation workflow
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/workflows/new">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Workflow
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {workflows?.map((workflow: any) => (
            <Card key={workflow.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{workflow.name}</CardTitle>
                    <CardDescription className="mt-1">
                      {workflow.description || 'No description'}
                    </CardDescription>
                  </div>
                  <div className={`px-2 py-1 rounded text-xs font-medium ${
                    workflow.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                    workflow.status === 'PAUSED' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {workflow.status}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-muted-foreground">
                    {workflow._count?.executions || 0} executions
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      {workflow.status === 'ACTIVE' ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4" />
                      )}
                    </Button>
                    <Link href={`/workflows/${workflow.id}`}>
                      <Button size="sm">Edit</Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
