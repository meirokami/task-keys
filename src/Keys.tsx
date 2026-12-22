import { useState } from 'react';

export interface IItem {
    id: number;
    name: string;
}

interface KeysProps {
    sorting: 'ASC' | 'DESC';
    initialData: IItem[];
}

export function Keys({ sorting, initialData }: KeysProps) {
    const [items, setItems] = useState<IItem[]>(initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editValue, setEditValue] = useState<string>('');

    const handleStartEdit = (item: IItem) => {
        setEditingId(item.id);
        setEditValue(item.name);
    };

    const handleSave = (id: number) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, name: editValue } : item,
            ),
        );
        setEditingId(null);
        setEditValue('');
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditValue('');
    };

    const sortedItems = [...items].sort((a, b) =>
        sorting === 'ASC' ? a.id - b.id : b.id - a.id,
    );

    return (
        <ul>
            {sortedItems.map((item) => (
                <li key={item.id}>
                    {editingId === item.id ? (
                        <input
                            type="text"
                            value={editValue}
                            autoFocus
                            onChange={(e) => setEditValue(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    handleSave(item.id);
                                } else if (e.key === 'Escape') {
                                    handleCancel();
                                }
                            }}
                        />
                    ) : (
                        <span onClick={() => handleStartEdit(item)}>
                            {item.name}
                        </span>
                    )}
                </li>
            ))}
        </ul>
    );
}

export default Keys;
