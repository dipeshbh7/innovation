import React, { useState } from 'react';
import './Dashboard.css';

export default function Dashboard() {
    const [students, setStudents] = useState([
        { id: 1, name: 'Ram', roll: '101', course: 'BSc CSIT' },
        { id: 2, name: 'Sita', roll: '102', course: 'BCA' },
    ]);
    const [name, setName] = useState('');
    const [roll, setRoll] = useState('');
    const [course, setCourse] = useState('');
    const [editId, setEditId] = useState(null);
    const [selected, setSelected] = useState(null);

    function resetForm() {
        setName('');
        setRoll('');
        setCourse('');
        setEditId(null);
    }

    function save(e) {
        e.preventDefault();
        const student = { name: name.trim(), roll: roll.trim(), course: course.trim() };
        if (!student.name || !student.roll || !student.course) return;

        if (editId === null) {
            setStudents([...students, { id: Date.now(), ...student }]);
        } else {
            setStudents(students.map((s) => (s.id === editId ? { id: editId, ...student } : s)));
        }
        resetForm();
    }

    function edit(s) {
        setEditId(s.id);
        setName(s.name);
        setRoll(s.roll);
        setCourse(s.course);
    }

    function remove(id) {
        setStudents(students.filter((s) => s.id !== id));
        if (id === editId) resetForm();
        if (selected?.id === id) setSelected(null);
    }

    return (
        <div className="dashboard">
            <header className="header">
                <h1>Students</h1>
                <span className="total">Total students: {students.length}</span>
            </header>

            <form className="form" onSubmit={save}>
                <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                <input placeholder="Roll" value={roll} onChange={(e) => setRoll(e.target.value)} />
                <input placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} />
                <button type="submit" className="primary">
                    {editId === null ? 'Add' : 'Update'}
                </button>
                {editId !== null && (
                    <button type="button" onClick={resetForm}>Cancel</button>
                )}
            </form>

            {students.length === 0 && <p className="empty">No students yet. Add one above.</p>}

            <ul className="list">
                {students.map((s) => (
                    <li key={s.id}>
                        <div>
                            <strong>{s.name}</strong>
                            <small>Roll {s.roll}, {s.course}</small>
                        </div>
                        <div className="actions">
                            <button onClick={() => setSelected(s)}>View</button>
                            <button onClick={() => edit(s)}>Edit</button>
                            <button className="danger" onClick={() => remove(s.id)}>Delete</button>
                        </div>
                    </li>
                ))}
            </ul>

            {selected && (
                <div className="overlay" onClick={() => setSelected(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h2>{selected.name}</h2>
                        <p>Roll: {selected.roll}</p>
                        <p>Course: {selected.course}</p>
                        <button onClick={() => setSelected(null)}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
}