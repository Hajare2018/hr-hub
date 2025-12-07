/**
 * Workflow Validation Utilities
 * 
 * These functions validate the overall workflow structure:
 * - Ensures there's exactly one Start node
 * - Ensures all nodes are connected properly
 * - Detects cycles in the workflow
 * - Checks for orphaned nodes
 */

import { WorkflowNode, WorkflowEdge, ValidationResult, ValidationError, NodeType } from '../types';

/**
 * Main validation function - checks the entire workflow structure
 */
export function validateWorkflow(
  nodes: WorkflowNode[],
  edges: WorkflowEdge[]
): ValidationResult {
  const errors: ValidationError[] = [];

  // Check for Start node
  const startNodes = nodes.filter((node) => node.data.type === NodeType.START);
  if (startNodes.length === 0) {
    errors.push({
      message: 'Workflow must have at least one Start node',
      severity: 'error',
    });
  } else if (startNodes.length > 1) {
    errors.push({
      message: 'Workflow can only have one Start node',
      severity: 'error',
    });
  }

  // Check for End node
  const endNodes = nodes.filter((node) => node.data.type === NodeType.END);
  if (endNodes.length === 0) {
    errors.push({
      message: 'Workflow should have at least one End node',
      severity: 'warning',
    });
  }

  // Check that Start node has no incoming edges
  if (startNodes.length > 0) {
    const startNodeId = startNodes[0].id;
    const incomingToStart = edges.filter((edge) => edge.target === startNodeId);
    if (incomingToStart.length > 0) {
      errors.push({
        nodeId: startNodeId,
        message: 'Start node cannot have incoming connections',
        severity: 'error',
      });
    }
  }

  // Check for orphaned nodes (nodes with no connections)
  const nodeIds = new Set(nodes.map((n) => n.id));
  const connectedNodeIds = new Set<string>();
  edges.forEach((edge) => {
    connectedNodeIds.add(edge.source);
    connectedNodeIds.add(edge.target);
  });

  nodes.forEach((node) => {
    if (!connectedNodeIds.has(node.id) && nodeIds.size > 1) {
      errors.push({
        nodeId: node.id,
        message: `Node "${node.data.title}" is not connected to the workflow`,
        severity: 'warning',
      });
    }
  });

  // Check for cycles using DFS
  const hasCycle = detectCycle(nodes, edges);
  if (hasCycle) {
    errors.push({
      message: 'Workflow contains a cycle. This may cause infinite loops.',
      severity: 'warning',
    });
  }

  return {
    isValid: errors.filter((e) => e.severity === 'error').length === 0,
    errors,
  };
}

/**
 * Detects cycles in the workflow graph using Depth-First Search
 * This is important because cycles can cause workflows to run indefinitely
 */
function detectCycle(nodes: WorkflowNode[], edges: WorkflowEdge[]): boolean {
  // Build adjacency list
  const graph: Record<string, string[]> = {};
  nodes.forEach((node) => {
    graph[node.id] = [];
  });

  edges.forEach((edge) => {
    if (!graph[edge.source]) {
      graph[edge.source] = [];
    }
    graph[edge.source].push(edge.target);
  });

  // DFS to detect cycles
  const visited = new Set<string>();
  const recursionStack = new Set<string>();

  function hasCycleDFS(nodeId: string): boolean {
    if (recursionStack.has(nodeId)) {
      return true; // Found a cycle
    }

    if (visited.has(nodeId)) {
      return false;
    }

    visited.add(nodeId);
    recursionStack.add(nodeId);

    const neighbors = graph[nodeId] || [];
    for (const neighbor of neighbors) {
      if (hasCycleDFS(neighbor)) {
        return true;
      }
    }

    recursionStack.delete(nodeId);
    return false;
  }

  // Check all nodes
  for (const nodeId of Object.keys(graph)) {
    if (!visited.has(nodeId)) {
      if (hasCycleDFS(nodeId)) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Gets all validation errors for a specific node
 */
export function getNodeErrors(
  nodeId: string,
  validationResult: ValidationResult
): ValidationError[] {
  return validationResult.errors.filter((error) => error.nodeId === nodeId);
}

