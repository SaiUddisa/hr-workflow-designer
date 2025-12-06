import React from 'react';
import { X, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import styles from './SimulationModal.module.css';

const SimulationModal = ({ isOpen, onClose, result, loading }) => {
    if (!isOpen) return null;

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h2>Workflow Simulation</h2>
                    <button onClick={onClose} className={styles.closeBtn}>
                        <X size={20} />
                    </button>
                </div>

                <div className={styles.content}>
                    {loading ? (
                        <div className={styles.loading}>
                            <div className={styles.spinner}></div>
                            <p>Simulating workflow execution...</p>
                        </div>
                    ) : result ? (
                        <div className={styles.results}>
                            <div className={styles.statusRow}>
                                {result.success ? (
                                    <div className={styles.successBadge}>
                                        <CheckCircle size={16} />
                                        <span>Execution Successful</span>
                                    </div>
                                ) : (
                                    <div className={styles.errorBadge}>
                                        <AlertCircle size={16} />
                                        <span>Execution Failed</span>
                                    </div>
                                )}
                            </div>

                            <div className={styles.logs}>
                                <h3>Execution Log</h3>
                                {result.steps.map((step, index) => (
                                    <div key={index} className={styles.logItem}>
                                        <div className={styles.logTime}>
                                            <Clock size={12} />
                                            <span>{new Date(step.timestamp).toLocaleTimeString()}</span>
                                        </div>
                                        <div className={styles.logMessage}>
                                            {step.log}
                                        </div>
                                        <div className={styles.logStatus}>
                                            {step.status === 'success' ? (
                                                <CheckCircle size={14} color="#22c55e" />
                                            ) : (
                                                <AlertCircle size={14} color="#ef4444" />
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <p>No results available.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SimulationModal;
