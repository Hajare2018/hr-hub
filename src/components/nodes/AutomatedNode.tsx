/**
 * Automated Step Node Component
 * 
 * Represents an automated action that the system performs without human intervention.
 */

import React from 'react';
import { BaseNode } from './BaseNode';
import { AutomatedStepNodeData } from '../../types';

export const AutomatedNode: React.FC<React.ComponentProps<typeof BaseNode>> = (props) => {
  const data = props.data as AutomatedStepNodeData;
  
  return (
    <BaseNode
      {...props}
      data={{
        ...data,
        label: data.actionId ? `${data.title} (${data.actionId})` : data.title,
      }}
      color="#8b5cf6"
      icon={
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 9h6v6H9z" />
        </svg>
      }
    />
  );
};

