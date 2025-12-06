import React from 'react';
import KeyValueList from './KeyValueList';
import styles from './Forms.module.css';

const StartNodeForm = ({ data, onChange }) => {
    const handleChange = (field, value) => {
        onChange({ ...data, [field]: value });
    };

    return (
        <div className={styles.form}>
            <div className={styles.fieldGroup}>
                <label>Title</label>
                <input
                    type="text"
                    value={data.label || ''}
                    onChange={(e) => handleChange('label', e.target.value)}
                    className={styles.input}
                />
            </div>

            <KeyValueList
                items={data.metadata || []}
                onChange={(items) => handleChange('metadata', items)}
            />
        </div>
    );
};

export default StartNodeForm;
