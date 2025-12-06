import React, { memo } from 'react';
import { FileText } from 'lucide-react';
import BaseNode from './BaseNode';

const TaskNode = ({ data, selected, isConnectable }) => {
    return (
        <BaseNode
            type="task"
            label={data.label}
            icon={<FileText size={14} />}
            selected={selected}
            isConnectable={isConnectable}
        >
            {data.assignee && (
                <div style={{ fontSize: 11, color: '#64748b' }}>
                    Assignee: {data.assignee}
                </div>
            )}
            {data.dueDate && (
                <div style={{ fontSize: 11, color: '#64748b' }}>
                    Due: {data.dueDate}
                </div>
            )}
        </BaseNode>
    );
};

export default memo(TaskNode);
