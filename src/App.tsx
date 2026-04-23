import { useState } from 'react';
import WorkflowCanvas from './components/canvas/WorkflowCanvas';
import Sidebar from './components/layout/Sidebar';
import NodeFormPanel from './components/forms/NodeFormPanel';
import SandboxPanel from './components/simulation/SandboxPanel';
import { Layers, Rocket } from 'lucide-react';

function App() {
  const [isSandboxOpen, setIsSandboxOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      {/* Header */}
      <header className="h-14 border-b shrink-0 flex items-center justify-between px-6 bg-card">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-primary" />
          <h1 className="font-bold text-lg tracking-tight">HR Workflow Designer</h1>
        </div>
        <div>
          <button
            onClick={() => setIsSandboxOpen(true)}
            className="flex items-center gap-2 px-4 py-1.5 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition shadow-sm"
          >
            <Rocket className="w-4 h-4" /> Validate State
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex flex-1 overflow-hidden relative">
        {/* Left Sidebar - Toolbox */}
        <div className="w-64 border-r bg-card flex-shrink-0 z-10">
          <Sidebar />
        </div>

        {/* Center - Canvas */}
        <div className="flex-1 relative h-full">
          <WorkflowCanvas />
        </div>

        {/* Right Sidebar - Properties Form */}
        <div className="w-80 border-l bg-card flex-shrink-0 z-10 overflow-y-auto">
          <NodeFormPanel />
        </div>

        {/* Sandbox Overlay Modal */}
        <SandboxPanel isOpen={isSandboxOpen} onClose={() => setIsSandboxOpen(false)} />
      </main>
    </div>
  );
}

export default App;
