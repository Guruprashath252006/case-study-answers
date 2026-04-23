import type { ElementType, ReactNode } from 'react';
import { Handle, Position } from 'reactflow';
import { PlayCircle, CheckCircle2, User, Cpu, StopCircle } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Helper for tailwind class merging
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Base Node Wrapper for consistent styling
function NodeWrapper({
  children,
  icon: Icon,
  title,
  subTitle,
  selected,
  colorClass,
}: {
  children: ReactNode;
  icon: ElementType;
  title: string;
  subTitle?: string;
  selected?: boolean;
  colorClass: string;
}) {
  return (
    <div
      className={cn(
        'w-[240px] shadow-sm rounded-xl border bg-card text-card-foreground p-3 transition-all',
        selected ? 'ring-2 ring-primary ring-offset-2 border-transparent' : 'border-border',
      )}
    >
      <div className="flex items-center gap-3 mb-2">
        <div className={cn('p-2 rounded-lg', colorClass)}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-sm leading-tight text-foreground">{title}</span>
          {subTitle && <span className="text-xs text-muted-foreground">{subTitle}</span>}
        </div>
      </div>
      <div className="text-xs text-muted-foreground">{children}</div>
    </div>
  );
}

// 1. Start Node
export const StartNode = ({ data, selected }: any) => {
  return (
    <>
      <NodeWrapper icon={PlayCircle} title={data?.title || 'Start'} colorClass="bg-green-500" selected={selected}>
        Workflow entry point.
      </NodeWrapper>
      <Handle type="source" position={Position.Right} />
    </>
  );
};

// 2. Task Node
export const TaskNode = ({ data, selected }: any) => {
  return (
    <>
      <Handle type="target" position={Position.Left} />
      <NodeWrapper icon={User} title={data?.title || 'Task'} selected={selected} colorClass="bg-blue-500" subTitle={data?.assignee ? `Assigned: ${data.assignee}` : 'Unassigned'}>
        <p className="truncate">{data?.description || 'No description provided.'}</p>
        {data?.dueDate && <p className="mt-1 font-mono text-[10px]">Due: {data.dueDate}</p>}
      </NodeWrapper>
      <Handle type="source" position={Position.Right} />
    </>
  );
};

// 3. Approval Node
export const ApprovalNode = ({ data, selected }: any) => {
  return (
    <>
      <Handle type="target" position={Position.Left} />
      <NodeWrapper icon={CheckCircle2} title={data?.title || 'Approval'} selected={selected} colorClass="bg-amber-500" subTitle={data?.approverRole || 'Unassigned Role'}>
        <p>Approval Step</p>
      </NodeWrapper>
      <Handle type="source" position={Position.Right} />
    </>
  );
};

// 4. Automated Step Node
export const AutomatedNode = ({ data, selected }: any) => {
  return (
    <>
      <Handle type="target" position={Position.Left} />
      <NodeWrapper icon={Cpu} title={data?.title || 'Automated Step'} selected={selected} colorClass="bg-purple-500" subTitle={data?.actionId || 'No Action Selected'}>
        System triggered task.
      </NodeWrapper>
      <Handle type="source" position={Position.Right} />
    </>
  );
};

// 5. End Node
export const EndNode = ({ data, selected }: any) => {
  return (
    <>
      <Handle type="target" position={Position.Left} />
      <NodeWrapper icon={StopCircle} title={data?.title || 'End'} selected={selected} colorClass="bg-red-500">
        <p className="truncate">{data?.message || 'Workflow finished.'}</p>
      </NodeWrapper>
    </>
  );
};

export const nodeTypes = {
  startNode: StartNode,
  taskNode: TaskNode,
  approvalNode: ApprovalNode,
  automatedNode: AutomatedNode,
  endNode: EndNode,
};
