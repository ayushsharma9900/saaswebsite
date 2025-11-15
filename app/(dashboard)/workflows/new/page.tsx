'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { WorkflowBuilder } from '@/components/workflow/workflow-builder'
import axios from 'axios'

export default function NewWorkflowPage() {
  const router = useRouter()
  const [orgId] = useState('org_default')

  const handleSave = async (nodes: any[], edges: any[]) => {
    const { data } = await axios.post('/api/workflows', {
      name: 'Untitled Workflow',
      description: '',
      organizationId: orgId,
      nodes,
      edges,
      triggers: {},
      status: 'DRAFT',
    })

    router.push(`/workflows/${data.id}`)
  }

  return (
    <div className="h-screen">
      <WorkflowBuilder
        initialNodes={[]}
        initialEdges={[]}
        onSave={handleSave}
      />
    </div>
  )
}
