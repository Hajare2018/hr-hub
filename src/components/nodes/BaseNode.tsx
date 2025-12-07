/**
 * Base Node Component
 * 
 * This is a wrapper component that provides common styling and structure
 * for all our custom nodes. Each specific node type (Start, Task, etc.)
 * will extend this base component.
 */

import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { WorkflowNodeData } from '../../types';

interface BaseNodeProps extends NodeProps {
  data: WorkflowNodeData;
  icon?: React.ReactNode;
  color?: string;
  showSourceHandle?: boolean;
  showTargetHandle?: boolean;
}

/**
 * BaseNode - Common structure for all workflow nodes
 * 
 * React Flow nodes receive data through props, and we can customize
 * how they look and behave. The Handle components are connection points
 * where edges can connect from (source) or to (target).
 */
export const BaseNode: React.FC<BaseNodeProps> = ({
  data,
  selected,
  icon,
  color = '#6366f1',
  showSourceHandle = true,
  showTargetHandle = true,
}) => {
  return (
    <div
      className={`bg-white border-2 rounded-lg px-4 py-3 min-w-[180px] shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 ${
        selected ? 'border-4 shadow-lg shadow-primary-500/30' : 'border-gray-200'
      }`}
      style={{ borderColor: selected ? undefined : color, borderWidth: selected ? '3px' : '2px' }}
    >
      {/* Target Handle - where edges come IN to this node */}
      {showTargetHandle && (
        <Handle
          type="target"
          position={Position.Top}
          className="w-3 h-3 border-2 border-white rounded-full"
          style={{ background: color }}
        />
      )}

      {/* Node Content */}
      <div className="flex items-center gap-3">
        {icon && (
          <div className="flex items-center justify-center w-8 h-8 rounded-md bg-gray-100 flex-shrink-0">
            {icon}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm text-gray-900 whitespace-nowrap overflow-hidden text-ellipsis">
            {data.title}
          </div>
          {data.label && data.label !== data.title && (
            <div className="text-xs text-gray-500 mt-0.5">{data.label}</div>
          )}
        </div>
      </div>

      {/* Source Handle - where edges go OUT from this node */}
      {showSourceHandle && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="w-3 h-3 border-2 border-white rounded-full"
          style={{ background: color }}
        />
      )}
    </div>
  );
};

