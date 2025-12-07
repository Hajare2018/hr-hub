import { AutomationAction, SimulationResult, SimulationStep, Workflow, NodeType } from '../types';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const MOCK_AUTOMATIONS: AutomationAction[] = [
  {
    id: 'send_email',
    label: 'Send Email',
    params: ['to', 'subject', 'body'],
    description: 'Send an email notification',
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient'],
    description: 'Generate a document from a template',
  },
  {
    id: 'create_task',
    label: 'Create Task',
    params: ['assignee', 'title', 'description'],
    description: 'Create a new task in the system',
  },
  {
    id: 'update_status',
    label: 'Update Status',
    params: ['status', 'message'],
    description: 'Update the status of a record',
  },
  {
    id: 'send_slack',
    label: 'Send Slack Message',
    params: ['channel', 'message'],
    description: 'Send a message to Slack',
  },
];


export async function getAutomations(): Promise<AutomationAction[]> {
  await delay(300); // Simulate network delay
  return [...MOCK_AUTOMATIONS];
}

export async function simulateWorkflow(workflow: Workflow): Promise<SimulationResult> {
  await delay(500);

  const steps: SimulationStep[] = [];
  const startTime = new Date().toISOString();

  const startNode = workflow.nodes.find((n) => n.data.type === NodeType.START);
  if (!startNode) {
    return {
      workflowId: workflow.id,
      status: 'failed',
      steps: [],
      startedAt: startTime,
      error: 'Workflow must have a Start node',
    };
  }

  const nodeMap = new Map(workflow.nodes.map((n) => [n.id, n]));

  const graph: Record<string, string[]> = {};
  workflow.nodes.forEach((node) => {
    graph[node.id] = [];
  });
  workflow.edges.forEach((edge) => {
    if (!graph[edge.source]) {
      graph[edge.source] = [];
    }
    graph[edge.source].push(edge.target);
  });

  const visited = new Set<string>();
  const queue: string[] = [startNode.id];

  while (queue.length > 0) {
    const currentNodeId = queue.shift()!;

    if (visited.has(currentNodeId)) {
      continue;
    }

    visited.add(currentNodeId);
    const currentNode = nodeMap.get(currentNodeId)!;

    const step: SimulationStep = {
      stepId: `step-${steps.length + 1}`,
      nodeId: currentNode.id,
      nodeType: currentNode.data.type,
      status: 'running',
      message: `Executing ${currentNode.data.title}...`,
      timestamp: new Date().toISOString(),
    };

    steps.push(step);
    await delay(800);

    switch (currentNode.data.type) {
      case NodeType.START:
        step.status = 'completed';
        step.message = 'Workflow started';
        break;

      case NodeType.TASK:
        step.status = 'completed';
        step.message = `Task "${currentNode.data.title}" assigned to ${currentNode.data.assignee || 'Unassigned'}`;
        break;

      case NodeType.APPROVAL:
        // Simulate approval logic
        step.status = 'completed';
        step.message = `Approved by ${currentNode.data.approverRole}`;
        break;

      case NodeType.AUTOMATED:
        step.status = 'completed';
        step.message = `Automated action "${currentNode.data.actionId}" executed successfully`;
        break;

      case NodeType.END:
        step.status = 'completed';
        step.message = currentNode.data.endMessage || 'Workflow completed';
        break;
    }

    // Add next nodes to queue
    const nextNodes = graph[currentNodeId] || [];
    queue.push(...nextNodes);
  }

  return {
    workflowId: workflow.id,
    status: 'success',
    steps,
    startedAt: startTime,
    completedAt: new Date().toISOString(),
  };
}

export async function getWorkflow(_id: string): Promise<Workflow | null> {
  await delay(300);
  // In a real app, this would fetch from backend
  return null;
}

export async function saveWorkflow(workflow: Workflow): Promise<Workflow> {
  await delay(400);
  // In a real app, this would save to backend
  return workflow;
}

