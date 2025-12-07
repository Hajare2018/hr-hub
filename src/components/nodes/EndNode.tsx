/**
 * End Node Component
 * 
 * Represents the completion point of a workflow.
 * It only has a target handle (incoming connections), no source handle.
 */

import React from 'react';
import { BaseNode } from './BaseNode';
import { EndNodeData } from '../../types';

export const EndNode: React.FC<React.ComponentProps<typeof BaseNode>> = (props) => {
  return (
    <BaseNode
      {...props}
      data={props.data as EndNodeData}
      color="#ef4444"
      icon={
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      }
      showSourceHandle={false}
    />
  );
};

