export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface BaseNodeData {
  title: string;
}

export interface StartNodeData extends BaseNodeData {
  metadata: Record<string, string>;
}

export interface TaskNodeData extends BaseNodeData {
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields?: Record<string, string>;
}

export interface ApprovalNodeData extends BaseNodeData {
  approverRole?: string;
  autoApproveThreshold?: number;
}

export interface AutomatedNodeData extends BaseNodeData {
  actionId?: string;
  actionParams?: Record<string, string>;
}

export interface EndNodeData extends BaseNodeData {
  message?: string;
  summary?: boolean;
}

export type AppNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData;

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

// Simulating the payload for the mock API
export interface SimulateRequest {
  nodes: any[];
  edges: any[];
}

export interface SimulateLog {
  step: number;
  nodeId: string;
  nodeTitle: string;
  type: string;
  status: 'pending' | 'success' | 'error';
  message: string;
}
