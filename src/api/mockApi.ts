import type { AutomationAction, SimulateLog, SimulateRequest } from '../types/workflow';

const mockAutomations: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'slack_msg', label: 'Post to Slack', params: ['channel', 'message'] },
  { id: 'bg_check', label: 'Trigger Background Check', params: ['candidateId', 'type'] },
];

export const getAutomations = async (): Promise<AutomationAction[]> => {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockAutomations);
    }, 400);
  });
};

export const simulateWorkflow = async (data: SimulateRequest): Promise<SimulateLog[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const logs: SimulateLog[] = [];
      const { nodes, edges } = data;

      if (nodes.length === 0) {
        logs.push({ step: 1, nodeId: 'none', nodeTitle: 'Validation', type: 'system', status: 'error', message: 'Workflow is empty' });
        resolve(logs);
        return;
      }

      // Find start node
      const startNodes = nodes.filter(n => n.type === 'startNode');
      if (startNodes.length === 0) {
         logs.push({ step: 1, nodeId: 'none', nodeTitle: 'Validation', type: 'system', status: 'error', message: 'No Start Node found' });
         resolve(logs);
         return;
      }
      if (startNodes.length > 1) {
         logs.push({ step: 1, nodeId: 'none', nodeTitle: 'Validation', type: 'system', status: 'error', message: 'Multiple Start Nodes found' });
         resolve(logs);
         return;
      }

      const startNode = startNodes[0];
      
      // Basic Traversal (BFS style for simulation)
      let currentStep = 1;
      let currentNodes = [startNode];
      const visited = new Set<string>();

      while (currentNodes.length > 0) {
        const nextNodes: any[] = [];
        
        for (const node of currentNodes) {
          if (visited.has(node.id)) {
            logs.push({ step: currentStep, nodeId: node.id, nodeTitle: node.data.title || 'Unknown', type: node.type, status: 'error', message: 'Cycle detected! Infinite loop prevented.' });
            continue;
          }
          visited.add(node.id);

          // Log execution of current node
          logs.push({
            step: currentStep,
            nodeId: node.id,
            nodeTitle: node.data?.title || `Unnamed ${node.type}`,
            type: node.type,
            status: 'success',
            message: `Executed ${node.type} successfully.`
          });

          // Find connected edges
          const outEdges = edges.filter(e => e.source === node.id);
          for (const edge of outEdges) {
            const targetNode = nodes.find(n => n.id === edge.target);
            if (targetNode) {
              nextNodes.push(targetNode);
            }
          }
        }

        currentNodes = nextNodes;
        currentStep++;
      }

      // Validate end nodes
      const hasEndNode = Array.from(visited).some(id => {
         const n = nodes.find(node => node.id === id);
         return n?.type === 'endNode';
      });

      if (!hasEndNode) {
         logs.push({ step: currentStep, nodeId: 'none', nodeTitle: 'Validation', type: 'system', status: 'error', message: 'Workflow did not reach an End Node.' });
      }

      resolve(logs);
    }, 800);
  });
};
