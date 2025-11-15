'use client'

import { useCallback, useState } from 'react'
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  BackgroundVariant,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { WorkflowNode } from './workflow-node'
import { WorkflowSidebar } from './workflow-sidebar'
import { Button } from '@/components/ui/button'
import { Save, Play } from 'lucide-react'

const nodeTypes = {
  custom: WorkflowNode,
}

interface WorkflowBuilderProps {
  workflowId?: string
  initialNodes?: Node[]
  initialEdges?: Edge[]
  onSave?: (nodes: Node[], edges: Edge[]) => void
  onExecute?: () => void
}

export function WorkflowBuilder({
  workflowId,
  initialNodes = [],
  initialEdges = [],
  onSave,
  onExecute,
}: WorkflowBuilderProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()

      const type = event.dataTransfer.getData('application/reactflow')
      if (!type) return

      const position = {
        x: event.clientX,
        y: event.clientY,
      }

      const newNode: Node = {
        id: `${type}-${Date.now()}`,
        type: 'custom',
        position,
        data: {
          label: type,
          type,
          config: {},
        },
      }

      setNodes((nds) => nds.concat(newNode))
    },
    [setNodes]
  )

  const handleSave = () => {
    onSave?.(nodes, edges)
  }

  const handleNodeClick = (_event: React.MouseEvent, node: Node) => {
    setSelectedNode(node)
  }

  return (
    <div className="flex h-full w-full">
      <WorkflowSidebar
        selectedNode={selectedNode}
        onUpdateNode={(nodeId, data) => {
          setNodes((nds) =>
            nds.map((node) => {
              if (node.id === nodeId) {
                return { ...node, data: { ...node.data, ...data } }
              }
              return node
            })
          )
        }}
      />
      
      <div className="flex-1 relative">
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <Button onClick={handleSave} size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          <Button onClick={onExecute} size="sm" variant="secondary">
            <Play className="w-4 h-4 mr-2" />
            Test Run
          </Button>
        </div>

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onNodeClick={handleNodeClick}
          nodeTypes={nodeTypes}
          fitView
        >
          <Controls />
          <MiniMap />
          <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
        </ReactFlow>
      </div>
    </div>
  )
}
