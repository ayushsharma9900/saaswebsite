'use client'

import { Mail, MessageSquare, Calendar, Webhook, DollarSign, Smartphone } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Node } from 'reactflow'

const nodeTemplates = [
  { type: 'email', label: 'Email', icon: Mail, color: 'text-blue-500' },
  { type: 'sms', label: 'SMS', icon: Smartphone, color: 'text-green-500' },
  { type: 'whatsapp', label: 'WhatsApp', icon: MessageSquare, color: 'text-emerald-500' },
  { type: 'reminder', label: 'Reminder', icon: Calendar, color: 'text-yellow-500' },
  { type: 'webhook', label: 'Webhook', icon: Webhook, color: 'text-purple-500' },
  { type: 'payment', label: 'Payment', icon: DollarSign, color: 'text-orange-500' },
]

interface WorkflowSidebarProps {
  selectedNode: Node | null
  onUpdateNode: (nodeId: string, data: any) => void
}

export function WorkflowSidebar({ selectedNode, onUpdateNode }: WorkflowSidebarProps) {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType)
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="w-80 border-r bg-gray-50 p-4 overflow-y-auto">
      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-lg mb-3">Actions</h3>
          <div className="grid grid-cols-2 gap-2">
            {nodeTemplates.map((template) => (
              <Card
                key={template.type}
                draggable
                onDragStart={(e) => onDragStart(e, template.type)}
                className="p-3 cursor-move hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col items-center gap-2">
                  <template.icon className={`w-6 h-6 ${template.color}`} />
                  <span className="text-sm font-medium">{template.label}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {selectedNode && (
          <div>
            <h3 className="font-semibold text-lg mb-3">Configuration</h3>
            <Card className="p-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="node-title">Title</Label>
                  <Input
                    id="node-title"
                    value={selectedNode.data.config?.title || ''}
                    onChange={(e) => {
                      onUpdateNode(selectedNode.id, {
                        config: {
                          ...selectedNode.data.config,
                          title: e.target.value,
                        },
                      })
                    }}
                    placeholder="Enter title"
                  />
                </div>

                {selectedNode.data.type === 'email' && (
                  <>
                    <div>
                      <Label htmlFor="email-to">To</Label>
                      <Input
                        id="email-to"
                        value={selectedNode.data.config?.to || ''}
                        onChange={(e) => {
                          onUpdateNode(selectedNode.id, {
                            config: {
                              ...selectedNode.data.config,
                              to: e.target.value,
                            },
                          })
                        }}
                        placeholder="recipient@example.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email-subject">Subject</Label>
                      <Input
                        id="email-subject"
                        value={selectedNode.data.config?.subject || ''}
                        onChange={(e) => {
                          onUpdateNode(selectedNode.id, {
                            config: {
                              ...selectedNode.data.config,
                              subject: e.target.value,
                            },
                          })
                        }}
                        placeholder="Email subject"
                      />
                    </div>
                  </>
                )}

                {(selectedNode.data.type === 'sms' || selectedNode.data.type === 'whatsapp') && (
                  <>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={selectedNode.data.config?.phone || ''}
                        onChange={(e) => {
                          onUpdateNode(selectedNode.id, {
                            config: {
                              ...selectedNode.data.config,
                              phone: e.target.value,
                            },
                          })
                        }}
                        placeholder="+1234567890"
                      />
                    </div>
                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Input
                        id="message"
                        value={selectedNode.data.config?.message || ''}
                        onChange={(e) => {
                          onUpdateNode(selectedNode.id, {
                            config: {
                              ...selectedNode.data.config,
                              message: e.target.value,
                            },
                          })
                        }}
                        placeholder="Your message"
                      />
                    </div>
                  </>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
