import React, { memo } from 'react';
import { CheckCircle } from 'lucide-react';
import BaseNode from './BaseNode';

const ApprovalNode = ({ data, selected, isConnectable }) => {
    return (
        <BaseNode
            type="approval"
            label={data.label}
            icon={<CheckCircle size={14} />}
            selected={selected}
            isConnectable={isConnectable}
        >
            {data.approverRole && (
                <div style={{ fontSize: 11, color: '#64748b' }}>
                    Role: {data.approverRole}
                </div>
            )}
        </BaseNode>
    );
};

export default memo(ApprovalNode);
