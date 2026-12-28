import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const fieldStyle = { display: 'block', width: '100%', padding: '8px', marginTop: '4px' };
const rowStyle = { marginBottom: '14px' };
const errorStyle = { color: '#c62828' };

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');
    const [address, setAddress] = useState('');
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    function validate(user) {
        const found = {};
        if (user.name.length < 3) found.name = 'Enter at least 3 characters.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) found.email = 'Enter a valid email, like ram@example.com.';
        if (!/^9\d{9}$/.test(user.phone)) found.phone = 'Enter a 10-digit mobile number starting with 9.';
        const years = Number(user.age);
        if (!Number.isInteger(years) || years < 16 || years > 100) found.age = 'Enter an age from 16 to 100.';
        if (!user.gender) found.gender = 'Select a gender.';
        if (!user.address) found.address = 'Enter your address.';
        return found;
    }

    function handleSubmit(e) {
        e.preventDefault();
            const user = {
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            age: age.trim(),
            gender,
            address: address.trim(),
        };

        const found = validate(user);
        setErrors(found);

        if (Object.keys(found).length === 0) {
        
            navigate('/profile', { state: user });
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate style={{ maxWidth: '400px', margin: '40px auto', padding: '0 16px' }}>
            <h1 style={rowStyle}>Register</h1>

            <div style={rowStyle}>
                <label>Full name
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={fieldStyle} />
                </label>
                {errors.name && <p style={errorStyle}>{errors.name}</p>}
            </div>

            <div style={rowStyle}>
                <label>Email
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={fieldStyle} />
                </label>
                {errors.email && <p style={errorStyle}>{errors.email}</p>}
            </div>

            <div style={rowStyle}>
                <label>Phone
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} style={fieldStyle} />
                </label>
                {errors.phone && <p style={errorStyle}>{errors.phone}</p>}
            </div>

            <div style={rowStyle}>
                <label>Age
                    <input type="number" value={age} onChange={(e) => setAge(e.target.value)} style={fieldStyle} />
                </label>
                {errors.age && <p style={errorStyle}>{errors.age}</p>}
            </div>

            <div style={rowStyle}>
                <label>Gender
                    <select value={gender} onChange={(e) => setGender(e.target.value)} style={fieldStyle}>
                        <option value="">Select</option>
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                    </select>
                </label>
                {errors.gender && <p style={errorStyle}>{errors.gender}</p>}
            </div>

            <div style={rowStyle}>
                <label>Address
                    <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} style={fieldStyle} />
                </label>
                {errors.address && <p style={errorStyle}>{errors.address}</p>}
            </div>

            <button type="submit">Register</button>
        </form>
    );
}

