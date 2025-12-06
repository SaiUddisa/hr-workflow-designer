import React, { createContext, useContext, useState, useCallback } from 'react';
import {
    useNodesState,
    useEdgesState,
    addEdge
} from 'reactflow';

const WorkflowContext = createContext(undefined);

export const WorkflowProvider = ({ children }) => {
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [selectedNode, setSelectedNode] = useState(null);
    const [history, setHistory] = useState([{ nodes: [], edges: [] }]);
    const [historyIndex, setHistoryIndex] = useState(0);


    const saveSnapshot = useCallback((newNodes, newEdges) => {
        setHistory((prev) => {
            const newHistory = prev.slice(0, historyIndex + 1);
            newHistory.push({ nodes: newNodes, edges: newEdges });
            return newHistory;
        });
        setHistoryIndex((prev) => prev + 1);
    }, [historyIndex]);

    const undo = useCallback(() => {
        if (historyIndex > 0) {
            const newIndex = historyIndex - 1;
            const { nodes: prevNodes, edges: prevEdges } = history[newIndex];
            setNodes(prevNodes);
            setEdges(prevEdges);
            setHistoryIndex(newIndex);
        }
    }, [historyIndex, history, setNodes, setEdges]);

    const redo = useCallback(() => {
        if (historyIndex < history.length - 1) {
            const newIndex = historyIndex + 1;
            const { nodes: nextNodes, edges: nextEdges } = history[newIndex];
            setNodes(nextNodes);
            setEdges(nextEdges);
            setHistoryIndex(newIndex);
        }
    }, [historyIndex, history, setNodes, setEdges]);

    const canUndo = historyIndex > 0;
    const canRedo = historyIndex < history.length - 1;

    const onConnect = useCallback(
        (params) => {
            setEdges((eds) => {
                const newEdges = addEdge(params, eds);
                saveSnapshot(nodes, newEdges);
                return newEdges;
            });
        },
        [setEdges, saveSnapshot, nodes],
    );

    const updateNodeData = useCallback((nodeId, newData) => {
        setNodes((nds) => {
            const newNodes = nds.map((node) => {
                if (node.id === nodeId) {
                    return { ...node, data: { ...node.data, ...newData } };
                }
                return node;
            });
            saveSnapshot(newNodes, edges);
            return newNodes;
        });

        // Also update selected node if it's the one being modified
        if (selectedNode?.id === nodeId) {
            setSelectedNode((prev) => prev ? { ...prev, data: { ...prev.data, ...newData } } : null);
        }
    }, [setNodes, selectedNode, saveSnapshot, edges]);

    const addNode = useCallback((type, position) => {
        const newNode = {
            id: crypto.randomUUID(),
            type,
            position,
            data: { label: `New ${type}`, type },
        };
        setNodes((nds) => {
            const newNodes = nds.concat(newNode);
            saveSnapshot(newNodes, edges);
            return newNodes;
        });
    }, [setNodes, saveSnapshot, edges]);

    const deleteNode = useCallback((nodeId) => {
        setNodes((nds) => {
            const newNodes = nds.filter((n) => n.id !== nodeId);
            setEdges((eds) => {
                const newEdges = eds.filter(
                    (edge) => edge.source !== nodeId && edge.target !== nodeId
                );
                saveSnapshot(newNodes, newEdges);
                return newEdges;
            });
            return newNodes;
        });
        setSelectedNode(null);
    }, [setNodes, setEdges, saveSnapshot]);

    return (
        <WorkflowContext.Provider
            value={{
                nodes,
                edges,
                setNodes,
                setEdges,
                onNodesChange,
                onEdgesChange,
                onConnect,
                selectedNode,
                setSelectedNode,
                updateNodeData,
                addNode,
                deleteNode,
                undo,
                redo,
                canUndo,
                canRedo,
                saveSnapshot
            }}
        >
            {children}
        </WorkflowContext.Provider>
    );
};

export const useWorkflow = () => {
    const context = useContext(WorkflowContext);
    if (context === undefined) {
        throw new Error('useWorkflow must be used within a WorkflowProvider');
    }
    return context;
};
