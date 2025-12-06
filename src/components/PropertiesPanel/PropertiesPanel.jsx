import React from 'react';
import { useWorkflow } from '../../context/WorkflowContext';
import styles from './PropertiesPanel.module.css';
import { Trash2 } from 'lucide-react';

import StartNodeForm from './forms/StartNodeForm';
import TaskNodeForm from './forms/TaskNodeForm';
import ApprovalNodeForm from './forms/ApprovalNodeForm';
import AutomatedNodeForm from './forms/AutomatedNodeForm';
import EndNodeForm from './forms/EndNodeForm';

const PropertiesPanel = () => {
    const { selectedNode, updateNodeData, deleteNode } = useWorkflow();

    if (!selectedNode) {
        return (
            <aside className={styles.panel}>
                <div className={styles.emptyState}>
                    <p>Select a node to edit its properties</p>
                </div>
            </aside>
        );
    }

    const handleDataChange = (newData) => {
        updateNodeData(selectedNode.id, newData);
    };

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this node?')) {
            deleteNode(selectedNode.id);
        }
    };

    const renderForm = () => {
        switch (selectedNode.type) {
            case 'start':
                return <StartNodeForm data={selectedNode.data} onChange={handleDataChange} />;
            case 'task':
                return <TaskNodeForm data={selectedNode.data} onChange={handleDataChange} />;
            case 'approval':
                return <ApprovalNodeForm data={selectedNode.data} onChange={handleDataChange} />;
            case 'automated':
                return <AutomatedNodeForm data={selectedNode.data} onChange={handleDataChange} />;
            case 'end':
                return <EndNodeForm data={selectedNode.data} onChange={handleDataChange} />;
            default:
                return <p>No form for this node type</p>;
        }
    };

    return (
        <aside className={styles.panel}>
            <div className={styles.header}>
                <div className={styles.headerTitle}>
                    <h2>Properties</h2>
                    <span className={styles.nodeType}>{selectedNode.type}</span>
                </div>
                <button
                    className={styles.deleteBtn}
                    onClick={handleDelete}
                    title="Delete Node"
                >
                    <Trash2 size={16} />
                </button>
            </div>

            <div className={styles.content}>
                {renderForm()}
            </div>
        </aside>
    );
};

export default PropertiesPanel;
