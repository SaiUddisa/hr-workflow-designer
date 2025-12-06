import React, { useCallback, useRef } from 'react';
import ReactFlow, {
    Background,
    Controls
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflow } from '../../context/WorkflowContext';
import styles from './WorkflowCanvas.module.css';

import StartNode from '../../nodes/StartNode';
import TaskNode from '../../nodes/TaskNode';
import ApprovalNode from '../../nodes/ApprovalNode';
import AutomatedNode from '../../nodes/AutomatedNode';
import EndNode from '../../nodes/EndNode';

const nodeTypes = {
    start: StartNode,
    task: TaskNode,
    approval: ApprovalNode,
    automated: AutomatedNode,
    end: EndNode,
};

const WorkflowCanvas = () => {
    const reactFlowWrapper = useRef(null);
    const {
        nodes,
        edges,
        onNodesChange,
        onEdgesChange,
        onConnect,
        setSelectedNode,
        addNode,
        saveSnapshot,
    } = useWorkflow();

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback(
        (event) => {
            event.preventDefault();

            if (!reactFlowWrapper.current) return;

            const type = event.dataTransfer.getData('application/reactflow');
            if (!type) return;

            // Calculate position
            const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
            const position = {
                x: event.clientX - reactFlowBounds.left,
                y: event.clientY - reactFlowBounds.top,
            };

            addNode(type, position);
        },
        [addNode]
    );

    const onNodeDragStop = useCallback(() => {
        saveSnapshot(nodes, edges);
    }, [nodes, edges, saveSnapshot]);

    const onNodesDelete = useCallback(() => {
        // Wait for React Flow to update state internally before saving snapshot
        setTimeout(() => {
            saveSnapshot(nodes, edges);
        }, 0);
    }, [nodes, edges, saveSnapshot]);

    const onEdgesDelete = useCallback(() => {
        setTimeout(() => {
            saveSnapshot(nodes, edges);
        }, 0);
    }, [nodes, edges, saveSnapshot]);

    const onNodeClick = useCallback((_, node) => {
        setSelectedNode(node);
    }, [setSelectedNode]);

    const onPaneClick = useCallback(() => {
        setSelectedNode(null);
    }, [setSelectedNode]);

    return (
        <div className={styles.canvasWrapper} ref={reactFlowWrapper}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodeClick={onNodeClick}
                onPaneClick={onPaneClick}
                onDragOver={onDragOver}
                onDrop={onDrop}
                onNodeDragStop={onNodeDragStop}
                onNodesDelete={onNodesDelete}
                onEdgesDelete={onEdgesDelete}
                nodeTypes={nodeTypes}
                fitView
            >
                <Background color="#e2e8f0" gap={16} />
                <Controls />
            </ReactFlow>
        </div>
    );
};

export default WorkflowCanvas;
