# HR Workflow Designer Module

A React-based workflow designer module that allows HR admins to visually create and test internal workflows such as onboarding, leave approval, and document verification.

## 🎯 Objective

Build a functional prototype demonstrating:
- Deep knowledge of React and React Flow
- Ability to architect modular, scalable front-end systems
- Ability to integrate mock APIs
- Ability to build configurable nodes with custom edit forms
- Ability to simulate/test designed workflows in a sandbox

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone or download the repository

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open http://localhost:5173 in your browser

5. Build for production:
```bash
npm run build
```

6. Preview production build:
```bash
npm run preview
```

## 📁 Project Structure

```
hr-workflow-designer/
├── src/
│   ├── api/
│   │   └── mockApi.ts              # Mock API layer (automations, simulation)
│   ├── components/
│   │   ├── forms/                  # Node configuration forms
│   │   │   ├── StartNodeForm.tsx
│   │   │   ├── TaskNodeForm.tsx
│   │   │   ├── ApprovalNodeForm.tsx
│   │   │   ├── AutomatedNodeForm.tsx
│   │   │   ├── EndNodeForm.tsx
│   │   │   └── index.ts
│   │   ├── nodes/                  # React Flow custom node components
│   │   │   ├── BaseNode.tsx
│   │   │   ├── StartNode.tsx
│   │   │   ├── TaskNode.tsx
│   │   │   ├── ApprovalNode.tsx
│   │   │   ├── AutomatedNode.tsx
│   │   │   ├── EndNode.tsx
│   │   │   └── index.ts
│   │   ├── NodeFormPanel.tsx       # Form panel container
│   │   ├── Sidebar.tsx             # Draggable node palette
│   │   ├── TestSandbox.tsx         # Workflow testing panel
│   │   └── WorkflowCanvas.tsx      # Main React Flow canvas
│   ├── hooks/
│   │   └── useWorkflow.ts          # Custom hook for workflow state management
│   ├── types/
│   │   └── index.ts                # TypeScript type definitions
│   ├── utils/
│   │   ├── formClasses.ts          # Common form CSS classes (Tailwind)
│   │   ├── nodeHelpers.ts          # Node utility functions
│   │   └── validation.ts           # Workflow validation logic
│   ├── App.tsx                     # Main application component
│   ├── main.tsx                    # Application entry point
│   └── index.css                   # Global styles with Tailwind directives
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js              # Tailwind CSS configuration
├── postcss.config.js               # PostCSS configuration
└── README.md
```

## 🏗️ Architecture

### Technology Stack

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **React Flow** - Node-based workflow canvas
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form state management
- **Zod** - Schema validation (available but not actively used)

### Architecture Overview

The application follows a modular, component-based architecture:

1. **State Management**: 
   - Custom `useWorkflow` hook manages workflow nodes, edges, and selection state
   - React Flow's built-in state management (`useNodesState`, `useEdgesState`)

2. **Component Hierarchy**:
   ```
   App
   ├── Sidebar (Node Palette)
   ├── WorkflowCanvas (React Flow)
   │   └── Custom Nodes (Start, Task, Approval, Automated, End)
   ├── NodeFormPanel (Right Panel)
   │   └── Node-specific Forms
   └── TestSandbox (Floating Panel)
   ```

3. **Type Safety**:
   - All workflow entities have TypeScript interfaces
   - Strict type checking enabled
   - Union types for node data variations

4. **API Layer**:
   - Mock API using async functions with simulated delays
   - Endpoints: `getAutomations()`, `simulateWorkflow()`

### Design Patterns

- **Component Composition**: Base components (BaseNode) with specialized variants
- **Custom Hooks**: Reusable logic extraction (useWorkflow)
- **Form Management**: React Hook Form for dynamic, validated forms
- **Validation**: Separate validation utilities for workflow structure

## 🎨 Features

### Implemented Features

- ✅ **Drag-and-Drop Workflow Canvas**
  - Drag nodes from sidebar onto canvas
  - Connect nodes with edges
  - Pan, zoom, and navigate the canvas
  - Mini-map for navigation

- ✅ **Custom Node Types**
  - **Start Node**: Workflow entry point (green)
  - **Task Node**: Human task with assignee (blue)
  - **Approval Node**: Approval step with role (orange)
  - **Automated Step Node**: System automation (purple)
  - **End Node**: Workflow completion (red)

- ✅ **Node Configuration Forms**
  - Dynamic forms based on node type
  - Form validation with error messages
  - Custom fields support (key-value pairs)
  - Real-time updates on canvas

- ✅ **Workflow Validation**
  - Checks for required Start node
  - Validates node connections
  - Detects cycles in workflow
  - Identifies orphaned nodes

- ✅ **Workflow Testing/Sandbox**
  - Step-by-step workflow simulation
  - Execution logs with timestamps
  - Status indicators (pending, running, completed, failed)
  - Duration tracking

- ✅ **Mock API Integration**
  - Simulated automation actions
  - Workflow simulation endpoint
  - Configurable delays for realistic behavior

- ✅ **Modern UI with Tailwind CSS**
  - Responsive design
  - Consistent styling
  - Hover and transition effects
  - Accessible color scheme

### Optional Features (Future Enhancements)

- ⏳ Export/Import workflow as JSON
- ⏳ Node templates
- ⏳ Undo/Redo functionality
- ⏳ Workflow validation errors visually shown on nodes
- ⏳ Auto-layout algorithm
- ⏳ Node version history

## 📝 Design Decisions

### Why React Flow?

React Flow provides a robust foundation for node-based UIs with:
- Built-in drag-and-drop
- Edge connection handling
- Zoom and pan controls
- Customizable node rendering
- Active community and documentation

### Why Tailwind CSS?

- Utility-first approach for rapid development
- Consistent design system
- Small production bundle size (with purging)
- Easy customization through config
- Excellent developer experience

### Why React Hook Form?

- Performance: Minimizes re-renders
- Built-in validation
- Easy integration with TypeScript
- Dynamic form support for varying node types

### State Management Approach

We use React Flow's built-in state management combined with a custom hook:
- **React Flow State**: Handles node/edge positions, selections, and changes
- **Custom Hook**: Manages business logic (node data, validation, workflow operations)

This separation keeps React Flow concerns isolated from our domain logic.

### Type Safety Strategy

- All entities have explicit TypeScript interfaces
- Union types for node data variations
- Strict null checking
- No `any` types (except in necessary edge cases with proper documentation)

### File Organization

- **Feature-based grouping**: Related components grouped (nodes/, forms/)
- **Separation of concerns**: API, types, utils in separate directories
- **Barrel exports**: index.ts files for cleaner imports
- **Naming conventions**: PascalCase for components, camelCase for utilities

## 🔧 Available Scripts

- `npm run dev` - Start development server (with hot reload)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📦 Build Output

Production build outputs to `dist/` directory:
- Optimized JavaScript bundle
- CSS with Tailwind utilities (purged of unused styles)
- Static assets

## 🎓 Usage Guide

### Creating a Workflow

1. **Add Nodes**: Drag node types from the left sidebar onto the canvas
2. **Connect Nodes**: Click and drag from a node's bottom handle to another node's top handle
3. **Configure Nodes**: Click on a node to open the configuration panel on the right
4. **Test Workflow**: Click the "🧪 Test" button in the bottom right to validate and simulate

### Node Configuration

Each node type has specific configuration options:

- **Start Node**: Title, optional metadata (key-value pairs)
- **Task Node**: Title, description, assignee (required), due date, custom fields
- **Approval Node**: Title, approver role (Manager/HRBP/Director/etc.), auto-approve threshold
- **Automated Step**: Title, automation action selection, action-specific parameters
- **End Node**: End message, summary flag

### Workflow Validation

The system automatically validates:
- Presence of exactly one Start node
- Start node has no incoming edges
- All nodes are connected (warnings for orphaned nodes)
- No cycles in workflow (warnings)

### Testing Workflows

The Test Sandbox allows you to:
1. **Validate**: Check workflow structure before running
2. **Simulate**: Execute the workflow step-by-step
3. **Review**: See execution logs with timestamps and status

## 🤝 Contributing

This is a prototype/portfolio project. If you'd like to extend it:

1. Follow the existing code structure
2. Maintain TypeScript type safety
3. Use Tailwind CSS for styling
4. Add tests for new features
5. Update this README with new features

## 📄 License

This project is a prototype/portfolio piece.

## 🙏 Acknowledgments

- React Flow team for the excellent library
- Tailwind CSS for the utility-first framework
- React Hook Form for form management

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
