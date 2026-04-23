
import { PlayCircle, User, CheckCircle2, Cpu, StopCircle } from 'lucide-react';

const availableNodes = [
  { type: 'startNode', label: 'Start Node', icon: PlayCircle, color: 'text-green-500 bg-green-500/10' },
  { type: 'taskNode', label: 'Task Node', icon: User, color: 'text-blue-500 bg-blue-500/10' },
  { type: 'approvalNode', label: 'Approval Node', icon: CheckCircle2, color: 'text-amber-500 bg-amber-500/10' },
  { type: 'automatedNode', label: 'Automated Step', icon: Cpu, color: 'text-purple-500 bg-purple-500/10' },
  { type: 'endNode', label: 'End Node', icon: StopCircle, color: 'text-red-500 bg-red-500/10' },
];

export default function Sidebar() {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="p-4 flex flex-col gap-3">
      <h3 className="font-bold text-lg border-b pb-2">Toolbox</h3>
      <p className="text-sm text-muted-foreground mb-2">Drag elements to the canvas</p>
      {availableNodes.map((node) => {
        const Icon = node.icon;
        return (
          <div
            key={node.type}
            className="flex items-center gap-3 p-3 border rounded-lg cursor-grab bg-card hover:border-primary transition-colors shadow-sm"
            onDragStart={(event) => onDragStart(event, node.type)}
            draggable
          >
            <div className={`p-2 rounded-md ${node.color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <span className="text-sm font-medium">{node.label}</span>
          </div>
        );
      })}
    </aside>
  );
}
