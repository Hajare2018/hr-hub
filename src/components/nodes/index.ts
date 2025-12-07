/**
 * Node Components Export
 * 
 * This file exports all our custom node components.
 * React Flow uses these to render different node types on the canvas.
 */

export { StartNode } from './StartNode';
export { TaskNode } from './TaskNode';
export { ApprovalNode } from './ApprovalNode';
export { AutomatedNode } from './AutomatedNode';
export { EndNode } from './EndNode';

// Node type mapping - tells React Flow which component to use for each node type
import { NodeType } from '../../types';
import { StartNode } from './StartNode';
import { TaskNode } from './TaskNode';
import { ApprovalNode } from './ApprovalNode';
import { AutomatedNode } from './AutomatedNode';
import { EndNode } from './EndNode';

export const nodeTypes = {
  [NodeType.START]: StartNode,
  [NodeType.TASK]: TaskNode,
  [NodeType.APPROVAL]: ApprovalNode,
  [NodeType.AUTOMATED]: AutomatedNode,
  [NodeType.END]: EndNode,
};

