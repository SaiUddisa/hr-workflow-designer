import React, { memo } from 'react';
import { Handle, Position } from 'reactflow';
import clsx from 'clsx';
import styles from './Nodes.module.css';

const BaseNode = ({
    label,
    icon,
    selected,
    type,
    children,
    isConnectable = true
}) => {
    return (
        <div className={clsx(styles.node, styles[type], selected && styles.selected)}>
            <div className={styles.header}>
                {icon && <span className={styles.icon}>{icon}</span>}
                <span className={styles.title}>{label}</span>
            </div>

            {children && <div className={styles.body}>{children}</div>}

            {type !== 'start' && (
                <Handle
                    type="target"
                    position={Position.Top}
                    isConnectable={isConnectable}
                    className={styles.handle}
                />
            )}

            {type !== 'end' && (
                <Handle
                    type="source"
                    position={Position.Bottom}
                    isConnectable={isConnectable}
                    className={styles.handle}
                />
            )}
        </div>
    );
};

export default memo(BaseNode);
