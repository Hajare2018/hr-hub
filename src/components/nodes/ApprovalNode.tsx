/**
 * Approval Node Component
 * 
 * Represents an approval step that requires authorization from a specific role.
 */

import React from 'react';
import { BaseNode } from './BaseNode';
import { ApprovalNodeData } from '../../types';

export const ApprovalNode: React.FC<React.ComponentProps<typeof BaseNode>> = (props) => {
  const data = props.data as ApprovalNodeData;
  
  return (
    <BaseNode
      {...props}
      data={{
        ...data,
        label: data.approverRole ? `${data.title} (${data.approverRole})` : data.title,
      }}
      color="#f59e0b"
      icon={
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      }
    />
  );
};

