import React, { memo } from 'react';
import { Settings } from 'lucide-react';
import BaseNode from './BaseNode';

const AutomatedNode = ({ data, selected, isConnectable }) => {
    return (
        <BaseNode
            type="automated"
            label={data.label}
            icon={<Settings size={14} />}
            selected={selected}
            isConnectable={isConnectable}
        >
            {data.action && (
                <div style={{ fontSize: 11, color: '#64748b' }}>
                    Action: {data.action}
                </div>
            )}
        </BaseNode>
    );
};

export default memo(AutomatedNode);
