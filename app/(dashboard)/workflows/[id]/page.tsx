'use client'

import { use } from 'react'
import { useQuery } from '@tanstack/react-query'
import { WorkflowBuilder } from '@/components/workflow/workflow-builder'
import axios from 'axios'

export default function WorkflowEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  const { data: workflow, isLoading } = useQuery({
    queryKey: ['workflow', id],
    queryFn: async () => {
      const res = await fetch(`/api/workflows/${id}`)
      return res.json()
    },
  })

  const handleSave = async (nodes: any[], edges: any[]) => {
    await axios.patch(`/api/workflows/${id}`, {
      nodes,
      edges,
    })
  }

  const handleExecute = async () => {
    await axios.post(`/api/workflows/${id}/execute`)
  }

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return (
    <div className="h-screen">
      <WorkflowBuilder
        workflowId={id}
        initialNodes={workflow?.nodes || []}
        initialEdges={workflow?.edges || []}
        onSave={handleSave}
        onExecute={handleExecute}
      />
    </div>
  )
}
