import React from 'react';
import { PlayCircle, CheckCircle, FileText, Settings, Flag } from 'lucide-react';
import styles from './Sidebar.module.css';

const Sidebar = () => {
    const onDragStart = (event, nodeType) => {
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.effectAllowed = 'move';
    };

    return (
        <aside className={styles.sidebar}>
            <div className={styles.header}>
                <h2>Nodes</h2>
                <p>Drag to add</p>
            </div>

            <div className={styles.nodeList}>
                <div className={styles.nodeItem} onDragStart={(e) => onDragStart(e, 'start')} draggable>
                    <PlayCircle size={16} />
                    <span>Start</span>
                </div>

                <div className={styles.nodeItem} onDragStart={(e) => onDragStart(e, 'task')} draggable>
                    <FileText size={16} />
                    <span>Task</span>
                </div>

                <div className={styles.nodeItem} onDragStart={(e) => onDragStart(e, 'approval')} draggable>
                    <CheckCircle size={16} />
                    <span>Approval</span>
                </div>

                <div className={styles.nodeItem} onDragStart={(e) => onDragStart(e, 'automated')} draggable>
                    <Settings size={16} />
                    <span>Automated</span>
                </div>

                <div className={styles.nodeItem} onDragStart={(e) => onDragStart(e, 'end')} draggable>
                    <Flag size={16} />
                    <span>End</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
