import React, { memo } from 'react';
import { PlayCircle } from 'lucide-react';
import BaseNode from './BaseNode';

const StartNode = ({ data, selected, isConnectable }) => {
    return (
        <BaseNode
            type="start"
            label={data.label}
            icon={<PlayCircle size={14} />}
            selected={selected}
            isConnectable={isConnectable}
        />
    );
};

export default memo(StartNode);
