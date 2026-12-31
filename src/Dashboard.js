import React, { useState } from 'react';

export default function Dashboard() {
    const [students, setStudents] = useState([
        { id: 1, name: 'Ram', roll: '101' },
        { id: 2, name: 'Sita', roll: '102' },
    ]);
    const [name, setName] = useState('');
    const [roll, setRoll] = useState('');
    const [editId, setEditId] = useState(null);
    const [selected, setSelected] = useState(null);

    function save() {
        if (!name || !roll) return;

        if (editId === null) {
            setStudents([...students, { id: Date.now(), name, roll }]);
        } else {
            setStudents(students.map((s) => (s.id === editId ? { id: editId, name, roll } : s)));
            setEditId(null);
        }
        setName('');
        setRoll('');
    }

    function edit(s) {
        setEditId(s.id);
        setName(s.name);
        setRoll(s.roll);
    }

    function remove(id) {
        setStudents(students.filter((s) => s.id !== id));
        if (id === editId) {
            setEditId(null);
            setName('');
            setRoll('');
        }
    }

    return (
        <div>
            <h1>Students</h1>

            <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input placeholder="Roll" value={roll} onChange={(e) => setRoll(e.target.value)} />
            <button onClick={save}>{editId === null ? 'Add' : 'Update'}</button>

            {students.map((s) => (
                <div key={s.id}>
                    {s.name} - {s.roll}
                    <button onClick={() => setSelected(s)}>View</button>
                    <button onClick={() => edit(s)}>Edit</button>
                    <button onClick={() => remove(s.id)}>Delete</button>
                </div>
            ))}

            {selected && (
                <div style={{ position: 'fixed', top: '30%', left: '35%', background: 'white', border: '2px solid black', padding: 20 }}>
                    <h2>{selected.name}</h2>
                    <p>Roll: {selected.roll}</p>
                    <button onClick={() => setSelected(null)}>Close</button>
                </div>
            )}
        </div>
    );
}