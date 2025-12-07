/**
 * Task Node Component
 * 
 * Represents a human task that needs to be completed by an assignee.
 * Shows the assignee name if available.
 */

import React from 'react';
import { BaseNode } from './BaseNode';
import { TaskNodeData } from '../../types';

export const TaskNode: React.FC<React.ComponentProps<typeof BaseNode>> = (props) => {
  const data = props.data as TaskNodeData;
  
  // Update data to include assignee info in title if needed, or extend BaseNode to support additional content
  return (
    <BaseNode
      {...props}
      data={{
        ...data,
        label: data.assignee ? `${data.title} (${data.assignee})` : data.title,
      }}
      color="#3b82f6"
      icon={
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
        </svg>
      }
    />
  );
};

