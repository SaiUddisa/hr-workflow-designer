import React, { memo } from 'react';
import { Flag } from 'lucide-react';
import BaseNode from './BaseNode';

const EndNode = ({ data, selected, isConnectable }) => {
    return (
        <BaseNode
            type="end"
            label={data.label}
            icon={<Flag size={14} />}
            selected={selected}
            isConnectable={isConnectable}
        >
            {data.endMessage && (
                <div style={{ color: '#64748b', marginTop: 4 }}>
                    {data.endMessage}
                </div>
            )}
        </BaseNode>
    );
};

export default memo(EndNode);
