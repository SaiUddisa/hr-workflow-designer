import React from 'react';
import KeyValueList from './KeyValueList';
import styles from './Forms.module.css';

const TaskNodeForm = ({ data, onChange }) => {
    const handleChange = (field, value) => {
        onChange({ ...data, [field]: value });
    };

    return (
        <div className={styles.form}>
            <div className={styles.fieldGroup}>
                <label>Title *</label>
                <input
                    type="text"
                    value={data.label || ''}
                    onChange={(e) => handleChange('label', e.target.value)}
                    className={styles.input}
                    required
                />
            </div>

            <div className={styles.fieldGroup}>
                <label>Description</label>
                <textarea
                    value={data.description || ''}
                    onChange={(e) => handleChange('description', e.target.value)}
                    className={styles.textarea}
                />
            </div>

            <div className={styles.fieldGroup}>
                <label>Assignee</label>
                <input
                    type="text"
                    value={data.assignee || ''}
                    onChange={(e) => handleChange('assignee', e.target.value)}
                    className={styles.input}
                    placeholder="e.g. john.doe@example.com"
                />
            </div>

            <div className={styles.fieldGroup}>
                <label>Due Date</label>
                <input
                    type="date"
                    value={data.dueDate || ''}
                    onChange={(e) => handleChange('dueDate', e.target.value)}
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

export default TaskNodeForm;
