import { useEffect, useState } from 'react';
import useWorkflowStore from '../../store/useWorkflowStore';
import { getAutomations } from '../../api/mockApi';
import type { AutomationAction } from '../../types/workflow';

export default function NodeFormPanel() {
  const { nodes, selectedNodeId, updateNodeData } = useWorkflowStore();
  const selectedNode = nodes.find((n) => n.id === selectedNodeId);
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [loadingVars, setLoadingVars] = useState(false);

  useEffect(() => {
    if (selectedNode?.type === 'automatedNode') {
      setLoadingVars(true);
      getAutomations().then((data) => {
        setAutomations(data);
        setLoadingVars(false);
      });
    }
  }, [selectedNode?.type]);

  if (!selectedNode) {
    return (
      <div className="p-6 text-center text-muted-foreground flex items-center justify-center h-full">
        Select a node on the canvas to configure it.
      </div>
    );
  }

  const { data, type, id } = selectedNode;

  const handleChange = (field: string, value: any) => {
    updateNodeData(id, { [field]: value });
  };

  return (
    <div className="p-4 flex flex-col gap-4">
      <h3 className="text-lg font-bold border-b pb-2 mb-2">Configure Node</h3>
      
      {/* Title is common to all */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium">Node Title</label>
        <input
          type="text"
          className="border rounded-md px-3 py-2 text-sm bg-background border-input"
          value={data.title || ''}
          onChange={(e) => handleChange('title', e.target.value)}
          placeholder={`Enter title...`}
        />
      </div>

      {type === 'startNode' && (
        <div className="flex flex-col gap-1 mt-4">
          <label className="text-sm font-medium">Metadata (JSON format)</label>
          <textarea
            className="border rounded-md px-3 py-2 text-sm bg-background border-input"
            rows={4}
            placeholder={`{"department": "HR"}`}
            value={data.metadata || ''}
            onChange={(e) => handleChange('metadata', e.target.value)}
          />
        </div>
      )}

      {type === 'taskNode' && (
        <>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Description</label>
            <textarea
              className="border rounded-md px-3 py-2 text-sm bg-background border-input"
              rows={3}
              value={data.description || ''}
              onChange={(e) => handleChange('description', e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Assignee Email</label>
            <input
              type="text"
              className="border rounded-md px-3 py-2 text-sm bg-background border-input"
              value={data.assignee || ''}
              onChange={(e) => handleChange('assignee', e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Due Date</label>
            <input
              type="date"
              className="border rounded-md px-3 py-2 text-sm bg-background border-input"
              value={data.dueDate || ''}
              onChange={(e) => handleChange('dueDate', e.target.value)}
            />
          </div>
        </>
      )}

      {type === 'approvalNode' && (
        <>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Approver Role</label>
            <select
              className="border rounded-md px-3 py-2 text-sm bg-background border-input"
              value={data.approverRole || ''}
              onChange={(e) => handleChange('approverRole', e.target.value)}
            >
              <option value="">Select a Role</option>
              <option value="Manager">Manager</option>
              <option value="HRBP">HRBP</option>
              <option value="Director">Director</option>
            </select>
          </div>
        </>
      )}

      {type === 'automatedNode' && (
        <>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Action</label>
            {loadingVars ? (
              <div className="text-sm text-muted-foreground">Loading actions...</div>
            ) : (
              <select
                className="border rounded-md px-3 py-2 text-sm bg-background border-input"
                value={data.actionId || ''}
                onChange={(e) => handleChange('actionId', e.target.value)}
              >
                <option value="">Select Action</option>
                {automations.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label}
                  </option>
                ))}
              </select>
            )}
          </div>
          {data.actionId && automations.find((a) => a.id === data.actionId)?.params.map((param) => (
            <div className="flex flex-col gap-1" key={param}>
              <label className="text-sm font-medium truncate capitalize">{param}</label>
              <input
                type="text"
                className="border rounded-md px-3 py-2 text-sm bg-background border-input"
                value={data.actionParams?.[param] || ''}
                onChange={(e) => {
                  const newParams = { ...(data.actionParams || {}), [param]: e.target.value };
                  handleChange('actionParams', newParams);
                }}
              />
            </div>
          ))}
        </>
      )}

      {type === 'endNode' && (
        <>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">End Message</label>
            <input
              type="text"
              className="border rounded-md px-3 py-2 text-sm bg-background border-input"
              value={data.message || ''}
              onChange={(e) => handleChange('message', e.target.value)}
            />
          </div>
          <label className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              checked={data.summary || false}
              onChange={(e) => handleChange('summary', e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <span className="text-sm font-medium">Generate Summary</span>
          </label>
        </>
      )}
    </div>
  );
}
