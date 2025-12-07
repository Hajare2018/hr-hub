/**
 * Workflow Canvas Component
 * 
 * This is the main React Flow canvas where users build their workflows.
 * It handles:
 * - Rendering nodes and edges
 * - Drag and drop from sidebar
 * - Node selection
 * - Edge creation
 * - Canvas interactions
 */

import React, { useCallback, useRef, useState } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Connection,
  NodeTypes,
  ReactFlowProvider,
  ReactFlowInstance,
  type OnNodesChange,
  type OnEdgesChange,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { WorkflowNode, WorkflowEdge, NodeType } from '../types';
import { nodeTypes } from './nodes';

interface WorkflowCanvasProps {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onNodeSelect: (node: WorkflowNode | null) => void;
  onConnect: (connection: Connection) => void;
  selectedNodeId: string | null;
  onDragOver: (event: React.DragEvent) => void;
  onDrop: (event: React.DragEvent, reactFlowInstance: ReactFlowInstance | null) => void;
}

/**
 * WorkflowCanvas - The main canvas component
 * 
 * React Flow provides a powerful canvas for building node-based interfaces.
 * We configure it with:
 * - Custom node types
 * - Background grid
 * - Controls (zoom, pan)
 * - Mini-map
 * - Drag and drop support
 */
const WorkflowCanvasInner: React.FC<WorkflowCanvasProps> = ({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onNodeSelect,
  onConnect,
  selectedNodeId,
  onDragOver,
  onDrop,
}) => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);

  const handleConnect = useCallback(
    (params: Connection) => {
      onConnect(params);
    },
    [onConnect]
  );

  const handleNodeClick = useCallback(
    (_event: React.MouseEvent, node: any) => {
      onNodeSelect(node as WorkflowNode);
    },
    [onNodeSelect]
  );

  const handlePaneClick = useCallback(() => {
    onNodeSelect(null); // Deselect when clicking on empty canvas
  }, [onNodeSelect]);

  const handleDropWrapper = useCallback(
    (event: React.DragEvent) => {
      onDrop(event, reactFlowInstance);
    },
    [onDrop, reactFlowInstance]
  );

  return (
    <div className="flex-1 h-screen bg-gray-50" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes.map((node) => ({
          ...node,
          selected: node.id === selectedNodeId,
        }))}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={handleConnect}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes as NodeTypes}
        onDragOver={onDragOver}
        onDrop={handleDropWrapper}
        connectionLineStyle={{ stroke: '#6366f1', strokeWidth: 2 }}
        defaultEdgeOptions={{
          style: { stroke: '#6366f1', strokeWidth: 2 },
          type: 'smoothstep',
        }}
        fitView
        attributionPosition="bottom-left"
      >
        <Background color="#e5e7eb" gap={16} />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            const nodeData = node.data as { type?: NodeType };
            const colors: Record<NodeType, string> = {
              [NodeType.START]: '#10b981',
              [NodeType.TASK]: '#3b82f6',
              [NodeType.APPROVAL]: '#f59e0b',
              [NodeType.AUTOMATED]: '#8b5cf6',
              [NodeType.END]: '#ef4444',
            };
            return colors[nodeData.type as NodeType] || '#94a3b8';
          }}
          maskColor="rgba(0, 0, 0, 0.1)"
        />
      </ReactFlow>
    </div>
  );
};

export const WorkflowCanvas: React.FC<WorkflowCanvasProps> = (props) => {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasInner {...props} />
    </ReactFlowProvider>
  );
};
