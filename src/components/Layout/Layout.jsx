import React, { useState } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import WorkflowCanvas from '../Canvas/WorkflowCanvas';
import PropertiesPanel from '../PropertiesPanel/PropertiesPanel';
import SimulationModal from '../Simulation/SimulationModal';
import { useWorkflow } from '../../context/WorkflowContext';
import { simulateWorkflow } from '../../api/mockApi';
import { Undo, Redo } from 'lucide-react';
import styles from './Layout.module.css';

const Layout = () => {
    const { nodes, edges, setNodes, setEdges, undo, redo, canUndo, canRedo } = useWorkflow();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [simulationResult, setSimulationResult] = useState(null);

    const handleExport = () => {
        const data = {
            nodes,
            edges,
        };
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'workflow.json';
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleImport = (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const content = e.target?.result;
                const data = JSON.parse(content);

                if (data.nodes && data.edges) {
                    // Basic validation could be improved
                    setNodes(data.nodes);
                    setEdges(data.edges);
                    alert('Workflow imported successfully!');
                } else {
                    alert('Invalid workflow file format.');
                }
            } catch (error) {
                console.error('Error importing file:', error);
                alert('Failed to parse workflow file.');
            }
        };
        reader.readAsText(file);
        // Reset input
        event.target.value = '';
    };

    const handleSimulate = async () => {
        // Basic validation
        const hasStart = nodes.some(n => n.type === 'start');
        const hasEnd = nodes.some(n => n.type === 'end');

        if (!hasStart || !hasEnd) {
            alert('Workflow must have at least one Start node and one End node.');
            return;
        }

        setIsModalOpen(true);
        setLoading(true);

        try {
            const result = await simulateWorkflow({ nodes, edges });
            setSimulationResult(result);
        } catch (error) {
            console.error('Simulation failed', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.layout}>
            <header className={styles.header}>
                <h1>HR Workflow Designer</h1>
                <div className={styles.actions}>
                    <div className={styles.historyControls}>
                        <button
                            className={styles.iconBtn}
                            onClick={undo}
                            disabled={!canUndo}
                            title="Undo"
                        >
                            <Undo size={18} />
                        </button>
                        <button
                            className={styles.iconBtn}
                            onClick={redo}
                            disabled={!canRedo}
                            title="Redo"
                        >
                            <Redo size={18} />
                        </button>
                    </div>
                    <div className={styles.importExport}>
                        <button className={styles.secondaryBtn} onClick={handleExport}>
                            Export JSON
                        </button>
                        <label className={styles.secondaryBtn}>
                            Import JSON
                            <input
                                type="file"
                                accept=".json"
                                onChange={handleImport}
                                style={{ display: 'none' }}
                            />
                        </label>
                    </div>
                    <button className={styles.simulateBtn} onClick={handleSimulate}>
                        Simulate Workflow
                    </button>
                </div>
            </header>
            <main className={styles.main}>
                <Sidebar />
                <WorkflowCanvas />
                <PropertiesPanel />
            </main>

            <SimulationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                result={simulationResult}
                loading={loading}
            />
        </div>
    );
};

export default Layout;
