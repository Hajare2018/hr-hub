/**
 * Start Node Component
 * 
 * This represents the entry point of a workflow.
 * It only has a source handle (outgoing connections), no target handle.
 */

import React from 'react';
import { BaseNode } from './BaseNode';
import { StartNodeData } from '../../types';

export const StartNode: React.FC<React.ComponentProps<typeof BaseNode>> = (props) => {
  return (
    <BaseNode
      {...props}
      data={props.data as StartNodeData}
      color="#10b981"
      icon={
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polygon points="10 8 16 12 10 16 10 8" />
        </svg>
      }
      showTargetHandle={false}
    />
  );
};

