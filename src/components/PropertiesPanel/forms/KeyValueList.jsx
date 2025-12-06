import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import styles from './Forms.module.css';

const KeyValueList = ({ items = [], onChange }) => {
    const add = () => {
        onChange([...items, { key: '', value: '' }]);
    };

    const remove = (index) => {
        const newItems = [...items];
        newItems.splice(index, 1);
        onChange(newItems);
    };

    const update = (index, field, value) => {
        const newItems = [...items];
        newItems[index] = { ...newItems[index], [field]: value };
        onChange(newItems);
    };

    return (
        <div className={styles.fieldGroup}>
            <div className={styles.labelRow}>
                <label>Metadata</label>
                <button type="button" onClick={add} className={styles.iconBtn} title="Add Item">
                    <Plus size={14} />
                </button>
            </div>

            <div className={styles.kvList}>
                {items.map((item, index) => (
                    <div key={index} className={styles.kvRow}>
                        <input
                            type="text"
                            placeholder="Key"
                            value={item.key}
                            onChange={(e) => update(index, 'key', e.target.value)}
                            className={styles.input}
                        />
                        <input
                            type="text"
                            placeholder="Value"
                            value={item.value}
                            onChange={(e) => update(index, 'value', e.target.value)}
                            className={styles.input}
                        />
                        <button onClick={() => remove(index)} className={styles.iconBtnDanger}>
                            <Trash2 size={14} />
                        </button>
                    </div>
                ))}
                {items.length === 0 && <div className={styles.emptyText}>No metadata</div>}
            </div>
        </div>
    );
};

export default KeyValueList;
