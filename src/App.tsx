/**
 * Main App Component
 * 
 * This is the root component that orchestrates all the pieces:
 * - Sidebar (node palette)
 * - Workflow Canvas (React Flow)
 * - Node Form Panel (configuration)
 * - Test Sandbox (workflow testing)
 */

import React, { useState, useCallback } from 'react';
import { NodeType, WorkflowNodeData, Workflow } from './types';
import { Sidebar } from './components/Sidebar';
import { WorkflowCanvas } from './components/WorkflowCanvas';
import { NodeFormPanel } from './components/NodeFormPanel';
import { TestSandbox } from './components/TestSandbox';
import { useWorkflow } from './hooks/useWorkflow';

function App() {
  const {
    nodes,
    edges,
    selectedNodeId,
    selectedNode,
    onNodesChange,
    onEdgesChange,
    updateNodeData,
    handleConnect,
    handleDragOver,
    selectNode,
    addNode,
  } = useWorkflow();

  const [showTestSandbox, setShowTestSandbox] = useState(false);

  /**
   * Handles drag start from sidebar
   */
  const handleSidebarDragStart = useCallback((event: React.DragEvent, nodeType: NodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  }, []);

  /**
   * Handles dropping a node onto the canvas
   */
  const handleCanvasDrop = useCallback(
    (event: React.DragEvent, instance: any) => {
      event.preventDefault();

      const nodeType = event.dataTransfer.getData('application/reactflow') as NodeType;
      if (!nodeType || !instance) {
        return;
      }

      const position = instance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      addNode(nodeType, position);
    },
    [addNode]
  );

  /**
   * Handles saving node configuration
   */
  const handleNodeSave = useCallback(
    (data: WorkflowNodeData) => {
      if (selectedNodeId) {
        updateNodeData(selectedNodeId, data);
      }
    },
    [selectedNodeId, updateNodeData]
  );

  /**
   * Gets current workflow for testing
   */
  const getCurrentWorkflow = useCallback((): Workflow => {
    return {
      id: 'workflow-1',
      name: 'HR Workflow',
      nodes: nodes,
      edges: edges,
    };
  }, [nodes, edges]);

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* Sidebar - Node Palette */}
      <Sidebar onDragStart={handleSidebarDragStart} />

      {/* Main Canvas Area */}
      <div className="flex-1 flex relative overflow-hidden">
        <WorkflowCanvas
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeSelect={selectNode}
          onConnect={handleConnect}
          selectedNodeId={selectedNodeId}
          onDragOver={handleDragOver}
          onDrop={handleCanvasDrop}
        />

        {/* Right Panel - Node Configuration Form */}
        {selectedNode && (
          <div className="w-[400px] bg-white border-l border-gray-200 overflow-y-auto shadow-[_-2px_0_8px_rgba(0,0,0,0.05)] z-10">
            <NodeFormPanel
              nodeData={selectedNode.data}
              onSave={handleNodeSave}
              onClose={() => selectNode(null)}
            />
          </div>
        )}
      </div>

      {/* Test Sandbox - Floating Panel */}
      {showTestSandbox && (
        <TestSandbox workflow={getCurrentWorkflow()} onClose={() => setShowTestSandbox(false)} />
      )}

      {/* Floating Test Button */}
      {!showTestSandbox && (
        <button
          className="fixed bottom-5 right-5 w-[60px] h-[60px] rounded-full bg-primary-500 text-white border-none text-2xl cursor-pointer shadow-[0_4px_12px_rgba(99,102,241,0.4)] z-[999] transition-all duration-200 flex items-center justify-center hover:bg-primary-600 hover:scale-110 hover:shadow-[0_6px_16px_rgba(99,102,241,0.5)] active:scale-95"
          onClick={() => setShowTestSandbox(true)}
          title="Test Workflow"
        >
          🧪 Test
        </button>
      )}
    </div>
  );
}

export default App;

