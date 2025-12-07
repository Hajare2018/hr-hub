/**
 * Test Sandbox Component
 * 
 * This panel allows users to test their workflow by simulating execution.
 * It:
 * - Validates the workflow structure
 * - Sends workflow to mock API for simulation
 * - Displays step-by-step execution logs
 * - Shows execution status and timing
 */

import React, { useState } from 'react';
import { Workflow, ValidationResult, SimulationResult, SimulationStep } from '../types';
import { validateWorkflow } from '../utils/validation';
import { simulateWorkflow } from '../api/mockApi';

interface TestSandboxProps {
  workflow: Workflow;
  onClose: () => void;
}

export const TestSandbox: React.FC<TestSandboxProps> = ({ workflow }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  /**
   * Validates the workflow before running simulation
   */
  const handleValidate = () => {
    const result = validateWorkflow(workflow.nodes, workflow.edges);
    setValidationResult(result);
  };

  /**
   * Runs the workflow simulation
   */
  const handleRunSimulation = async () => {
    // First validate
    const validation = validateWorkflow(workflow.nodes, workflow.edges);
    setValidationResult(validation);

    if (!validation.isValid) {
      return; // Don't run if validation fails
    }

    setIsRunning(true);
    setSimulationResult(null);

    try {
      const result = await simulateWorkflow(workflow);
      setSimulationResult(result);
    } catch (error) {
      setSimulationResult({
        workflowId: workflow.id,
        status: 'failed',
        steps: [],
        startedAt: new Date().toISOString(),
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      });
    } finally {
      setIsRunning(false);
    }
  };

  const getStatusIcon = (status: SimulationStep['status']) => {
    switch (status) {
      case 'completed':
        return '✓';
      case 'running':
        return '⟳';
      case 'failed':
        return '✗';
      default:
        return '○';
    }
  };

  const getStatusColor = (status: SimulationStep['status']) => {
    switch (status) {
      case 'completed':
        return '#10b981';
      case 'running':
        return '#3b82f6';
      case 'failed':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  if (!isExpanded) {
    return (
      <div className="fixed bottom-5 right-5 z-[1000]">
        <button
          onClick={() => setIsExpanded(true)}
          className="px-5 py-3 bg-primary-500 text-white border-none rounded-lg text-sm font-semibold cursor-pointer shadow-[0_4px_6px_rgba(0,0,0,0.1)] transition-all duration-200 hover:bg-primary-600 hover:-translate-y-0.5 hover:shadow-[0_6px_12px_rgba(0,0,0,0.15)]"
        >
          🧪 Test Workflow
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 w-[500px] max-h-[80vh] bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] z-[1000] flex flex-col overflow-hidden">
      <div className="flex justify-between items-center p-4 pb-5 border-b border-gray-200">
        <h3 className="m-0 text-lg font-semibold text-gray-900">Workflow Test Sandbox</h3>
        <button
          onClick={() => setIsExpanded(false)}
          className="bg-transparent border-none text-2xl text-gray-500 cursor-pointer w-8 h-8 flex items-center justify-center rounded-md transition-colors hover:bg-gray-100 hover:text-gray-900"
        >
          ×
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-6">
        {/* Validation Section */}
        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <div className="flex justify-between items-center mb-3">
            <h4 className="m-0 text-base font-semibold text-gray-900">Validation</h4>
            <button
              onClick={handleValidate}
              className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-md text-xs font-medium hover:bg-gray-200 transition-colors"
            >
              Validate
            </button>
          </div>

          {validationResult && (
            <div
              className={`p-3 rounded-md border ${
                validationResult.isValid
                  ? 'bg-green-50 border-green-500 text-green-900'
                  : 'bg-red-50 border-red-500 text-red-900'
              }`}
            >
              <div className="font-semibold mb-2">
                {validationResult.isValid ? '✓ Valid' : '✗ Invalid'}
              </div>
              {validationResult.errors.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  {validationResult.errors.map((error, index) => (
                    <div key={index} className="flex items-start gap-2 text-xs">
                      <span className="text-base flex-shrink-0">
                        {error.severity === 'error' ? '✗' : '⚠'}
                      </span>
                      <span className="flex-1 leading-relaxed">
                        {error.nodeId && <strong>[{error.nodeId}]</strong>} {error.message}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Simulation Section */}
        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <div className="flex justify-between items-center mb-3">
            <h4 className="m-0 text-base font-semibold text-gray-900">Simulation</h4>
            <button
              onClick={handleRunSimulation}
              disabled={isRunning}
              className="px-3 py-1.5 bg-primary-500 text-white rounded-md text-xs font-medium hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isRunning ? 'Running...' : 'Run Simulation'}
            </button>
          </div>

          {isRunning && (
            <div className="flex items-center gap-3 p-4 bg-white rounded-md border border-gray-200">
              <div className="w-5 h-5 border-[3px] border-gray-200 border-t-primary-500 rounded-full animate-spin"></div>
              <span>Executing workflow...</span>
            </div>
          )}

          {simulationResult && (
            <div className="bg-white rounded-md p-4 border border-gray-200">
              <div className="flex justify-between items-center mb-3 pb-3 border-b border-gray-200">
                <div className="text-sm font-medium text-gray-700">
                  Status:{' '}
                  <span
                    className={`px-2.5 py-1 rounded-xl text-xs font-semibold ml-2 ${
                      simulationResult.status === 'success'
                        ? 'bg-green-100 text-green-900'
                        : 'bg-red-100 text-red-900'
                    }`}
                  >
                    {simulationResult.status === 'success' ? 'Success' : 'Failed'}
                  </span>
                </div>
                {simulationResult.completedAt && (
                  <div className="text-xs text-gray-500">
                    Duration:{' '}
                    {Math.round(
                      (new Date(simulationResult.completedAt).getTime() -
                        new Date(simulationResult.startedAt).getTime()) /
                        1000
                    )}{' '}
                    seconds
                  </div>
                )}
              </div>

              {simulationResult.error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md text-red-900 text-xs mb-3">
                  {simulationResult.error}
                </div>
              )}

              {simulationResult.steps.length > 0 && (
                <div className="mt-4">
                  <h5 className="m-0 mb-3 text-sm font-semibold text-gray-700">Execution Steps:</h5>
                  <div className="flex flex-col gap-2">
                    {simulationResult.steps.map((step, index) => (
                      <div
                        key={step.stepId}
                        className="p-3 bg-gray-50 border-l-[3px] border-gray-200 rounded-md"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <span
                            className="text-lg font-bold"
                            style={{ color: getStatusColor(step.status) }}
                          >
                            {getStatusIcon(step.status)}
                          </span>
                          <span className="font-semibold text-xs text-gray-900">Step {index + 1}</span>
                          <span className="text-xs text-gray-500 bg-gray-200 px-1.5 py-0.5 rounded">
                            [{step.nodeType}]
                          </span>
                        </div>
                        <div className="text-xs text-gray-700 mb-1">{step.message}</div>
                        <div className="text-[11px] text-gray-400">
                          {new Date(step.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

