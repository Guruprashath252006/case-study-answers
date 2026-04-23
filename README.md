# HR Workflow Designer (Prototype)

## Overview
This repository contains a functional prototype of an HR Workflow Designer Module built using React, TypeScript, and React Flow. It allows an admin to visually map out HR workflows (such as onboarding, approvals, document collections) and test their structure through a mock simulation.

This solution was engineered to satisfy the "Full Stack Engineering Intern (AI Agentic Platforms)" case study requirements at Tredence Studio.

## Architecture
- **Framework:** React 19 (Vite) + TypeScript
- **Canvas/Graph Engine:** `reactflow` hooks and components.
- **State Management:** `zustand` is used for a global, predictable state engine that seamlessly handles React Flow Node / Edge states, enabling clean Node form modifications globally.
- **Styling:** `tailwindcss` v4 for rapid, beautiful, custom "Card" styled Nodes that feel native and premium.
- **Icons:** `lucide-react` for crisp SVG vectors.
- **Directory Structure:**
  - `src/components/canvas`: React Flow initialization mapped with Drop logic.
  - `src/components/nodes`: Defines 5 distinct Custom Nodes to display graph data cleanly.
  - `src/components/forms`: Dynamic, controlled configuration components listening directly to the Zustand active node selection.
  - `src/components/simulation`: Interactive Sandbox pane validating Graph continuity.
  - `src/api`: Local mocked network simulation for Automation fetch and Graph traversals.

## Design Decisions
1. **Zustand over Context Drilling:** By keeping workflow state in a `useWorkflowStore`, Node Properties Forms can exist completely outside the React Flow structure, cleanly subscribing only to the `selectedNodeId` without prop drilling.
2. **Graph Execution (BFS):** Traverse the graph from the Start Node via BFS to ensure validation catches loops, unlinked end nodes, and orphaned tasks.
3. **Tailwind "Variables":** The app integrates a sleek layout shell inspired by modern Dashboard standard styling ensuring it feels like a genuine tool in continuous development instead of just a coding assignment.

## Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start Development Server:**
   ```bash
   npm run dev
   ```

3. **Build context:**
   ```bash
   npm run build
   ```

## Included Features
✅ 5 Custom Functional Nodes (Start, Task, Approval, Automated, End)<br>
✅ Deep drag-and-drop mechanics onto a grid-locked background.<br>
✅ Select a node to instantly reveal its configuration Properties Form.<br>
✅ Mock API layer injecting server-side latency before populating "Automated Actions".<br>
✅ "Sandbox Panel" executing step-by-step evaluation.<br>

## Future Polish (Given More Time)
- Persistent workflows via MongoDB/PostgreSQL instead of local runtime.
- Deep cycle prevention using DAG constraints directly at drop/connection edges.
- Undo/redo capabilities utilizing `zustand`-specific middleware patterns.
- Implement advanced Node Version tracking for Enterprise standard Auditing.
