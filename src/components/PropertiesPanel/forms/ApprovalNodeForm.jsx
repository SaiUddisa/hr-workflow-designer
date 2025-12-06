import React from 'react';
import styles from './Forms.module.css';

const ApprovalNodeForm = ({ data, onChange }) => {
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

            <div className={styles.fieldGroup}>
                <label>Approver Role</label>
                <select
                    value={data.approverRole || ''}
                    onChange={(e) => handleChange('approverRole', e.target.value)}
                    className={styles.select}
                >
                    <option value="">Select Role</option>
                    <option value="Manager">Manager</option>
                    <option value="HR">HR</option>
                    <option value="Director">Director</option>
                    <option value="VP">VP</option>
                </select>
            </div>

            <div className={styles.fieldGroup}>
                <label>Auto-approve Threshold</label>
                <input
                    type="number"
                    value={data.autoApproveThreshold || ''}
                    onChange={(e) => handleChange('autoApproveThreshold', parseInt(e.target.value))}
                    className={styles.input}
                    placeholder="e.g. 1000"
                />
            </div>
        </div>
    );
};

export default ApprovalNodeForm;
