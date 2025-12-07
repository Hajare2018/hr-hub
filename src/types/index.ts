/**
 * Type Definitions for HR Workflow Designer
 * 
 * This file defines all the TypeScript interfaces and types used throughout
 * the application. Having centralized types ensures consistency and makes it
 * easier to maintain the codebase.
 */

// Node Types - These define what kinds of nodes can exist in our workflow
export enum NodeType {
  START = 'start',
  TASK = 'task',
  APPROVAL = 'approval',
  AUTOMATED = 'automated',
  END = 'end',
}

// Base node data structure that all nodes share
export interface BaseNodeData {
  id: string;
  label: string;
  title: string;
  metadata?: Record<string, string>; // Key-value pairs for flexible metadata
}

// Specific node data types - each node type has its own configuration
export interface StartNodeData extends BaseNodeData {
  type: NodeType.START;
}

export interface TaskNodeData extends BaseNodeData {
  type: NodeType.TASK;
  description?: string;
  assignee: string; // Who should complete this task
  dueDate?: string; // When it should be completed
  customFields?: Record<string, string>;
}

export interface ApprovalNodeData extends BaseNodeData {
  type: NodeType.APPROVAL;
  approverRole: string; // e.g., "Manager", "HRBP", "Director"
  autoApproveThreshold?: number; // Auto-approve if certain conditions met
}

export interface AutomatedStepNodeData extends BaseNodeData {
  type: NodeType.AUTOMATED;
  actionId: string; // Reference to an automation action
  actionParams: Record<string, string>; // Parameters for the automation
}

export interface EndNodeData extends BaseNodeData {
  type: NodeType.END;
  endMessage?: string;
  summaryFlag: boolean; // Whether to show summary at end
}

// Union type - a node can be any of these types
export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedStepNodeData
  | EndNodeData;

// React Flow node structure (extends React Flow's Node type)
export interface WorkflowNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: WorkflowNodeData;
}

// React Flow edge structure
export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
  label?: string;
}

// Complete workflow structure
export interface Workflow {
  id: string;
  name: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  createdAt?: string;
  updatedAt?: string;
}

// Mock API Types
export interface AutomationAction {
  id: string;
  label: string;
  params: string[]; // Parameter names this action requires
  description?: string;
}

export interface SimulationStep {
  stepId: string;
  nodeId: string;
  nodeType: NodeType;
  status: 'pending' | 'running' | 'completed' | 'failed';
  message: string;
  timestamp: string;
  data?: Record<string, unknown>;
}

export interface SimulationResult {
  workflowId: string;
  status: 'success' | 'failed';
  steps: SimulationStep[];
  startedAt: string;
  completedAt?: string;
  error?: string;
}

// Validation types
export interface ValidationError {
  nodeId?: string;
  edgeId?: string;
  message: string;
  severity: 'error' | 'warning';
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

