import { useState } from 'react';
import useWorkflowStore from '../../store/useWorkflowStore';
import { simulateWorkflow } from '../../api/mockApi';
import type { SimulateLog } from '../../types/workflow';
import { Play, X, CheckCircle, AlertCircle } from 'lucide-react';

export default function SandboxPanel({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { nodes, edges } = useWorkflowStore();
  const [logs, setLogs] = useState<SimulateLog[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  const runSimulation = async () => {
    setIsSimulating(true);
    setLogs([]);
    const result = await simulateWorkflow({ nodes, edges });
    setLogs(result);
    setIsSimulating(false);
  };

  if (!isOpen) return null;

  return (
    <div className="absolute inset-y-0 right-0 w-96 bg-card border-l shadow-2xl z-50 flex flex-col transition-transform transform translate-x-0">
      <div className="flex items-center justify-between p-4 border-b">
        <h2 className="text-lg font-bold">Simulation Sandbox</h2>
        <button onClick={onClose} className="p-1 hover:bg-muted rounded-md text-muted-foreground">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4 border-b bg-muted/20">
        <button
          onClick={runSimulation}
          disabled={isSimulating}
          className="w-full py-2 bg-primary text-primary-foreground rounded-lg font-medium shadow-sm hover:bg-primary/90 flex justify-center items-center gap-2 disabled:opacity-50"
        >
          {isSimulating ? (
            <span className="animate-pulse">Simulating...</span>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" /> Run Workflow Simulation
            </>
          )}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {logs.length === 0 && !isSimulating && (
          <p className="text-sm text-center text-muted-foreground mt-10">
            Click run to test your workflow execution path. 
          </p>
        )}
        
        {logs.map((log, index) => (
          <div key={index} className="flex gap-3 text-sm">
            <div className="flex flex-col items-center">
              <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 shadow-sm text-white bg-background border">
                {log.status === 'success' ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : log.status === 'error' ? (
                  <AlertCircle className="w-4 h-4 text-red-500" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                )}
              </div>
              {index < logs.length - 1 && <div className="w-px h-full bg-border my-1" />}
            </div>
            
            <div className="flex flex-col pb-4">
              <span className="font-semibold text-foreground">
                 Step {log.step}: {log.nodeTitle}
              </span>
              <span className={`text-muted-foreground ${log.status === 'error' ? 'text-red-500 font-medium' : ''}`}>
                 {log.message}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
