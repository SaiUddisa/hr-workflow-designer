# HR Workflow Designer

A functional prototype for an HR Workflow Designer module using React (Vite) and React Flow.

## Features

- **Drag-and-Drop Interface**: Easily design workflows by dragging nodes from the sidebar.
- **Custom Node Types**:
  - **Start**: Entry point of the workflow.
  - **Task**: Assignable tasks with due dates.
  - **Approval**: Approval steps with roles and thresholds.
  - **Automated**: Automated actions with dynamic parameters (mocked).
  - **End**: Termination point with summary options.
- **Node Configuration**: Click on any node to edit its properties in the side panel.
- **Validation**: Basic connection rules (e.g., Start node has no input).
- **Simulation**: Simulate the workflow execution with a mock API and view the execution log.

## Architecture

- **Framework**: React + Vite + JavaScript
- **Graphing**: React Flow
- **State Management**: Context API (`WorkflowContext`)
- **Styling**: CSS Modules with global variables for a clean, professional look.
- **Mock API**: Simulates backend interactions for automations and workflow execution.

## Getting Started

1.  **Install dependencies**:

    ```bash
    npm install
    ```

2.  **Run the development server**:

    ```bash
    npm run dev
    ```

3.  **Build for production**:
    ```bash
    npm run build
    ```

## Project Structure

- `src/components`: UI components (Sidebar, Canvas, PropertiesPanel, Simulation).
- `src/nodes`: Custom React Flow node components.
- `src/context`: Global state management.
- `src/api`: Mock API implementation.
