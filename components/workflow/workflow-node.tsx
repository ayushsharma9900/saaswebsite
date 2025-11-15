'use client'

import { memo } from 'react'
import { Handle, Position } from 'reactflow'
import { Mail, MessageSquare, Calendar, Webhook, DollarSign, FileText } from 'lucide-react'

const getNodeIcon = (type: string) => {
  switch (type) {
    case 'email':
      return <Mail className="w-4 h-4" />
    case 'sms':
    case 'whatsapp':
      return <MessageSquare className="w-4 h-4" />
    case 'reminder':
      return <Calendar className="w-4 h-4" />
    case 'webhook':
      return <Webhook className="w-4 h-4" />
    case 'payment':
      return <DollarSign className="w-4 h-4" />
    default:
      return <FileText className="w-4 h-4" />
  }
}

const getNodeColor = (type: string) => {
  switch (type) {
    case 'email':
      return 'bg-blue-500'
    case 'sms':
      return 'bg-green-500'
    case 'whatsapp':
      return 'bg-emerald-500'
    case 'reminder':
      return 'bg-yellow-500'
    case 'webhook':
      return 'bg-purple-500'
    case 'payment':
      return 'bg-orange-500'
    default:
      return 'bg-gray-500'
  }
}

export const WorkflowNode = memo(({ data }: { data: any }) => {
  return (
    <div className="px-4 py-2 shadow-md rounded-md bg-white border-2 border-gray-200 min-w-[180px]">
      <Handle type="target" position={Position.Top} className="w-16 !bg-gray-400" />
      
      <div className="flex items-center gap-2">
        <div className={`${getNodeColor(data.type)} p-2 rounded text-white`}>
          {getNodeIcon(data.type)}
        </div>
        <div className="flex-1">
          <div className="text-sm font-bold">{data.label}</div>
          {data.config?.title && (
            <div className="text-xs text-gray-500">{data.config.title}</div>
          )}
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="w-16 !bg-gray-400" />
    </div>
  )
})

WorkflowNode.displayName = 'WorkflowNode'
