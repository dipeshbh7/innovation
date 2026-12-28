import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Profiler(props) {
    const location = useLocation();

    const user = props.user || location.state;

    if (!user) {
        return (
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
                
                <Link to="/register">Fill in the registration form</Link>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '400px', margin: '40px auto', padding: '24px', border: '1px solid #ccc', borderRadius: '8px', lineHeight: 2 }}>
            <h1>{user.name}</h1>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Age:</strong> {user.age}</p>
            <p><strong>Gender:</strong> {user.gender}</p>
            <p><strong>Address:</strong> {user.address}</p>
            <Link to="/register">Register another user</Link>
        </div>
    );
}