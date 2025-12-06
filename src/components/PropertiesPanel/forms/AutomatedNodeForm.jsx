import React, { useEffect, useState } from 'react';
import { fetchAutomations } from '../../../api/mockApi';
import styles from './Forms.module.css';

const AutomatedNodeForm = ({ data, onChange }) => {
    const [automations, setAutomations] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        fetchAutomations().then((actions) => {
            setAutomations(actions);
            setLoading(false);
        });
    }, []);

    const handleChange = (field, value) => {
        onChange({ ...data, [field]: value });
    };

    const handleActionChange = (actionId) => {
        const action = automations.find(a => a.id === actionId);
        // Reset params when action changes
        onChange({
            ...data,
            action: actionId,
            actionName: action?.name,
            params: {}
        });
    };

    const handleParamChange = (paramName, value) => {
        onChange({
            ...data,
            params: {
                ...(data.params || {}),
                [paramName]: value
            }
        });
    };

    const selectedAction = automations.find(a => a.id === data.action);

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
                <label>Action</label>
                {loading ? (
                    <div className={styles.loading}>Loading actions...</div>
                ) : (
                    <select
                        value={data.action || ''}
                        onChange={(e) => handleActionChange(e.target.value)}
                        className={styles.select}
                    >
                        <option value="">Select Action</option>
                        {automations.map(action => (
                            <option key={action.id} value={action.id}>{action.name}</option>
                        ))}
                    </select>
                )}
            </div>

            {selectedAction && (
                <div className={styles.dynamicParams}>
                    <label>Parameters</label>
                    {selectedAction.params.map(param => (
                        <div key={param.name} className={styles.fieldGroup}>
                            <label style={{ fontSize: '0.7rem', fontWeight: 500 }}>{param.label}</label>
                            {param.type === 'select' ? (
                                <select
                                    value={data.params?.[param.name] || ''}
                                    onChange={(e) => handleParamChange(param.name, e.target.value)}
                                    className={styles.select}
                                >
                                    <option value="">Select {param.label}</option>
                                    {param.options?.map(opt => (
                                        <option key={opt} value={opt}>{opt}</option>
                                    ))}
                                </select>
                            ) : (
                                <input
                                    type={param.type}
                                    value={data.params?.[param.name] || ''}
                                    onChange={(e) => handleParamChange(param.name, e.target.value)}
                                    className={styles.input}
                                    placeholder={param.label}
                                />
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AutomatedNodeForm;
