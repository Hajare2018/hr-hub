/**
 * Sidebar Component
 * 
 * This sidebar allows users to drag node types onto the canvas.
 * It displays all available node types as draggable items.
 */

import React from 'react';
import { NodeType } from '../types';
import { getNodeTypeLabel } from '../utils/nodeHelpers';

interface SidebarProps {
  onDragStart: (event: React.DragEvent, nodeType: NodeType) => void;
}

/**
 * Sidebar - Draggable node palette
 * 
 * Users can drag nodes from here onto the canvas to add them to the workflow.
 * We use HTML5 drag and drop API which React Flow supports.
 */
export const Sidebar: React.FC<SidebarProps> = ({ onDragStart }) => {
  const nodeTypes: Array<{ type: NodeType; icon: string; description: string; color: string }> = [
    {
      type: NodeType.START,
      icon: '▶',
      description: 'Workflow entry point',
      color: '#10b981',
    },
    {
      type: NodeType.TASK,
      icon: '✓',
      description: 'Human task',
      color: '#3b82f6',
    },
    {
      type: NodeType.APPROVAL,
      icon: '🛡',
      description: 'Approval step',
      color: '#f59e0b',
    },
    {
      type: NodeType.AUTOMATED,
      icon: '⚙',
      description: 'Automated action',
      color: '#8b5cf6',
    },
    {
      type: NodeType.END,
      icon: '■',
      description: 'Workflow end',
      color: '#ef4444',
    },
  ];

  return (
    <div className="w-[280px] h-screen bg-white border-r border-gray-200 flex flex-col overflow-hidden">
      <div className="p-5 border-b border-gray-200">
        <h2 className="m-0 mb-1 text-xl font-semibold text-gray-900">Node Palette</h2>
        <p className="m-0 text-sm text-gray-500">Drag nodes to canvas</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {nodeTypes.map((node) => (
          <div
            key={node.type}
            className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 border-l-4 rounded-md cursor-grab transition-all duration-200 hover:bg-gray-100 hover:translate-x-1 hover:shadow-sm active:cursor-grabbing active:opacity-70 select-none"
            draggable
            onDragStart={(e) => onDragStart(e, node.type)}
            style={{ borderLeftColor: node.color }}
          >
            <div
              className="text-2xl w-10 h-10 flex items-center justify-center bg-white rounded-md flex-shrink-0"
              style={{ color: node.color }}
            >
              {node.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm text-gray-900 mb-0.5">
                {getNodeTypeLabel(node.type)}
              </div>
              <div className="text-xs text-gray-500">{node.description}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 pt-5 border-t border-gray-200">
        <div className="text-xs text-gray-500 leading-relaxed p-3 bg-blue-50 rounded-md border-l-[3px] border-blue-500">
          💡 Tip: Click a node on the canvas to configure it
        </div>
      </div>
    </div>
  );
};

