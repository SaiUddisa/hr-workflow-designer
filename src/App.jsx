import React from 'react';
import { ReactFlowProvider } from 'reactflow';
import { WorkflowProvider } from './context/WorkflowContext';
import Layout from './components/Layout/Layout';
import './index.css';

function App() {
  return (
    <ReactFlowProvider>
      <WorkflowProvider>
        <Layout />
      </WorkflowProvider>
    </ReactFlowProvider>
  );
}

export default App;
