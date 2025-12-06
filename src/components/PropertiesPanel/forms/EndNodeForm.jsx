import React from 'react';
import styles from './Forms.module.css';

const EndNodeForm = ({ data, onChange }) => {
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
                <label>End Message</label>
                <textarea
                    value={data.endMessage || ''}
                    onChange={(e) => handleChange('endMessage', e.target.value)}
                    className={styles.textarea}
                    placeholder="Message to display when workflow ends"
                />
            </div>

            <div className={styles.fieldGroup}>
                <label className={styles.checkboxLabel}>
                    <input
                        type="checkbox"
                        checked={data.summaryFlag || false}
                        onChange={(e) => handleChange('summaryFlag', e.target.checked)}
                    />
                    Show Summary
                </label>
            </div>
        </div>
    );
};

export default EndNodeForm;
