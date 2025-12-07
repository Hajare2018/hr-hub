/**
 * Node Helper Utilities
 * 
 * These utility functions help us work with workflow nodes.
 * They provide common operations like creating default nodes,
 * validating node data, and converting between formats.
 */

import { NodeType, WorkflowNodeData, WorkflowNode } from '../types';

/**
 * Creates a default node data structure based on node type
 * This ensures every node has all required fields initialized
 */
export function createDefaultNodeData(
  type: NodeType,
  id: string,
  label: string
): WorkflowNodeData {
  const base = {
    id,
    label,
    title: label,
  };

  switch (type) {
    case NodeType.START:
      return {
        ...base,
        type: NodeType.START,
      };

    case NodeType.TASK:
      return {
        ...base,
        type: NodeType.TASK,
        assignee: '',
        description: '',
      };

    case NodeType.APPROVAL:
      return {
        ...base,
        type: NodeType.APPROVAL,
        approverRole: 'Manager',
        autoApproveThreshold: 0,
      };

    case NodeType.AUTOMATED:
      return {
        ...base,
        type: NodeType.AUTOMATED,
        actionId: '',
        actionParams: {},
      };

    case NodeType.END:
      return {
        ...base,
        type: NodeType.END,
        endMessage: 'Workflow completed successfully',
        summaryFlag: false,
      };

    default:
      throw new Error(`Unknown node type: ${type}`);
  }
}

/**
 * Creates a new workflow node ready to be added to the canvas
 */
export function createWorkflowNode(
  type: NodeType,
  position: { x: number; y: number },
  id?: string
): WorkflowNode {
  const nodeId = id || `${type}-${Date.now()}`;
  const defaultLabel = `${type.charAt(0).toUpperCase() + type.slice(1)} Node`;

  return {
    id: nodeId,
    type: type,
    position,
    data: createDefaultNodeData(type, nodeId, defaultLabel),
  };
}

/**
 * Gets a human-readable label for node type
 */
export function getNodeTypeLabel(type: NodeType): string {
  const labels: Record<NodeType, string> = {
    [NodeType.START]: 'Start',
    [NodeType.TASK]: 'Task',
    [NodeType.APPROVAL]: 'Approval',
    [NodeType.AUTOMATED]: 'Automated Step',
    [NodeType.END]: 'End',
  };
  return labels[type] || type;
}

/**
 * Validates if a node has all required fields
 */
export function validateNodeData(data: WorkflowNodeData): { isValid: boolean; error?: string } {
  if (!data.title || data.title.trim() === '') {
    return { isValid: false, error: 'Title is required' };
  }

  switch (data.type) {
    case NodeType.TASK:
      if (!data.assignee || data.assignee.trim() === '') {
        return { isValid: false, error: 'Assignee is required for Task nodes' };
      }
      break;

    case NodeType.AUTOMATED:
      if (!data.actionId || data.actionId.trim() === '') {
        return { isValid: false, error: 'Action is required for Automated nodes' };
      }
      break;
  }

  return { isValid: true };
}
