/**
 * Node Form Panel Component
 * 
 * This is a container that shows the appropriate form based on the selected node type.
 * It acts as a router/dispatcher for different node forms.
 */

import React from 'react';
import { WorkflowNodeData, NodeType } from '../types';
import {
  StartNodeForm,
  TaskNodeForm,
  ApprovalNodeForm,
  AutomatedNodeForm,
  EndNodeForm,
} from './forms';

interface NodeFormPanelProps {
  nodeData: WorkflowNodeData | null;
  onSave: (data: WorkflowNodeData) => void;
  onClose: () => void;
}

export const NodeFormPanel: React.FC<NodeFormPanelProps> = ({ nodeData, onSave, onClose }) => {
  if (!nodeData) {
    return (
      <div className="p-5 text-gray-500 text-center">
        Select a node to configure it
      </div>
    );
  }

  const handleSubmit = (updatedData: WorkflowNodeData) => {
    onSave(updatedData);
  };

  // Render the appropriate form based on node type
  switch (nodeData.type) {
    case NodeType.START:
      return (
        <StartNodeForm
          data={nodeData}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      );

    case NodeType.TASK:
      return (
        <TaskNodeForm
          data={nodeData}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      );

    case NodeType.APPROVAL:
      return (
        <ApprovalNodeForm
          data={nodeData}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      );

    case NodeType.AUTOMATED:
      return (
        <AutomatedNodeForm
          data={nodeData}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      );

    case NodeType.END:
      return (
        <EndNodeForm
          data={nodeData}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      );

    default: {
      const unknownData = nodeData as any;
      return (
        <div className="p-5 text-red-500">
          Unknown node type: {unknownData.type}
        </div>
      );
    }
  }
};

