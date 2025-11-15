import { prisma } from './prisma'
import { sendEmail } from './integrations/email'
import { sendSMS } from './integrations/sms'
import { sendWhatsApp } from './integrations/whatsapp'

interface WorkflowNode {
  id: string
  type: string
  data: {
    type: string
    config: any
  }
}

interface WorkflowEdge {
  id: string
  source: string
  target: string
}

export async function executeWorkflow(workflow: any, executionId: string) {
  const nodes = workflow.nodes as WorkflowNode[]
  const edges = workflow.edges as WorkflowEdge[]
  const logs: any[] = []

  try {
    const sortedNodes = topologicalSort(nodes, edges)

    for (const node of sortedNodes) {
      const result = await executeNode(node, workflow.organization)
      logs.push({
        nodeId: node.id,
        timestamp: new Date(),
        status: 'success',
        result,
      })
    }

    await prisma.workflowExecution.update({
      where: { id: executionId },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
        logs,
      },
    })

    await updateUsageMetrics(workflow.organizationId, nodes)
  } catch (error: any) {
    await prisma.workflowExecution.update({
      where: { id: executionId },
      data: {
        status: 'FAILED',
        completedAt: new Date(),
        error: error.message,
        logs,
      },
    })
    throw error
  }
}

async function executeNode(node: WorkflowNode, organization: any) {
  const { type, config } = node.data

  switch (type) {
    case 'email':
      return await sendEmail({
        to: config.to,
        subject: config.subject,
        body: config.body || '',
      })

    case 'sms':
      return await sendSMS({
        to: config.phone,
        message: config.message,
      })

    case 'whatsapp':
      return await sendWhatsApp({
        to: config.phone,
        message: config.message,
      })

    case 'webhook':
      const response = await fetch(config.url, {
        method: config.method || 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...config.headers,
        },
        body: JSON.stringify(config.body),
      })
      return await response.json()

    case 'payment':
      return { status: 'payment_initiated', config }

    case 'reminder':
      return { status: 'reminder_scheduled', config }

    default:
      throw new Error(`Unknown node type: ${type}`)
  }
}

function topologicalSort(nodes: WorkflowNode[], edges: WorkflowEdge[]): WorkflowNode[] {
  const sorted: WorkflowNode[] = []
  const visited = new Set<string>()
  const nodeMap = new Map(nodes.map(n => [n.id, n]))

  const childrenMap = new Map<string, string[]>()
  edges.forEach(edge => {
    if (!childrenMap.has(edge.source)) {
      childrenMap.set(edge.source, [])
    }
    childrenMap.get(edge.source)!.push(edge.target)
  })

  const rootNodes = nodes.filter(
    node => !edges.some(edge => edge.target === node.id)
  )

  function visit(nodeId: string) {
    if (visited.has(nodeId)) return
    visited.add(nodeId)

    const node = nodeMap.get(nodeId)
    if (node) {
      sorted.push(node)
    }

    const children = childrenMap.get(nodeId) || []
    children.forEach(childId => visit(childId))
  }

  rootNodes.forEach(node => visit(node.id))

  return sorted
}

async function updateUsageMetrics(organizationId: string, nodes: WorkflowNode[]) {
  const now = new Date()
  const month = new Date(now.getFullYear(), now.getMonth(), 1)

  const metrics = {
    workflowExecutions: 1,
    workflowSteps: nodes.length,
    emailsSent: nodes.filter(n => n.data.type === 'email').length,
    smsSent: nodes.filter(n => n.data.type === 'sms').length,
    whatsappMessagesSent: nodes.filter(n => n.data.type === 'whatsapp').length,
  }

  await prisma.usageMetrics.upsert({
    where: {
      organizationId_month: {
        organizationId,
        month,
      },
    },
    create: {
      organizationId,
      month,
      ...metrics,
    },
    update: {
      workflowExecutions: { increment: metrics.workflowExecutions },
      workflowSteps: { increment: metrics.workflowSteps },
      emailsSent: { increment: metrics.emailsSent },
      smsSent: { increment: metrics.smsSent },
      whatsappMessagesSent: { increment: metrics.whatsappMessagesSent },
    },
  })
}
