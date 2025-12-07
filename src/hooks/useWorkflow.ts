/**
 * Custom Hook for Workflow Management
 * 
 * This hook manages the workflow state including nodes, edges, and selected node.
 * It provides functions to:
 * - Add/remove nodes
 * - Add/remove edges
 * - Update node data
 * - Handle drag and drop
 */

import { useState, useCallback } from 'react';
import { Edge, Connection, useNodesState, useEdgesState, addEdge, NodeChange, EdgeChange } from 'reactflow';
import { WorkflowNode, WorkflowEdge, WorkflowNodeData, NodeType } from '../types';
import { createWorkflowNode } from '../utils/nodeHelpers';

export function useWorkflow(initialNodes: WorkflowNode[] = [], initialEdges: WorkflowEdge[] = []) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  /**
   * Adds a new node to the workflow at the specified position
   */
  const addNode = useCallback((type: NodeType, position: { x: number; y: number }) => {
    const newNode = createWorkflowNode(type, position);
    setNodes((nds) => [...nds, newNode]);
    return newNode;
  }, [setNodes]);

  /**
   * Updates the data of an existing node
   */
  const updateNodeData = useCallback((nodeId: string, data: Partial<WorkflowNodeData>) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...data } as WorkflowNodeData }
          : node
      )
    );
  }, [setNodes]);

  /**
   * Deletes a node and all connected edges
   */
  const deleteNode = useCallback((nodeId: string) => {
    setNodes((nds) => nds.filter((node) => node.id !== nodeId));
    setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
    if (selectedNodeId === nodeId) {
      setSelectedNodeId(null);
    }
  }, [setNodes, setEdges, selectedNodeId]);

  /**
   * Handles connecting two nodes with an edge
   */
  const handleConnect = useCallback(
    (connection: Connection) => {
      if (connection.source && connection.target) {
        setEdges((eds) => addEdge(connection as Edge, eds));
      }
    },
    [setEdges]
  );

  /**
   * Deletes an edge
   */
  const deleteEdge = useCallback(
    (edgeId: string) => {
      setEdges((eds) => eds.filter((edge) => edge.id !== edgeId));
    },
    [setEdges]
  );

  /**
   * Handles drag and drop from sidebar
   */
  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  /**
   * Handles dropping a node from the sidebar onto the canvas
   */
  const handleDrop = useCallback(
    (event: React.DragEvent, reactFlowInstance: any) => {
      event.preventDefault();

      const nodeType = event.dataTransfer.getData('application/reactflow') as NodeType;

      if (!nodeType || !reactFlowInstance) {
        return;
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      addNode(nodeType, position);
    },
    [addNode]
  );

  /**
   * Selects a node for editing
   */
  const selectNode = useCallback((node: WorkflowNode | null) => {
    setSelectedNodeId(node?.id || null);
  }, []);

  /**
   * Gets the currently selected node
   */
  const selectedNode = nodes.find((node) => node.id === selectedNodeId) as WorkflowNode | undefined;

  return {
    nodes: nodes as WorkflowNode[],
    edges: edges as WorkflowEdge[],
    selectedNodeId,
    selectedNode,
    onNodesChange: onNodesChange as (changes: NodeChange[]) => void,
    onEdgesChange: onEdgesChange as (changes: EdgeChange[]) => void,
    addNode,
    updateNodeData,
    deleteNode,
    handleConnect,
    deleteEdge,
    handleDragOver,
    handleDrop,
    selectNode,
  };
}
